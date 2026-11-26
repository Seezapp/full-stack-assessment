export const entityStateCategories = {
  tradeIn: {
    waitingForCustomer: ['pending', 'offerSent'],
    waitingForDealer: ['inReview', 'buyerRejected'],
    resolved: ['accepted', 'vehicleReceived'],
    terminated: ['dealerRejected', 'cancelled']
  },
  testDrive: {
    waitingForCustomer: ['pending'],
    waitingForDealer: ['confirmed'],
    resolved: ['completed', 'converted'],
    terminated: ['cancelled']
  }
}

export const entityStateLabels = {
  tradeIn: {
    pending: 'Pending',
    inReview: 'In review',
    offerSent: 'Offer sent',
    accepted: 'Accepted',
    vehicleReceived: 'Vehicle received',
    buyerRejected: 'Offer declined',
    dealerRejected: 'Rejected',
    cancelled: 'Cancelled'
  },
  testDrive: {
    pending: 'Requested',
    confirmed: 'Confirmed',
    completed: 'Completed',
    converted: 'Converted to sale',
    cancelled: 'Cancelled'
  }
}

export const getStateCategory = (entity, state) => {
  const categories = entityStateCategories[entity] ?? {}

  return Object.keys(categories).find(category => categories[category].includes(state)) ?? null
}

export const isStateInCategory = (entity, state, category) => getStateCategory(entity, state) === category

export const getStateLabel = (entity, state) => entityStateLabels[entity]?.[state] ?? state
