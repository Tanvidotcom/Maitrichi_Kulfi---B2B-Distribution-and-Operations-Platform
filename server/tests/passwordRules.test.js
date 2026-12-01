import test from 'node:test'
import assert from 'node:assert/strict'
import { checkPassword } from '../lib/passwordRules.js'

test('Reject password shorter than 8 characters', () => {
  assert.notEqual(checkPassword('Abc123'), null)
})

test('Reject password longer than 72 characters', () => {
  assert.notEqual(checkPassword('A1' + 'b'.repeat(71)), null)
})

test('Reject password without a number', () => {
  assert.notEqual(checkPassword('StrongPassword'), null)
})

test('Reject password without a letter', () => {
  assert.notEqual(checkPassword('123456789'), null)
})

test('Reject commonly used password', () => {
  assert.notEqual(checkPassword('password123'), null)
})

test('Reject password containing fewer than four different characters', () => {
  assert.notEqual(checkPassword('Aa1Aa1Aa'), null)
})

test('Reject password containing the users phone number', () => {
  assert.notEqual(checkPassword('Tanvi123456', { phone: '123456' }), null)
})

test('Accept a valid password', () => {
  assert.equal(checkPassword('Kulfi@2026'), null)
})