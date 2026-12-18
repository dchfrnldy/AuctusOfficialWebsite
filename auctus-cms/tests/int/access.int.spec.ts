import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'
import { describe, it, beforeAll, expect } from 'vitest'
import type { Payload, PayloadRequest } from 'payload'

// Runs against a throwaway database and output folder, never the demo data.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'auctus-cms-test-'))
process.env.DATABASE_URL = `file:${path.join(tmp, 'test.db')}`
process.env.SITE_CONTENT_DIR = path.join(tmp, 'content')
process.env.SITE_MEDIA_DIR = path.join(tmp, 'media')

let payload: Payload
const users: Record<'admin' | 'sales', any> = {} as any

const contactRequest = (body: unknown, ip = '203.0.113.7') =>
  ({
    payload,
    headers: new Headers({ 'x-forwarded-for': `1.2.3.4, ${ip}` }),
    json: async () => body,
  }) as unknown as PayloadRequest

const validLead = { name: 'Test', brand: 'Brand', email: 'a@example.com', message: 'Hi', consent: true }

describe('roles and the contact form', () => {
  beforeAll(async () => {
    const { getPayload } = await import('payload')
    const { default: config } = await import('@/payload.config')
    payload = await getPayload({ config: await config })
    for (const role of ['admin', 'sales'] as const) {
      users[role] = await payload.create({
        collection: 'users',
        data: { name: role, email: `${role}@test.local`, password: 'test-only-password', role },
      })
    }
  }, 60_000)

  it('the public cannot read leads', async () => {
    await expect(payload.find({ collection: 'leads', overrideAccess: false })).rejects.toThrow()
  })

  it('sales can read leads but cannot create content', async () => {
    await expect(payload.find({ collection: 'leads', overrideAccess: false, user: users.sales })).resolves.toBeDefined()
    await expect(
      payload.create({ collection: 'industries', data: { title: 'X' }, overrideAccess: false, user: users.sales }),
    ).rejects.toThrow()
  })

  it('a user cannot give themself another role', async () => {
    const updated = await payload.update({
      collection: 'users',
      id: users.sales.id,
      data: { role: 'super-admin' },
      overrideAccess: false,
      user: users.sales,
    })
    expect(updated.role).toBe('sales')
  })

  it('the contact form rejects bad input and saves good input', async () => {
    const { contactEndpoint } = await import('@/endpoints/contact')
    const bad = await contactEndpoint.handler(contactRequest({ ...validLead, email: 'nope', consent: false }))
    expect(bad.status).toBe(400)
    const body = await bad.json()
    expect(Object.keys(body.errors)).toEqual(['email', 'consent'])

    const good = await contactEndpoint.handler(contactRequest(validLead))
    expect(good.status).toBe(201)
    const { docs } = await payload.find({ collection: 'leads' })
    expect(docs[0]).toMatchObject({ email: 'a@example.com', status: 'new' })
  })

  it('sales cannot rewrite what a visitor sent', async () => {
    const { docs } = await payload.find({ collection: 'leads' })
    const updated = await payload.update({
      collection: 'leads',
      id: docs[0].id,
      data: { email: 'changed@example.com', status: 'contacted' },
      overrideAccess: false,
      user: users.sales,
    })
    expect(updated.email).toBe('a@example.com')
    expect(updated.status).toBe('contacted')
  })

  it('rate limit uses the proxy-added address, not the one the visitor wrote', async () => {
    const { contactEndpoint, clientIp } = await import('@/endpoints/contact')
    expect(clientIp(new Headers({ 'x-forwarded-for': 'spoofed, 198.51.100.1' }))).toBe('198.51.100.1')
    const statuses = []
    for (let i = 0; i < 6; i++) {
      // A different spoofed first entry each time must not reset the limit.
      const req = contactRequest(validLead, '198.51.100.9')
      ;(req.headers as Headers).set('x-forwarded-for', `fake-${i}, 198.51.100.9`)
      statuses.push((await contactEndpoint.handler(req)).status)
    }
    expect(statuses).toEqual([201, 201, 201, 201, 201, 429])
  })
})
