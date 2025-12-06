import defaultSettings from '@/settings'

const title = defaultSettings.title || ' Hash Game System Management'

export default function getPageTitle(pageTitle) {
  if (pageTitle) {
    return `${pageTitle}`
  }
  return `${title}`
}
