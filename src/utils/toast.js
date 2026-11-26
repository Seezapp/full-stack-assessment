import { reactive } from 'vue'

export const toasts = reactive([])

let nextToastId = 1

export const showToast = (message, type = 'error') => {
  const id = nextToastId++

  toasts.push({ id, message, type })
  setTimeout(() => dismissToast(id), 5000)
}

export const dismissToast = id => {
  const index = toasts.findIndex(toast => toast.id === id)

  if (index !== -1) toasts.splice(index, 1)
}
