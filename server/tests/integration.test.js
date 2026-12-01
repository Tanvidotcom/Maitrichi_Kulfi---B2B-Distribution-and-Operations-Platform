import test from 'node:test'
import assert from 'node:assert/strict'
import { app } from '../index.js'

test('API returns JSON 404 for an unknown API route', async (t) => {
  const server = app.listen(0)

  t.after(() => {
    server.close()
  })

  const address = server.address()
  const response = await fetch(`http://127.0.0.1:${address.port}/api/unknown-route`)

  assert.equal(response.status, 404)

  const body = await response.json()
  assert.equal(body.error, 'Not found')
})

test('Health endpoint responds successfully when database is connected', async (t) => {
  const server = app.listen(0)

  t.after(() => {
    server.close()
  })

  const address = server.address()
  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`)

  assert.equal(response.status, 200)

  const body = await response.json()
  assert.equal(body.ok, true)
})