import { PRESETS } from './presets'

/**
 * MASTER SITE CONFIGURATION
 * -------------------------
 * Option 1 (Live Demo Mode):
 *   Pass ?demo=clinic, ?demo=coaching, or ?demo=salon in the URL!
 *   You can even personalize a prospect preview on the fly:
 *   ?demo=clinic&name=Patil+Dental+Clinic&area=Baner,+Pune
 *
 * Option 2 (Production Client Site):
 *   Set ACTIVE_PRESET to 'clinic' | 'coaching' | 'salon' (or customize `CLIENT_OVERRIDE`),
 *   and set SHOW_DEMO_SWITCHER = false before deploying to the client's domain.
 */
export const ACTIVE_PRESET = 'clinic'
export const SHOW_DEMO_SWITCHER = true

export function getActiveConfig() {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
  const demoKey = params?.get('demo')
  const selectedKey = demoKey && PRESETS[demoKey] ? demoKey : ACTIVE_PRESET
  const base = PRESETS[selectedKey] || PRESETS.clinic

  // Deep clone to avoid mutating presets
  const config = JSON.parse(JSON.stringify(base))

  // Instant prospect customization via URL query params (great for sending free previews!)
  const customName = params?.get('name')?.trim()
  const customArea = params?.get('area')?.trim()
  const customPhone = params?.get('phone')?.trim()
  const customRating = params?.get('rating')?.trim()
  const customReviews = params?.get('reviews')?.trim()

  if (customRating) {
    config.business.googleRating = customRating
  }
  if (customReviews) {
    config.business.reviewCount = customReviews
  }
  if (customName) {
    config.business.name = customName
    config.business.shortName = customName.split(' ').slice(0, 3).join(' ')
    config.seo.title = `${customName} | ${customArea || config.business.area}`
  }
  if (customArea) {
    config.business.area = customArea
    config.business.mapQuery = customArea
    config.hero.badge = `${config.business.googleRating}★ Google Rated • ${customArea}`
  } else if (customRating) {
    config.hero.badge = `${config.business.googleRating}★ Google Rated • ${config.business.area}`
  }
  if (customPhone) {
    const digits = customPhone.replace(/\D/g, '')
    if (digits.length >= 10) {
      const countryCode = config.channel === 'us' ? '1' : '91'
      const normalized = digits.length === 10 ? `${countryCode}${digits}` : digits
      config.business.phoneDisplay = customPhone
      config.business.phoneRaw = normalized
      config.business.whatsappNumber = normalized
    }
  }

  const isDemoMode = Boolean(demoKey) || SHOW_DEMO_SWITCHER
  return { config, isDemoMode, presetKey: selectedKey }
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber).replace(/\D/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}
