export function extractFieldErrors(err) {
  const payload = err?.response?.data

  // Laravel 422
  if (err?.response?.status === 422 && payload?.errors) {
    const out = {}
    for (const key of Object.keys(payload.errors)) {
      out[key] = Array.isArray(payload.errors[key]) ? payload.errors[key][0] : String(payload.errors[key])
    }
    return out
  }

  return null
}

export function extractMessage(err, fallback = 'Ocorreu um erro. Tente novamente.') {
  const payload = err?.response?.data
  return payload?.message || payload?.msg || payload?.error || fallback
}
