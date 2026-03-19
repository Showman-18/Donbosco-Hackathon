export const USER_PIN_STORE_KEY = 'demo_user_pin_store_v1'

export function normalizePhone(input) {
  return String(input || '').replace(/\D/g, '').slice(-10)
}

export function readPinStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(USER_PIN_STORE_KEY) || '{}')
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function writePinStore(store) {
  localStorage.setItem(USER_PIN_STORE_KEY, JSON.stringify(store))
}
