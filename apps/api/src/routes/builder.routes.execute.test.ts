import { beforeEach, describe, expect, it, mock, spyOn } from 'bun:test'
import { Hono } from 'hono'

mock.module('@trigger.dev/sdk/v3', () => ({
  tasks: {
    trigger: mock(),
  },
}))

mock.module('../env', () => ({
  ENV: {
    API_BASE_URL: 'http://localhost:8080',
    TRIGGER_WEBHOOK_SECRET: 'test-secret',
  },
}))

mock.module('../middleware/auth', () => ({
  default: mock(async (c: any, next: any) => {
    c.set('user', { id: 'test-user-id' })
    await next()
  }),
}))

import { BadRequestError } from '@licenseplate-checker/shared/types'
import { prisma } from '../../prisma/data-source'
import { errorHandler } from '../app'
import { createBuilderRouter } from './builder.routes'

const executeWorkflowMock = mock()

const mockWorkflowController = {
  getById: mock(),
  getExecution: mock(),
} as any

const findCheckSpy = spyOn(prisma.licenseplateCheck, 'findUnique')

const plate = { cityId: 'HH', letters: 'QZ', numbers: 4711 }

function makeRun(userId: string) {
  return {
    id: 'exec-1',
    status: 'FAILED',
    checkId: 'check-1',
    check: { ...plate, userId },
    logs: [{ level: 'info', message: 'Selecting option by text "QZ"' }],
    result: { error: 'no option "QZ"', outcome: 'unavailable' },
  }
}

function makeApp() {
  const app = new Hono()
  app.onError(errorHandler)
  app.route(
    '/builder',
    createBuilderRouter(
      mockWorkflowController,
      undefined,
      undefined,
      executeWorkflowMock as any
    )
  )
  return app
}

describe('POST /builder/execute', () => {
  beforeEach(() => {
    mockWorkflowController.getById.mockReset()
    executeWorkflowMock.mockReset()
  })

  it('returns 400 when request body is not JSON', async () => {
    const app = makeApp()
    const res = await app.request('/builder/execute', {
      method: 'POST',
      body: '{invalid json',
    })
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.ok).toBe(false)
  })

  it('returns 400 when workflowId is missing', async () => {
    const app = makeApp()
    const res = await app.request('/builder/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.error.code).toBe('MISSING_WORKFLOW_ID')
  })

  it('returns 404 when workflow not found', async () => {
    const app = makeApp()
    mockWorkflowController.getById.mockResolvedValueOnce(null)

    const res = await app.request('/builder/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId: 'nonexistent' }),
    })
    expect(res.status).toBe(404)
    const body = await res.json()
    expect(body.error.code).toBe('WORKFLOW_NOT_FOUND')
  })

  it('returns 400 when executeWorkflowForCheck throws', async () => {
    const app = makeApp()
    mockWorkflowController.getById.mockResolvedValueOnce({
      id: 'wf-1',
      authorId: 'test-user-id',
    })
    executeWorkflowMock.mockRejectedValueOnce(
      new BadRequestError('Workflow is not published', 'WORKFLOW_NOT_PUBLISHED')
    )

    const res = await app.request('/builder/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId: 'wf-1' }),
    })
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.error.code).toBe('WORKFLOW_NOT_PUBLISHED')
  })

  it("returns 404 for another user's check", async () => {
    const app = makeApp()
    mockWorkflowController.getById.mockResolvedValueOnce({
      id: 'wf-1',
      authorId: 'test-user-id',
    })
    findCheckSpy.mockResolvedValueOnce({
      ...plate,
      userId: 'other-user-id',
    } as any)

    const res = await app.request('/builder/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId: 'wf-1', checkId: 'check-1' }),
    })

    expect(res.status).toBe(404)
    expect(executeWorkflowMock).not.toHaveBeenCalled()
  })

  it('triggers execution and returns 202', async () => {
    const app = makeApp()
    mockWorkflowController.getById.mockResolvedValueOnce({
      id: 'wf-1',
      authorId: 'test-user-id',
    })
    findCheckSpy.mockResolvedValueOnce({
      ...plate,
      userId: 'test-user-id',
    } as any)
    executeWorkflowMock.mockResolvedValueOnce({
      executionId: 'exec-1',
      triggerRunId: 'run-abc123',
    })

    const res = await app.request('/builder/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId: 'wf-1', checkId: 'check-1' }),
    })

    expect(res.status).toBe(202)
    const body = await res.json()
    expect(body.executionId).toBe('exec-1')
    expect(body.triggerRunId).toBe('run-abc123')

    expect(executeWorkflowMock).toHaveBeenCalledWith(
      mockWorkflowController,
      'wf-1',
      'check-1',
      expect.objectContaining({})
    )
  })
})

describe("runs for other users' requests", () => {
  const read = {
    workflow: async (userId: string) => {
      mockWorkflowController.getById.mockResolvedValueOnce({
        id: 'wf-1',
        authorId: 'test-user-id',
        executions: [makeRun(userId)],
      })
      const res = await makeApp().request('/builder/workflow/wf-1')
      return (await res.json()).workflow.executions[0]
    },
    execution: async (userId: string) => {
      mockWorkflowController.getExecution.mockResolvedValueOnce({
        ...makeRun(userId),
        workflow: { authorId: 'test-user-id' },
      })
      const res = await makeApp().request('/builder/execution/exec-1')
      return (await res.json()).execution
    },
  }

  for (const [name, readRun] of Object.entries(read)) {
    it(`hides the plate, user and logs from the author (${name})`, async () => {
      const run = await readRun('other-user-id')
      expect(run).toMatchObject({
        id: 'exec-1',
        status: 'FAILED',
        isForeign: true,
        check: null,
        logs: null,
        result: { outcome: 'unavailable' },
      })
      const text = JSON.stringify(run)
      for (const secret of ['QZ', '4711', 'other-user-id', 'check-1']) {
        expect(text).not.toContain(secret)
      }
    })

    it(`keeps them for the author's own requests (${name})`, async () => {
      const run = await readRun('test-user-id')
      expect(run.isForeign).toBe(false)
      expect(run.check).toMatchObject(plate)
      expect(run.logs).toHaveLength(1)
    })
  }
})
