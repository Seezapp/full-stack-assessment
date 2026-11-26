import { request } from '@/utils/api'

export const useTradeInApi = () => {
  const fetchTradeIns = ({ page = 1, perPage = 10, search = '' } = {}) => {
    const params = new URLSearchParams({ page, perPage })

    if (search) params.set('search', search)

    return request(`/trade-ins?${params}`)
  }

  const fetchTradeIn = id => request(`/trade-ins/${encodeURIComponent(id)}`)

  const submitOffer = (id, { offerAmount, deduction }) => request(`/trade-ins/${encodeURIComponent(id)}/offer`, { method: 'POST', body: { offerAmount, deduction } })

  const cancelOffer = id => request(`/trade-ins/${encodeURIComponent(id)}/cancel-offer`, { method: 'POST' })

  const acceptOffer = id => request(`/trade-ins/${encodeURIComponent(id)}/accept`, { method: 'POST' })

  const rejectOffer = id => request(`/trade-ins/${encodeURIComponent(id)}/reject-offer`, { method: 'POST' })

  const rejectTradeIn = (id, { reason }) => request(`/trade-ins/${encodeURIComponent(id)}/reject`, { method: 'POST', body: { reason } })

  return { fetchTradeIns, fetchTradeIn, submitOffer, cancelOffer, acceptOffer, rejectOffer, rejectTradeIn }
}
