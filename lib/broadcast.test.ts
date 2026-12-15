import { DatabaseSync } from "node:sqlite"

import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { onRequestPost } from "@/functions/api/admin/broadcast"
import type { EmailEnv } from "@/lib/email/send"
import { verifyUnsubscribe } from "@/lib/email/unsubscribe"

const secret = "test-secret"
const send = vi.fn()

function d1(database: DatabaseSync) {
  const statement = (query: string, params: never[] = []) => ({
    bind: (...next: never[]) => statement(query, next),
    all: async () => ({ results: database.prepare(query).all(...params) }),
    raw: async () =>
      database
        .prepare(query)
        .all(...params)
        .map((row) => Object.values(row)),
    run: async () => database.prepare(query).run(...params),
  })
  return { prepare: (query: string) => statement(query) }
}

let env: EmailEnv

beforeEach(() => {
  const database = new DatabaseSync(":memory:")
  database.exec(`
    create table user (id text, email text, created_at integer, unsubscribed_at integer);
    create table email_send (id text, campaign text, user_id text, sent_at integer, unique (campaign, user_id));
    create table purchase (id text, user_id text);
    create table team_member (id text, email text);
    create table guest_purchase (id text, email text);
    create table subscriber (id text, email text, last_campaign text, unsubscribed_at integer, created_at integer);
    insert into user values
      ('free', 'free@example.com', 1, null),
      ('buyer', 'buyer@example.com', 2, null),
      ('member', 'Member@example.com', 3, null),
      ('guest', 'guest@example.com', 4, null),
      ('gone', 'gone@example.com', 5, 1);
    insert into purchase values ('p1', 'buyer');
    insert into team_member values ('t1', 'member@example.com');
    insert into guest_purchase values ('g1', 'Guest@example.com');
    insert into subscriber values ('s1', 'subscriber@example.com', null, null, 1);
  `)
  env = {
    DB: d1(database),
    BETTER_AUTH_SECRET: secret,
    EMAIL_ADMIN_TOKEN: "admin",
    CF_ACCOUNT_ID: "account",
    CF_EMAIL_TOKEN: "token",
  } as unknown as EmailEnv
  send.mockImplementation(async () => Response.json({ success: true }))
  vi.stubGlobal("fetch", send)
})

afterEach(() => {
  vi.unstubAllGlobals()
  send.mockReset()
})

async function post(body: object) {
  const response = await onRequestPost({
    request: new Request("https://hextaui.com/api/admin/broadcast", {
      method: "POST",
      headers: { authorization: "Bearer admin" },
      body: JSON.stringify(body),
    }),
    env,
  })
  return response!.json()
}

it("sends the offer once, only to users who never bought", async () => {
  expect(await post({ date: "solo-49", dryRun: true })).toMatchObject({
    remaining: 1,
  })
  expect(await post({ date: "solo-49" })).toMatchObject({
    sent: 1,
    remaining: 0,
  })
  expect(await post({ date: "solo-49" })).toMatchObject({ sent: 0 })

  expect(send).toHaveBeenCalledTimes(1)
  const email = JSON.parse(send.mock.calls[0][1].body)
  expect(email.to).toEqual(["free@example.com"])
  expect(email.reply_to).toBe("hi@preetsuthar.me")
  const link = new URL(email.headers["List-Unsubscribe"].slice(1, -1))
  expect(
    await verifyUnsubscribe(secret, "free", link.searchParams.get("t")!)
  ).toBe(true)
})

it("still sends releases to every subscribed user and subscriber", async () => {
  const { changelog } = await import("@/lib/changelog")
  expect(await post({ date: changelog[0].date, dryRun: true })).toMatchObject({
    remaining: 5,
  })
})
