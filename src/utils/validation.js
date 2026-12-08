const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const required = (label) => (value) => (value.trim() ? '' : `${label} is required`)

export const rules = {
  required,
  name: (value) => (value.trim().length >= 2 ? '' : 'Enter your full name'),
  email: (value) => (EMAIL.test(value.trim()) ? '' : 'Enter a valid email address'),
  phone: (value) =>
    /^\+?\d{10,14}$/.test(value.replace(/[\s-]/g, '')) ? '' : 'Enter a valid phone number',
  postalCode: (value) =>
    /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(value.trim()) ? '' : 'Enter a valid postal code',
  password: (value) =>
    value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value)
      ? ''
      : 'Use at least 8 characters with a letter and a number',
}

/** Runs each rule in `schema` against `values` and returns only the failing fields. */
export function validate(values, schema) {
  const errors = {}
  for (const [field, rule] of Object.entries(schema)) {
    const message = rule(values[field] ?? '', values)
    if (message) errors[field] = message
  }
  return errors
}
