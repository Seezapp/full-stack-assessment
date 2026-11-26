import { readFileSync } from 'node:fs'
import { getSiteTimeZone } from './sites.js'

const SEED_DATE = Date.parse('2026-11-20T12:00:00.000Z')

const listFields = ['id', 'firstName', 'lastName', 'email', 'make', 'model', 'variant', 'year', 'site', 'salesRep', 'state', 'created']

// Shift seed dates so relative ages ("submitted 6 days ago") hold whenever the app is started
const loadTradeIns = () => {
  const seedTradeIns = JSON.parse(readFileSync(new URL('./data/tradeIns.json', import.meta.url), 'utf8'))
  const offset = Date.now() - SEED_DATE
  const shiftDate = isoDate => (isoDate ? new Date(Date.parse(isoDate) + offset).toISOString() : null)

  return seedTradeIns.map(tradeIn => ({ ...tradeIn, created: shiftDate(tradeIn.created), offerSentAt: shiftDate(tradeIn.offerSentAt), siteTimeZone: getSiteTimeZone(tradeIn.site) }))
}

const tradeIns = loadTradeIns()

const pickListFields = tradeIn => Object.fromEntries(listFields.map(field => [field, tradeIn[field]]))

const matchesSearch = (tradeIn, search) => {
  const haystack = [tradeIn.id, tradeIn.firstName, tradeIn.lastName, tradeIn.email, tradeIn.make, tradeIn.model].join(' ').toLowerCase()

  return haystack.includes(search.toLowerCase())
}

const listTradeIns = query => {
  const page = Math.max(1, Number.parseInt(query.get('page'), 10) || 1)
  const perPage = Math.min(50, Math.max(1, Number.parseInt(query.get('perPage'), 10) || 10))
  const search = (query.get('search') ?? '').trim()

  const matching = tradeIns.filter(tradeIn => !search || matchesSearch(tradeIn, search)).sort((a, b) => b.created.localeCompare(a.created))
  const nodes = matching.slice((page - 1) * perPage, page * perPage).map(pickListFields)

  return { data: { nodes, pageInfo: { page, perPage, total: matching.length, pages: Math.max(1, Math.ceil(matching.length / perPage)) } } }
}

const transition = (tradeIn, allowedStates, nextState) => {
  if (!allowedStates.includes(tradeIn.state)) return { status: 409, body: { error: `Not allowed while trade-in is ${tradeIn.state}` } }

  tradeIn.state = nextState

  return { status: 200, body: { data: tradeIn } }
}

const actions = {
  'offer': (tradeIn, body) => {
    const offerAmount = body.offerAmount
    const deduction = body.deduction ?? 0

    if (typeof offerAmount !== 'number' || !Number.isFinite(offerAmount) || offerAmount <= 0) return { status: 400, body: { error: 'offerAmount must be a positive number' } }
    if (typeof deduction !== 'number' || !Number.isFinite(deduction) || deduction < 0) return { status: 400, body: { error: 'deduction must be zero or a positive number' } }

    const result = transition(tradeIn, ['pending', 'inReview', 'buyerRejected'], 'offerSent')

    if (result.status === 200) Object.assign(tradeIn, { offerAmount, deduction, offerSentAt: new Date().toISOString() })

    return result
  },
  'cancel-offer': tradeIn => transition(tradeIn, ['offerSent'], 'inReview'),
  'accept': tradeIn => transition(tradeIn, ['offerSent'], 'accepted'),
  'reject-offer': tradeIn => transition(tradeIn, ['offerSent'], 'buyerRejected'),
  'reject': (tradeIn, body) => {
    if (typeof body.reason !== 'string' || !body.reason.trim()) return { status: 400, body: { error: 'reason is required' } }

    const result = transition(tradeIn, ['pending', 'inReview'], 'dealerRejected')

    if (result.status === 200) tradeIn.rejectionReason = body.reason.trim()

    return result
  }
}

const readBody = request =>
  new Promise(resolve => {
    let raw = ''

    request.on('data', chunk => (raw += chunk))
    request.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        resolve(null)
      }
    })
  })

const handleRequest = async (request, response, next) => {
  const url = new URL(request.url, 'http://localhost')
  const [, resource, id, action] = url.pathname.split('/')

  const send = (status, body) => {
    response.statusCode = status
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify(body))
  }

  if (resource !== 'trade-ins') return next()
  if (request.method === 'GET' && !id) return send(200, listTradeIns(url.searchParams))

  const tradeIn = tradeIns.find(candidate => candidate.id === decodeURIComponent(id ?? ''))

  if (!tradeIn) return send(404, { error: 'Trade-in not found' })
  if (request.method === 'GET' && !action) return send(200, { data: tradeIn })
  if (request.method !== 'POST' || !actions[action]) return send(404, { error: 'Not found' })

  const body = await readBody(request)

  if (body === null) return send(400, { error: 'Invalid JSON body' })

  const result = actions[action](tradeIn, body)

  send(result.status, result.body)
}

export default () => ({
  name: 'trade-ins-api',
  configureServer(server) {
    server.middlewares.use('/api', handleRequest)
  }
})
