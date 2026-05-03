export function isEmail(value: string) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
}

export function isPhone(value: string) {
  return /^\d{9,10}$/.test(value);
}

export function isIdCard(value: string) {
  return /^\d{13}$/.test(value);
}
