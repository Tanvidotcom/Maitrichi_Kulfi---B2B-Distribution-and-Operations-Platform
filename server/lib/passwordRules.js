// The rules every new password must follow. Used when registering, choosing a new password
// and when the owner creates a franchise login.
//
// Returns a short message telling what is wrong, or null when the password is fine.

const COMMON = new Set([
  'password', 'password1', 'password12', 'password123', 'password1234', 'passw0rd', 'p@ssw0rd', 'p@ssword1',
  '12345678', '123456789', '1234567890', '12341234', '11111111', '00000000', '87654321', '123123123',
  'qwerty123', 'qwertyuiop', 'qwerty12345', 'asdfghjkl', 'abc12345', 'abcd1234', 'abcd12345', 'a1234567',
  'iloveyou', 'iloveyou1', 'welcome1', 'welcome123', 'admin123', 'admin1234', 'admin@123', 'admin12345',
  'india123', 'india@123', 'kulfi123', 'kulfi@123', 'maitrichi', 'maitrichi1', 'maitrichi123', 'maitrichi@123',
  'test1234', 'test12345', 'letmein1', 'changeme1', 'changeme123',
])

export function checkPassword(password, { phone = '' } = {}) {
  if (typeof password !== 'string' || password.length < 8) return 'Password must be at least 8 characters'
  if (password.length > 72) return 'Password must be 72 characters or less'
  if (!/[A-Za-z]/.test(password)) return 'Password must contain at least one letter'
  if (!/\d/.test(password)) return 'Password must contain at least one number'

  const lower = password.toLowerCase()
  if (COMMON.has(lower)) return 'This password is too common. Please choose a harder one'
  if (new Set(lower).size < 4) return 'This password is too simple. Use more different characters'
  if (phone && lower.includes(String(phone))) return 'Your password must not contain your phone number'
  return null
}