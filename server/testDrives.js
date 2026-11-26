import { readFileSync } from 'node:fs'
import { getSiteTimeZone } from './sites.js'

const SEED_DATE = Date.parse('2026-11-20T00:00:00.000Z')
const DAY = 24 * 60 * 60 * 1000

// Shift by whole days so bookings keep their time of day and stay relative to today
const loadTestDrives = () => {
  const seedTestDrives = JSON.parse(readFileSync(new URL('./data/testDrives.json', import.meta.url), 'utf8'))
  const offset = Math.round((Date.now() - SEED_DATE) / DAY) * DAY
  const shiftDate = isoDate => new Date(Date.parse(isoDate) + offset).toISOString()

  return seedTestDrives.map(testDrive => ({
    ...testDrive,
    scheduledAt: shiftDate(testDrive.scheduledAt),
    created: shiftDate(testDrive.created),
    siteTimeZone: getSiteTimeZone(testDrive.site)
  }))
}

const testDrives = loadTestDrives()

const listTestDrives = query => {
  const page = Math.max(1, Number.parseInt(query.get('page'), 10) || 1)
  const perPage = Math.min(50, Math.max(1, Number.parseInt(query.get('perPage'), 10) || 10))

  const sorted = [...testDrives].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))
  const nodes = sorted.slice((page - 1) * perPage, page * perPage)

  return { data: { nodes, pageInfo: { page, perPage, total: sorted.length, pages: Math.max(1, Math.ceil(sorted.length / perPage)) } } }
}

const handleRequest = (request, response, next) => {
  const url = new URL(request.url, 'http://localhost')
  const [, resource, id] = url.pathname.split('/')

  if (resource === 'trade-ins') return next()

  response.setHeader('Content-Type', 'application/json')

  // Registered last, so unknown /api routes end here
  if (resource !== 'test-drives' || request.method !== 'GET' || id) {
    response.statusCode = 404

    return response.end(JSON.stringify({ error: 'Not found' }))
  }

  response.end(JSON.stringify(listTestDrives(url.searchParams)))
}

export default () => ({
  name: 'test-drives-api',
  configureServer(server) {
    server.middlewares.use('/api', handleRequest)
  }
})
