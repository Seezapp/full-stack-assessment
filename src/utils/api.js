export const request = async (path, { method = 'GET', body } = {}) => {
  try {
    const response = await fetch(`/api${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined
    })
    const payload = await response.json()

    if (!response.ok) return { data: null, error: payload.error ?? `Request failed (${response.status})` }

    return { data: payload.data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}
