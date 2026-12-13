import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import { PRESETS } from './config/presets'
import { buildWhatsAppUrl, getActiveConfig } from './config/siteConfig'

const ICON_MAP = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  smile: Smile,
  star: Star,
  heart: Heart,
  users: Users,
  book: BookOpen,
  award: Award,
}

export default function App() {
  const [{ config, isDemoMode, presetKey }, setState] = useState(() => getActiveConfig())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' })
  const [formStatus, setFormStatus] = useState({ state: 'idle', note: '' })

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--primary', config.theme.primary)
    root.style.setProperty('--primary-dark', config.theme.primaryDark)
    root.style.setProperty('--primary-light', config.theme.primaryLight)
    root.style.setProperty('--accent', config.theme.accent)
    root.style.setProperty('--bg-soft', config.theme.bgSoft)
    document.title = config.seo.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', config.seo.description)
  }, [config])

  const switchDemo = (key) => {
    const url = new URL(window.location.href)
    url.searchParams.set('demo', key)
    window.history.replaceState({}, '', url.toString())
    setState(getActiveConfig())
    setMobileMenuOpen(false)
  }

  const isUsMode = config.channel === 'us'
  const waUrl = buildWhatsAppUrl(config.business.whatsappNumber, config.business.whatsappPrefill)
  const telUrl = `tel:+${config.business.phoneRaw}`
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(config.business.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.business.mapQuery)}`

  const handleSubmit = async (e) => {
    e.preventDefault()
    const summary = `Hi ${config.business.shortName}, I'm ${formData.name} (${formData.phone}). Inquiry: ${
      formData.service || 'General Consultation'
    }. ${formData.message}`.trim()

    if (config.contact.formspreeId) {
      setFormStatus({ state: 'submitting', note: '' })
      try {
        const res = await fetch(`https://formspree.io/f/${config.contact.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        })
        if (res.ok) {
          setFormStatus({
            state: 'sent',
            note: 'Request received! Our front desk will contact you shortly.',
          })
          setFormData({ name: '', phone: '', service: '', message: '' })
          return
        }
      } catch {
        // Fallback below
      }
    }

    if (isUsMode) {
      setFormStatus({
        state: 'sent',
        note: `Thank you, ${formData.name}! Your request (${
          formData.service || 'General Consultation'
        }) is confirmed in this demo. On the live site, submissions email your front desk directly.`,
      })
      setFormData({ name: '', phone: '', service: '', message: '' })
      return
    }

    // Zero-cost instant WhatsApp inquiry submission
    window.open(buildWhatsAppUrl(config.business.whatsappNumber, summary), '_blank', 'noopener,noreferrer')
    setFormStatus({
      state: 'sent',
      note: 'Opening WhatsApp with your inquiry details so we can reply right away.',
    })
  }

  const initials = config.business.shortName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      {isDemoMode && (
        <div className="demo-bar">
          <div className="container demo-bar-inner">
            <span>
              <strong>Live Template Preview</strong> — Switch niche demo:
            </span>
            <div className="demo-pills">
              {Object.values(PRESETS).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => switchDemo(preset.id)}
                  className={`demo-pill ${presetKey === preset.id ? 'active' : ''}`}
                >
                  {preset.category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">{initials}</span>
            <span>{config.business.shortName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href={telUrl} className="btn btn-outline btn-sm">
              <Phone size={15} />
              <span>{config.business.phoneDisplay}</span>
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              About Us
            </a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>
              Reviews
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              Contact & Map
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="badge">
                <Star size={14} fill="currentColor" />
                <span>{config.hero.badge}</span>
              </div>
              <h1>{config.hero.headline}</h1>
              <p className="hero-sub">{config.hero.subheadline}</p>

              <ul className="hero-highlights">
                {config.hero.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} color="var(--primary)" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="hero-ctas">
                {isUsMode ? (
                  <a href="#contact" className="btn btn-primary">
                    <Calendar size={18} />
                    <span>{config.hero.primaryCta}</span>
                  </a>
                ) : (
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    <MessageCircle size={18} />
                    <span>{config.hero.primaryCta}</span>
                  </a>
                )}
                <a href={telUrl} className="btn btn-outline">
                  <Phone size={18} />
                  <span>{config.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-header">
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17 }}>{config.business.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{config.business.area}</div>
                </div>
                <span className="rating-pill">
                  <Star size={13} fill="currentColor" />
                  {config.business.googleRating} ({config.business.reviewCount})
                </span>
              </div>

              <div className="stat-grid">
                {config.about.stats.map((stat) => (
                  <div className="stat-box" key={stat.label}>
                    <div className="stat-val">{stat.value}</div>
                    <div className="stat-lbl">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="quick-info">
                <div className="quick-info-row">
                  <MapPin size={17} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{config.business.address}</span>
                </div>
                <div className="quick-info-row">
                  <Clock size={17} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{config.hours[0].day}: {config.hours[0].time}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">What We Offer</span>
              <h2>{config.servicesTitle}</h2>
              <p>{config.servicesSubtitle}</p>
            </div>

            <div className="grid-3">
              {config.services.map((service) => {
                const Icon = ICON_MAP[service.icon] || Sparkles
                const serviceWa = buildWhatsAppUrl(
                  config.business.whatsappNumber,
                  `Hi ${config.business.shortName}, I want to inquire about: ${service.title}.`,
                )
                return (
                  <article className="card" key={service.title}>
                    <div>
                      <div className="service-top">
                        <div className="icon-box">
                          <Icon size={22} />
                        </div>
                        {service.price && <span className="price-tag">{service.price}</span>}
                      </div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    {isUsMode ? (
                      <a
                        href="#contact"
                        className="card-link"
                        onClick={() => setFormData((prev) => ({ ...prev, service: service.title }))}
                      >
                        <span>Request Appointment</span>
                        <ArrowRight size={15} />
                      </a>
                    ) : (
                      <a href={serviceWa} target="_blank" rel="noopener noreferrer" className="card-link">
                        <span>Book / Ask on WhatsApp</span>
                        <ArrowRight size={15} />
                      </a>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ABOUT & TIMINGS */}
        <section id="about" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{config.about.sectionTitle}</span>
              <h2>{config.about.heading}</h2>
              <p>{config.about.description}</p>
            </div>

            <div className="grid-2">
              <div className="feature-list">
                {config.about.features.map((feat) => (
                  <div className="feature-item" key={feat.title}>
                    <CheckCircle2 size={22} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <h4>{feat.title}</h4>
                      <p>{feat.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hours-card">
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 12,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      opacity: 0.85,
                      marginBottom: 8,
                    }}
                  >
                    Visit Us
                  </span>
                  <h3>Opening Hours & Direct Booking</h3>
                  <p style={{ opacity: 0.9, fontSize: 14.5, marginTop: 8 }}>
                    {config.business.tagline}
                  </p>

                  <div style={{ marginTop: 18 }}>
                    {config.hours.map((h) => (
                      <div className="hours-row" key={h.day}>
                        <strong>{h.day}</strong>
                        <span>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {isUsMode ? (
                    <a
                      href="#contact"
                      className="btn"
                      style={{ background: '#fff', color: 'var(--primary-dark)' }}
                    >
                      <Calendar size={17} />
                      <span>Request Appointment</span>
                    </a>
                  ) : (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{ background: '#fff', color: 'var(--primary-dark)' }}
                    >
                      <MessageCircle size={17} />
                      <span>Message on WhatsApp</span>
                    </a>
                  )}
                  <a
                    href={mapOpenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}
                  >
                    <MapPin size={17} />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Trusted Locally</span>
              <h2>Rated {config.business.googleRating}★ by {config.business.area} Families</h2>
              <p>Real feedback from {config.business.reviewCount} verified Google reviews.</p>
            </div>

            <div className="grid-3">
              {config.testimonials.map((rev) => (
                <article className="card" key={rev.name}>
                  <div>
                    <div className="stars" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p style={{ color: 'var(--text)' }}>“{rev.text}”</p>
                  </div>
                  <div className="reviewer">
                    <div className="reviewer-name">{rev.name}</div>
                    <div className="reviewer-role">{rev.role}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Quick Answers</span>
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="faq-list">
              {config.faqs.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div className="faq-item" key={item.q}>
                    <button
                      type="button"
                      className="faq-btn"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.15s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CONTACT & MAP */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Get In Touch</span>
              <h2>{config.contact.formTitle}</h2>
              <p>{config.contact.formSubtitle}</p>
            </div>

            <div className="grid-2">
              <form className="form-card" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    className="form-control"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">{isUsMode ? 'Phone Number' : 'Phone / WhatsApp Number'}</label>
                  <input
                    id="phone"
                    type="tel"
                    className="form-control"
                    required
                    placeholder={isUsMode ? 'e.g. (512) 555-0199' : 'e.g. 98765 43210'}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service Interested In</label>
                  <select
                    id="service"
                    className="form-control"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="">Select a service (optional)</option>
                    {config.services.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Preferred Date / Message</label>
                  <textarea
                    id="message"
                    rows={3}
                    className="form-control"
                    placeholder="Preferred timing or question..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={formStatus.state === 'submitting'}
                >
                  {isUsMode ? <Calendar size={18} /> : <MessageCircle size={18} />}
                  <span>
                    {formStatus.state === 'submitting'
                      ? 'Sending...'
                      : isUsMode
                        ? 'Request Appointment'
                        : 'Send Inquiry on WhatsApp'}
                  </span>
                </button>

                {formStatus.note && (
                  <p style={{ marginTop: 12, fontSize: 13.5, color: 'var(--primary-dark)', fontWeight: 600 }}>
                    {formStatus.note}
                  </p>
                )}
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <iframe
                  title={`${config.business.name} Location Map`}
                  className="map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={mapEmbedUrl}
                />

                <div className="form-card" style={{ padding: 22 }}>
                  <div style={{ display: 'grid', gap: 12, fontSize: 14.5 }}>
                    <div className="quick-info-row">
                      <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>Address:</strong> {config.business.address}
                      </div>
                    </div>
                    <div className="quick-info-row">
                      <Phone size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <strong>Phone:</strong> <a href={telUrl}>{config.business.phoneDisplay}</a>
                      </div>
                    </div>
                    {isUsMode ? (
                      <div className="quick-info-row">
                        <Mail size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                        <div>
                          <strong>Email:</strong>{' '}
                          <a href={`mailto:${config.business.email}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                            {config.business.email}
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div className="quick-info-row">
                        <MessageCircle size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
                        <div>
                          <strong>WhatsApp:</strong>{' '}
                          <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#15803d', fontWeight: 600 }}>
                            Chat instantly for appointments
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h4>{config.business.name}</h4>
              <p style={{ margin: '0 0 12px', maxWidth: 340 }}>{config.business.tagline}</p>
              <p style={{ margin: 0 }}>{config.business.address}</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <div style={{ display: 'grid', gap: 8 }}>
                <a href="#services">Services</a>
                <a href="#about">About Us</a>
                <a href="#reviews">Reviews</a>
                <a href="#contact">Book Appointment</a>
              </div>
            </div>
            <div>
              <h4>Hours</h4>
              <div style={{ display: 'grid', gap: 6 }}>
                {config.hours.map((h) => (
                  <div key={h.day}>
                    <strong style={{ color: '#fff' }}>{h.day}:</strong> {h.time}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {config.business.name}. All rights reserved.</span>
            <span>Fast, Mobile-First Local Business Website</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA */}
      <div className="mobile-sticky-bar">
        <a href={telUrl} className="btn btn-outline btn-sm">
          <Phone size={16} />
          <span>Call Now</span>
        </a>
        {isUsMode ? (
          <a href="#contact" className="btn btn-primary btn-sm">
            <Calendar size={16} />
            <span>Book Visit</span>
          </a>
        ) : (
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      {/* Desktop Floating CTA */}
      {isUsMode ? (
        <a
          href="#contact"
          className="desktop-wa-fab"
          style={{ background: 'var(--primary)', boxShadow: '0 10px 24px rgba(15, 23, 42, 0.25)' }}
        >
          <Calendar size={19} />
          <span>Book Appointment</span>
        </a>
      ) : (
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="desktop-wa-fab">
          <MessageCircle size={19} />
          <span>Chat on WhatsApp</span>
        </a>
      )}
    </>
  )
}
