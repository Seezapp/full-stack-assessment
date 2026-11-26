import { readFileSync } from 'node:fs'

const sites = JSON.parse(readFileSync(new URL('./data/sites.json', import.meta.url), 'utf8'))

export const getSiteTimeZone = siteName => sites.find(site => site.name === siteName)?.timeZone ?? null
