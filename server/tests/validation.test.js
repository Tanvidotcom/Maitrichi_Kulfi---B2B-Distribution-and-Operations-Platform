import test from 'node:test'
import assert from 'node:assert/strict'
import { registerSchema } from '../routes/auth.js'
import { productionSchema } from '../routes/stock.js'
import { createSchema } from '../routes/inquiries.js'

test('Reject registration with an invalid phone number', () => {
  const result = registerSchema.safeParse({
    name: 'Tanvi',
    phone: '12345',
    password: 'Kulfi@2026',
    business: 'ABC Stores',
    city: 'Baramati',
    type: 'Retailer',
  })

  assert.equal(result.success, false)
})

test('Reject registration with a short password', () => {
  const result = registerSchema.safeParse({
    name: 'Tanvi',
    phone: '9876543210',
    password: 'Ab1',
    business: 'ABC Stores',
    city: 'Baramati',
    type: 'Retailer',
  })

  assert.equal(result.success, false)
})

test('Accept valid registration details', () => {
  const result = registerSchema.safeParse({
    name: 'Tanvi',
    phone: '9876543210',
    password: 'Kulfi@2026',
    business: 'ABC Stores',
    city: 'Baramati',
    type: 'Retailer',
  })

  assert.equal(result.success, true)
})

test('Reject production quantity less than 1', () => {
  const result = productionSchema.safeParse({
    productId: 1,
    qty: 0,
  })

  assert.equal(result.success, false)
})

test('Reject production quantity above 100000', () => {
  const result = productionSchema.safeParse({
    productId: 1,
    qty: 100001,
  })

  assert.equal(result.success, false)
})

test('Accept valid production details', () => {
  const result = productionSchema.safeParse({
    productId: 1,
    qty: 100,
    supervisor: 'Manager',
    note: 'Morning production',
  })

  assert.equal(result.success, true)
})

test('Reject inquiry with invalid phone number', () => {
  const result = createSchema.safeParse({
    name: 'Tanvi',
    phone: '12345',
    city: 'Baramati',
    message: 'Product inquiry',
    type: 'Retailer',
  })

  assert.equal(result.success, false)
})

test('Reject inquiry with invalid product quantity', () => {
  const result = createSchema.safeParse({
    name: 'Tanvi',
    phone: '9876543210',
    city: 'Baramati',
    items: [{ productId: 1, qty: 0 }],
  })

  assert.equal(result.success, false)
})

test('Accept valid inquiry details', () => {
  const result = createSchema.safeParse({
    name: 'Tanvi',
    phone: '9876543210',
    city: 'Baramati',
    message: 'Interested in ordering kulfi',
    type: 'Retailer',
    items: [{ productId: 1, qty: 10 }],
  })

  assert.equal(result.success, true)
})