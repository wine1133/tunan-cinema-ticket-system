const baseUrl = import.meta.env.BASE_URL || '/'

const ASSET_PREFIXES = ['/posters/', '/cinemas/', '/videos/', '/favicon.svg']

export function assetUrl(value) {
  if (!value) return value
  const text = String(value)
  if (/^(?:https?:|data:|blob:|\/\/)/i.test(text)) return text
  if (baseUrl !== '/' && text.startsWith(baseUrl)) return text
  return `${baseUrl}${text.replace(/^\/+/, '')}`
}

export function normalizeAssetUrls(value) {
  if (typeof value === 'string') {
    return ASSET_PREFIXES.some(prefix => value.startsWith(prefix)) ? assetUrl(value) : value
  }
  if (Array.isArray(value)) return value.map(normalizeAssetUrls)
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) value[key] = normalizeAssetUrls(value[key])
  }
  return value
}