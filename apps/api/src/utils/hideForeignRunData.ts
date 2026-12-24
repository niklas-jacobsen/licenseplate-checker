interface Run {
  check: { userId: string } | null
  logs: unknown
  result: unknown
}

/**
 * Workflow authors can see how their published workflow performs, but not whose
 * plate it ran for. Logs and error messages can quote the plate, so they go too.
 */
export function hideForeignRunData<T extends Run>(run: T, userId: string) {
  if (!run.check || run.check.userId === userId) {
    return { ...run, isForeign: false }
  }

  const result = run.result as { success?: boolean; outcome?: string } | null

  return {
    ...run,
    check: null,
    checkId: null,
    logs: null,
    result: result && { success: result.success, outcome: result.outcome },
    isForeign: true,
  }
}
