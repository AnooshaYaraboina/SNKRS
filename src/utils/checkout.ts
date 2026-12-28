import { isEmail } from './validation.ts'

export const emptyForm = {
  email: '', phone: '',
  firstName: '', lastName: '', address: '', address2: '', city: '', region: '', postcode: '', country: 'United States',
}
export type CheckoutForm = typeof emptyForm
export type FormErrors = Partial<Record<keyof CheckoutForm, string>>

const postcodes: Record<string, { test: RegExp; example: string }> = {
  'United States': { test: /^\d{5}(-\d{4})?$/, example: '10001' },
  Canada: { test: /^[A-Z]\d[A-Z] ?\d[A-Z]\d$/i, example: 'M5V 2T6' },
  'United Kingdom': { test: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i, example: 'E1 6AN' },
  India: { test: /^[1-9]\d{5}$/, example: '560001' },
  Australia: { test: /^\d{4}$/, example: '2000' },
}
export const countries = Object.keys(postcodes)
export const postcodeExample = (country: string) => postcodes[country].example

/** Returns the message for one field, or undefined when it is fine. */
export function validateField(name: keyof CheckoutForm, form: CheckoutForm): string | undefined {
  const value = form[name].trim()
  switch (name) {
    case 'email': return isEmail(value) ? undefined : 'Enter an email address like you@example.com.'
    case 'phone': return !value || value.replace(/\D/g, '').length >= 7 ? undefined : 'That phone number looks too short.'
    case 'firstName': return value ? undefined : 'Enter a first name.'
    case 'lastName': return value ? undefined : 'Enter a last name.'
    case 'address': return value.length > 4 ? undefined : 'Enter a street and number.'
    case 'city': return value ? undefined : 'Enter a town or city.'
    case 'region': return value ? undefined : 'Enter a state or region.'
    case 'postcode': return postcodes[form.country].test.test(value) ? undefined : `Enter a postcode like ${postcodeExample(form.country)}.`
    default: return undefined
  }
}

export function validateFields(names: readonly (keyof CheckoutForm)[], form: CheckoutForm): FormErrors {
  return Object.fromEntries(names.flatMap((name) => {
    const message = validateField(name, form)
    return message ? [[name, message]] : []
  }))
}
