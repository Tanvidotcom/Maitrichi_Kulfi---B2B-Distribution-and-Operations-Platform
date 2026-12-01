import test from 'node:test'
import assert from 'node:assert/strict'
import { statusOf } from '../routes/stock.js'

test('Return ok when stock is equal to minimum quantity', () => {
  assert.equal(statusOf(100, 100), 'ok')
})

test('Return ok when stock is above minimum quantity', () => {
  assert.equal(statusOf(150, 100), 'ok')
})

test('Return low when stock is between 70% and minimum quantity', () => {
  assert.equal(statusOf(80, 100), 'low')
})

test('Return low when stock is exactly 70% of minimum quantity', () => {
  assert.equal(statusOf(70, 100), 'low')
})

test('Return critical when stock is below 70% of minimum quantity', () => {
  assert.equal(statusOf(60, 100), 'critical')
})