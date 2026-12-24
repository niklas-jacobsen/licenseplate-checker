import { describe, expect, it } from 'bun:test'
import { prisma } from '../../prisma/data-source'
import LicenseplateCheckController from './LicensePlateCheck.controller'

describe('LicenseplateCheckController.deleteCheck', () => {
  it('deletes the runs of that check and no others', async () => {
    const check = await prisma.licenseplateCheck.create({
      data: { cityId: 'HH', letters: 'QZ', numbers: 4711, userId: 'user-1' },
    })
    const run = (id: string, checkId?: string) =>
      prisma.workflowExecution.create({
        data: { id, workflowId: 'wf-delete-check', checkId },
      })
    await run('run-of-check', check.id)
    await run('test-run')

    await new LicenseplateCheckController().deleteCheck(check.id)

    const left = await prisma.workflowExecution.findMany({
      where: { workflowId: 'wf-delete-check' },
    })
    expect(left.map((r) => r.id)).toEqual(['test-run'])
    expect(
      await prisma.licenseplateCheck.findUnique({ where: { id: check.id } })
    ).toBeNull()
  })
})
