// Live checks shown under the password box while the person types.
// The server checks the same rules again (server/lib/passwordRules.js), so these are only a guide.

const COMMON = new Set([
  'password', 'password1', 'password12', 'password123', 'password1234', 'passw0rd', 'p@ssw0rd', 'p@ssword1',
  '12345678', '123456789', '1234567890', '12341234', '11111111', '00000000', '87654321', '123123123',
  'qwerty123', 'qwertyuiop', 'qwerty12345', 'asdfghjkl', 'abc12345', 'abcd1234', 'abcd12345', 'a1234567',
  'iloveyou', 'iloveyou1', 'welcome1', 'welcome123', 'admin123', 'admin1234', 'admin@123', 'admin12345',
  'india123', 'india@123', 'kulfi123', 'kulfi@123', 'maitrichi', 'maitrichi1', 'maitrichi123', 'maitrichi@123',
  'test1234', 'test12345', 'letmein1', 'changeme1', 'changeme123',
]);

export function passwordChecks(password, phone = '') {
  const lower = password.toLowerCase();
  return [
    { key: 'length', ok: password.length >= 8 },
    { key: 'letter', ok: /[A-Za-z]/.test(password) },
    { key: 'number', ok: /\d/.test(password) },
    {
      key: 'easy',
      ok: password.length > 0 && !COMMON.has(lower) && new Set(lower).size >= 4 && !(phone && lower.includes(String(phone))),
    },
  ];
}