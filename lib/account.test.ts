import { beforeEach, describe, expect, it, vi } from "vitest"

import { onRequestGet, onRequestPatch } from "@/functions/api/account"
import type { PaymentsEnv } from "@/lib/payments"
import { createSqliteD1 } from "@/lib/testing/sqlite-d1"

const mocks = vi.hoisted(() => ({ getSession: vi.fn() }))

vi.mock("@/lib/auth", () => ({
  getAuth: () => ({ api: { getSession: mocks.getSession } }),
}))

const origin = "https://hextaui.com"
const user = { id: "u1", email: "ada@example.com", emailVerified: true }

let env: PaymentsEnv

beforeEach(() => {
  const { d1, sqlite } = createSqliteD1()
  sqlite.exec(
    "insert into user (id, name, email, email_verified) values ('u1', 'Ada', 'ada@example.com', 1), ('u2', 'Bob', 'bob@example.com', 1)"
  )
  env = { DB: d1, BETTER_AUTH_URL: origin } as unknown as PaymentsEnv
  mocks.getSession.mockReset()
  mocks.getSession.mockResolvedValue({ user })
})

function patch(body: string, from = origin) {
  return onRequestPatch({
    request: new Request(`${origin}/api/account`, {
      method: "PATCH",
      headers: { "content-type": "application/json", origin: from },
      body,
    }),
    env,
  })
}

async function choices() {
  const response = await onRequestGet({
    request: new Request(`${origin}/api/account`),
    env,
  })
  const { emailUpdates, whatsNew } = (await response.json()) as {
    emailUpdates: boolean
    whatsNew: boolean
  }
  return { emailUpdates, whatsNew }
}

describe("account updates", () => {
  it("starts with both on", async () => {
    expect(await choices()).toEqual({ emailUpdates: true, whatsNew: true })
  })

  it("changes only the fields it was sent, for this user only", async () => {
    const response = await patch('{"whatsNew":false}')
    expect(await response.json()).toEqual({ whatsNew: false })
    expect(await choices()).toEqual({ emailUpdates: true, whatsNew: false })

    await patch('{"emailUpdates":false}')
    expect(await choices()).toEqual({ emailUpdates: false, whatsNew: false })

    await patch('{"emailUpdates":true,"whatsNew":true}')
    expect(await choices()).toEqual({ emailUpdates: true, whatsNew: true })

    await patch('{"whatsNew":false}')
    mocks.getSession.mockResolvedValue({
      user: { ...user, id: "u2", email: "bob@example.com" },
    })
    expect(await choices()).toEqual({ emailUpdates: true, whatsNew: true })
  })

  it("rejects bodies without a clear choice", async () => {
    for (const body of [
      "{}",
      "null",
      "nope",
      '{"whatsNew":"no"}',
      '{"emailUpdates":false,"whatsNew":null}',
    ]) {
      expect((await patch(body)).status).toBe(400)
    }
    expect(await choices()).toEqual({ emailUpdates: true, whatsNew: true })
  })

  it("rejects signed-out and cross-site requests", async () => {
    expect(
      (await patch('{"whatsNew":false}', "https://evil.example")).status
    ).toBe(403)
    mocks.getSession.mockResolvedValue(null)
    expect((await patch('{"whatsNew":false}')).status).toBe(401)
  })
})
