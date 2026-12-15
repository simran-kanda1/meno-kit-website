const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/

export function isValidEmail(value: string) {
  const email = value.trim()
  return email.length >= 5 && email.length <= 254 && EMAIL_PATTERN.test(email)
}

export function normalizePhone(value: string) {
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, "")
  return trimmed.startsWith("+") ? `+${digits}` : digits
}

export function isValidPhone(value: string) {
  return PHONE_PATTERN.test(normalizePhone(value))
}

export function parseWaitlistContact(value: string) {
  const trimmed = value.trim()
  if (isValidEmail(trimmed)) {
    return { email: trimmed.toLowerCase(), phone: "" }
  }
  if (isValidPhone(trimmed)) {
    return { email: "", phone: normalizePhone(trimmed) }
  }
  return null
}
