export const formatCurrency = (amount, currency) => {
  if (amount === null || amount === undefined) return ''
  if (!currency) return new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(amount)

  return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}

export const formatCustomerName = customer => [customer?.firstName, customer?.lastName].filter(Boolean).join(' ') || customer?.email || '—'

export const formatVehicle = vehicle => [vehicle?.make, vehicle?.model, vehicle?.variant, vehicle?.year].filter(Boolean).join(' ') || '—'

export const formatDate = isoDate => (isoDate ? new Date(isoDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '')

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const formatDateTime = (isoDate, timeZone) => {
  if (!isoDate) return ''

  const [year, month, day] = isoDate.slice(0, 10).split('-')
  const time = new Date(isoDate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })

  return `${Number(day)} ${monthNames[month - 1]} ${year}, ${time}`
}
