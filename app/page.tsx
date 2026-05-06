'use client'

/**
 * EasyWebTech — Landing Page
 * ─────────────────────────────────────────────────────────────
 * Stack: Next.js (App Router) · Framer Motion · Lucide React
 *
 * SETUP (do once in your project):
 *
 * 1. Install dependencies:
 *    npm install framer-motion lucide-react
 *
 * 2. Add Outfit font to your app/layout.js:
 *    import { Outfit } from 'next/font/google'
 *    const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
 *    <body className={outfit.variable}>...</body>
 *
 * 3. Add to your global CSS (globals.css):
 *    * { font-family: var(--font-outfit, 'Outfit', sans-serif); }
 *
 * 4. Drop your logo files into /public:
 *    /public/logo-desktop.png  (300×110px)
 *    /public/logo-mobile.png   (230×250px)
 *
 * 5. Replace TYPEFORM_URL below with your real Typeform link.
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useRef, ReactNode, CSSProperties, AnchorHTMLAttributes } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import {
  Code2,
  Search,
  Wrench,
  Shield,
  ChevronDown,
  ArrowRight,
  Globe,
  Clock,
  MessageCircle,
  Menu,
  X,
  Play,
  Lock,
  Smartphone,
  CheckCircle2,
} from 'lucide-react'

import ConceptGallery from '@/components/landing-page/concept-gallery'

import DesktopLogo from '@/lib/images/desktop-logo.png'
import MobileLogo from '@/lib/images/mobile-logo.png'

/* ─────────────────────────────────────────────
   CONFIG — replace with real values
───────────────────────────────────────────── */

const TYPEFORM_URL = 'https://form.typeform.com/to/fhaGD0SJ'

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */

const C = {
  navy: '#1A3A8F',
  navyDark: '#0F1F4A',
  teal: '#00A896',
  green: '#5DD63C',
  greenDark: '#2A7A1A',
  text: '#0F1F4A',
  muted: '#4A5578',
  subtle: '#5A6580',
  border: 'rgba(26,58,143,0.1)',
  bgSoft: '#F7F9FF',
  bgBlue: '#EDF3FF',
}

const grad = {
  primary: `linear-gradient(135deg, ${C.navy} 0%, ${C.teal} 100%)`,
  hero: `linear-gradient(160deg, ${C.bgSoft} 0%, ${C.bgBlue} 50%, #F0FFF8 100%)`,
  dark: `linear-gradient(160deg, ${C.navyDark} 0%, ${C.navy} 60%, ${C.teal} 100%)`,
  soft: `linear-gradient(160deg, ${C.bgSoft} 0%, ${C.bgBlue} 100%)`,
  card: `linear-gradient(135deg, ${C.bgSoft} 0%, #fff 100%)`,
}

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const features = [
  {
    icon: Code2,
    title: 'Hand-Coded & Custom',
    body: 'No drag-and-drop builders. No cookie-cutter templates. Your site is written in clean code — fast, flexible, and 100% yours.',
  },
  {
    icon: Search,
    title: 'SEO Built In From Day One',
    body: "We ship every site with a sitemap.xml, proper meta tags, schema markup, and clean heading structure. The stuff most agencies quietly skip.",
  },
  {
    icon: Smartphone,
    title: 'Works on Every Device',
    body: 'Phones, tablets, laptops — your site will look sharp and load fast on all of them. No exceptions.',
  },
  {
    icon: Wrench,
    title: 'Monthly Maintenance',
    body: 'Need to update your copy, swap a photo, or fix a section? We handle it. Hosting is included in your monthly plan.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Apply in 2 Minutes',
    body: "Fill out our short Typeform. We'll review it and get back to you within 1 business day.",
  },
  {
    number: '02',
    title: 'We Build Your Site',
    body: 'Our team gets to work. We use smart AI tools to move fast, but every decision is reviewed by a real human.',
  },
  {
    number: '03',
    title: 'You Love It — Then Pay',
    body: "You review the finished site. If you're happy with what we built — you pay. That's the whole deal.",
  },
]

const faqs = [
  {
    q: 'Do I pay anything upfront?',
    a: "Not a single dollar. We build your entire website first. You look it over. If you love it — you pay the full amount at that point. No deposits, no commitments, no risk. This guarantee is exclusive to our 5 pilot clients.",
  },
  {
    q: 'Who owns the website when it\'s done?',
    a: "You do — 100%. Every line of code and every file belongs to you. You can take it to any other provider, or cut ties with us completely after delivery. No lock-in, ever.",
  },
  {
    q: 'What does the monthly maintenance cover?',
    a: "Your $50/month covers hosting and labour. That means copywriting updates, content swaps, and small design tweaks are all handled by our team — usually within a few hours to one business day.",
  },
  {
    q: 'Is hosting included?',
    a: "Yes. Hosting is built into your monthly plan. You won't be getting separate invoices from a hosting company. If your domain carries an unusually high renewal cost, we'll let you know upfront — no surprises.",
  },
  {
    q: 'How long will it take?',
    a: "Once your demo is ready, we'll spend roughly two weeks going back and forth with you — reviewing, refining, and making changes until it's exactly right. You'll always know where things stand.",
  },
  {
    q: 'What if I need changes after launch?',
    a: "Message us on WhatsApp. A real team member responds, and most changes are done within a few hours to one business day. No ticketing systems, no waiting rooms.",
  },
  {
    q: 'Is this actually custom, or is it a template?',
    a: "Fully custom. We use AI tools to work faster behind the scenes, but every site is built from scratch and checked by a real person to make sure it fits your brand — not someone else's.",
  },
  {
    q: 'What does "SEO-ready" actually mean?',
    a: "It means your site ships with a sitemap.xml, proper meta titles and descriptions, semantic HTML, correct heading structure, and schema markup. These are the basics most agencies skip — but they're exactly what Google uses to rank your site.",
  },
  {
    q: 'What do I need to provide?',
    a: "Your logo, brand colours if you have them, any photos you want on the site, and your written content — your services, your story, contact details, that sort of thing. Don't have everything yet? Reach out and we'll figure it out together.",
  },
  {
    q: 'Will my site work on phones and tablets?',
    a: "Yes, without exception. Every site we build is fully responsive and tested across all screen sizes before it goes live.",
  },
]

/* ─────────────────────────────────────────────
   SHARED: DOT GRID BACKGROUND
───────────────────────────────────────────── */

const DotGrid = ({ opacity = 0.06, color = C.navy }) => (
  <div
    aria-hidden
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `radial-gradient(circle, ${color.replace(')', `,${opacity})`).replace('rgb', 'rgba')} 1px, transparent 1px)`,
      backgroundSize: '32px 32px',
      pointerEvents: 'none',
    }}
  />
)

/* ─────────────────────────────────────────────
   SHARED: FADE-UP ON SCROLL
───────────────────────────────────────────── */

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  style?: CSSProperties;
  className?: string;
}

function FadeUp({
  children,
  delay = 0,
  style = {},
  className = ''
}: FadeUpProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   SHARED: SECTION LABEL
───────────────────────────────────────────── */

const Label = ({ children }: { children: React.ReactNode }) => (
  <p style={{
    fontSize: 12,
    fontWeight: 700,
    color: C.teal, // Ensure C.teal is imported or defined
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    marginBottom: 12,
  }}>
    {children}
  </p>
)

/* ─────────────────────────────────────────────
   SHARED: SPOT BADGE
───────────────────────────────────────────── */

const SpotBadge = () => (
  <div style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(93,214,60,0.12)',
    border: `1px solid rgba(93,214,60,0.35)`,
    borderRadius: 100,
    padding: '6px 16px',
    marginBottom: 24,
  }}>
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      background: C.green,
      display: 'inline-block',
      boxShadow: `0 0 0 3px rgba(93,214,60,0.25)`,
    }} />
    <span style={{ fontSize: 13, fontWeight: 600, color: C.greenDark }}>
      Only 5 Pilot Spots Available
    </span>
  </div>
)

/* ─────────────────────────────────────────────
   SHARED: PRIMARY BUTTON
───────────────────────────────────────────── */

interface PrimaryBtnProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  large?: boolean;
}

const PrimaryBtn = ({ href, children, large = false, ...props }: PrimaryBtnProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: grad.primary,
      color: '#fff',
      padding: large ? '18px 40px' : '14px 28px',
      borderRadius: 10,
      fontWeight: 700,
      fontSize: large ? 17 : 15,
      textDecoration: 'none',
      boxShadow: `0 8px 32px rgba(26,58,143,0.28)`,
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-2px)'
      e.currentTarget.style.boxShadow = '0 14px 44px rgba(26,58,143,0.38)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = '0 8px 32px rgba(26,58,143,0.28)'
    }}
  >
    {children}
  </a>
)

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backdropFilter: 'blur(18px)',
      WebkitBackdropFilter: 'blur(18px)',
      backgroundColor: 'rgba(255,255,255,0.88)',
      borderBottom: `1px solid ${C.border}`,
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px',
        height: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* ── Desktop logo (300×110) ── */}
        <div className="hidden md:block">
          <Image
            src={DesktopLogo}
            alt="EasyWebTech"
            width={300}
            height={110}
            priority
            style={{ height: 54, width: 'auto', objectFit: 'contain' }}
          />
        </div>

        {/* ── Mobile logo (230×250) ── */}
        <div className="block md:hidden">
          <Image
            src={MobileLogo}
            alt="EasyWebTech"
            width={230}
            height={250}
            priority
            style={{ height: 54, width: 'auto', objectFit: 'contain' }}
          />
        </div>

        {/* ── Desktop CTA ── */}
        <div className="hidden md:block">
          <PrimaryBtn href={TYPEFORM_URL}>
            Apply for a Pilot Spot <ArrowRight size={16} />
          </PrimaryBtn>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="block md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
        >
          {open
            ? <X size={24} color={C.navy} />
            : <Menu size={24} color={C.navy} />}
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              overflow: 'hidden',
              borderTop: `1px solid ${C.border}`,
              background: 'rgba(255,255,255,0.98)',
            }}
          >
            <div style={{ padding: '20px 24px' }}>
              <a
                href={TYPEFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  background: grad.primary,
                  color: '#fff',
                  padding: '14px 24px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                Apply for a Pilot Spot <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

/* ─────────────────────────────────────────────
   SECTION 1 — HERO
───────────────────────────────────────────── */

function Hero() {
  return (
    <section style={{
      background: grad.hero,
      padding: '96px 24px 88px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <DotGrid />

      {/* Ambient orbs */}
      {[
        { top: -120, right: -120, size: 520, color: C.teal, opacity: 0.10 },
        { bottom: -160, left: -120, size: 440, color: C.green, opacity: 0.09 },
      ].map(({ top, right, bottom, left, size, color, opacity }, i) => (
        <div key={i} aria-hidden style={{
          position: 'absolute',
          top, right, bottom, left,
          width: size, height: size,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />
      ))}

      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative' }}>

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SpotBadge />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(36px, 6.5vw, 74px)',
            fontWeight: 800,
            lineHeight: 1.08,
            color: C.text,
            marginBottom: 24,
            letterSpacing: '-0.025em',
          }}
        >
          A Website Built for You.{' '}
          <span style={{
            background: `linear-gradient(135deg, ${C.navy} 0%, ${C.teal} 50%, ${C.green} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            You Pay When You Love It.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(17px, 2.5vw, 21px)',
            color: C.muted,
            lineHeight: 1.68,
            maxWidth: 620,
            margin: '0 auto 40px',
          }}
        >
          We hand-code your entire website — with SEO built in from day one.
          See the finished product first. No deposits. No pressure.
          Only pay when you're happy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <PrimaryBtn href={TYPEFORM_URL} large>
            Apply for a Pilot Spot <ArrowRight size={19} />
          </PrimaryBtn>

          <a
            href="#pricing"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.9)',
              color: C.navy,
              padding: '18px 32px',
              borderRadius: 10,
              fontWeight: 600,
              fontSize: 16,
              textDecoration: 'none',
              border: `1px solid rgba(26,58,143,0.18)`,
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#fff'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
          >
            See Pricing
          </a>
        </motion.div>

        {/* Trust pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            marginTop: 48,
            display: 'flex',
            gap: 20,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          {[
            'No upfront payment',
            'Custom-coded site',
            'SEO built in',
            '1 business day response',
          ].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={14} color={C.teal} />
              <span style={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 2 — WHAT YOU GET
───────────────────────────────────────────── */

function WhatYouGet() {
  return (
    <section style={{ padding: '96px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <FadeUp style={{ textAlign: 'center', marginBottom: 64 }}>
          <Label>What's Included</Label>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 50px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
            lineHeight: 1.15,
          }}>
            Everything your site needs.
            <br />Nothing you don't.
          </h2>
        </FadeUp>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.1}>
              <div
                style={{
                  padding: '32px 28px',
                  borderRadius: 16,
                  border: `1px solid ${C.border}`,
                  background: grad.card,
                  height: '100%',
                  transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.boxShadow = '0 16px 48px rgba(26,58,143,0.1)'
                  e.currentTarget.style.borderColor = `rgba(0,168,150,0.35)`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.borderColor = C.border
                }}
              >
                <div style={{
                  width: 50, height: 50, borderRadius: 13,
                  background: `linear-gradient(135deg, rgba(26,58,143,0.1), rgba(0,168,150,0.1))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                }}>
                  <f.icon size={22} color={C.navy} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 10 }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 15, color: C.subtle, lineHeight: 1.68 }}>
                  {f.body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 3 — PRICING
───────────────────────────────────────────── */

function Pricing() {
  const checkItems = {
    regular: [
      'Custom-coded website',
      'SEO fundamentals included',
      'Mobile responsive',
      'Monthly maintenance',
    ],
    pilot: [
      'Custom-coded website',
      'SEO fundamentals included',
      'Mobile responsive',
      'Monthly maintenance + hosting',
      'Zero upfront payment',
      'Build first — pay when you love it',
    ],
  }

  return (
    <section id="pricing" style={{ padding: '96px 24px', background: grad.soft }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        <FadeUp style={{ textAlign: 'center', marginBottom: 64 }}>
          <Label>Pricing</Label>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 50px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
          }}>
            Our pilot offer won't last long.
          </h2>
          <p style={{ fontSize: 17, color: C.muted, marginTop: 16, maxWidth: 460, margin: '16px auto 0' }}>
            5 spots. Massive savings. Helping small businesses get online without the headache.
          </p>
        </FadeUp>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
          alignItems: 'start',
        }}>

          {/* ── Regular card ── */}
          <FadeUp delay={0.1}>
            <div style={{
              padding: '40px 36px',
              borderRadius: 20,
              background: '#fff',
              border: `1px solid ${C.border}`,
            }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#8892A4', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
                Regular Price
              </p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                <span style={{ fontSize: 50, fontWeight: 800, color: '#A0AABF', textDecoration: 'line-through' }}>$100</span>
                <span style={{ fontSize: 15, color: '#A0AABF' }}>/mo</span>
              </div>
              <p style={{ fontSize: 14, color: '#A0AABF', marginBottom: 32 }}>
                Billed monthly for 12 months
              </p>
              {checkItems.regular.map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <CheckCircle2 size={16} color="#C8D0E0" />
                  <span style={{ fontSize: 15, color: '#A0AABF' }}>{item}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* ── Pilot card ── */}
          <FadeUp delay={0.2}>
            <div style={{
              padding: '40px 36px',
              borderRadius: 20,
              background: grad.dark,
              border: `1px solid rgba(93,214,60,0.3)`,
              boxShadow: '0 24px 64px rgba(26,58,143,0.35)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Shine overlay */}
              <div aria-hidden style={{
                position: 'absolute', top: -80, right: -80,
                width: 240, height: 240, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              {/* Badge */}
              <div style={{
                position: 'absolute', top: 20, right: 20,
                background: `linear-gradient(135deg, ${C.green}, ${C.teal})`,
                color: '#fff',
                padding: '4px 14px',
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                Pilot Offer
              </div>

              <p style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
                Your Price Today
              </p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                <span style={{ fontSize: 58, fontWeight: 800, color: '#fff' }}>$50</span>
                <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)' }}>/mo</span>
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 8 }}>
                Billed monthly for 12 months
              </p>
              <p style={{ fontSize: 13, color: C.green, fontWeight: 700, marginBottom: 32 }}>
                Save $600 over the first year ↑
              </p>

              {checkItems.pilot.map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <CheckCircle2 size={16} color={C.green} />
                  <span style={{ fontSize: 15, color: '#fff' }}>{item}</span>
                </div>
              ))}

              <a
                href={TYPEFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 32,
                  background: `linear-gradient(135deg, ${C.green}, ${C.teal})`,
                  color: '#fff',
                  padding: '15px 24px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Claim Your Spot <ArrowRight size={16} />
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 4 — RISK REVERSAL
───────────────────────────────────────────── */

function RiskReversal() {
  const pillars = [
    { icon: Lock, label: 'No deposit required' },
    { icon: Globe, label: 'Full site built first' },
    { icon: MessageCircle, label: 'Changes until you\'re happy' },
  ]

  return (
    <section style={{ padding: '96px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <FadeUp>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72, height: 72,
            borderRadius: 20,
            background: `linear-gradient(135deg, rgba(26,58,143,0.1), rgba(0,168,150,0.1))`,
            marginBottom: 32,
          }}>
            <Shield size={32} color={C.navy} />
          </div>

          <h2 style={{
            fontSize: 'clamp(28px, 4.5vw, 54px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
            lineHeight: 1.13,
            marginBottom: 24,
          }}>
            We build first.{' '}
            <span style={{
              background: `linear-gradient(135deg, ${C.navy}, ${C.teal})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              You pay when you love it.
            </span>
          </h2>

          <p style={{
            fontSize: 18,
            color: C.muted,
            lineHeight: 1.72,
            maxWidth: 580,
            margin: '0 auto 48px',
          }}>
            We're confident enough in our work to build your entire site before you spend a dollar.
            Review it. Request changes. Pay only when it's exactly what you wanted.
            No deposits. No contracts. No risk.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 20,
            maxWidth: 600,
            margin: '0 auto',
          }}>
            {pillars.map(({ icon: Icon, label }) => (
              <div key={label} style={{
                padding: '22px 16px',
                borderRadius: 14,
                background: grad.soft,
                border: `1px solid ${C.border}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}>
                <Icon size={22} color={C.teal} />
                <span style={{ fontSize: 14, fontWeight: 600, color: C.text, textAlign: 'center' }}>{label}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 5 — HOW IT WORKS
───────────────────────────────────────────── */

function HowItWorks() {
  return (
    <section style={{ padding: '96px 24px', background: grad.soft }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        <FadeUp style={{ textAlign: 'center', marginBottom: 64 }}>
          <Label>How It Works</Label>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 50px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
          }}>
            Three steps. Zero stress.
          </h2>
        </FadeUp>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 40,
        }}>
          {steps.map((step, i) => (
            <FadeUp key={step.number} delay={i * 0.15} style={{ textAlign: 'center' }}>
              <div style={{
                width: 64, height: 64,
                borderRadius: '50%',
                background: grad.primary,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
                boxShadow: '0 8px 28px rgba(26,58,143,0.28)',
              }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>{step.number}</span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 10 }}>
                {step.title}
              </h3>
              <p style={{ fontSize: 15, color: C.subtle, lineHeight: 1.68 }}>
                {step.body}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 6 — FAQ
───────────────────────────────────────────── */

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: `1px solid rgba(26,58,143,0.08)` }}>
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        style={{
          width: '100%',
          padding: '22px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 600, color: C.text, lineHeight: 1.45 }}>{q}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ flexShrink: 0 }}
        >
          <ChevronDown size={20} color={C.teal} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              fontSize: 15,
              color: C.subtle,
              lineHeight: 1.72,
              paddingBottom: 22,
            }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQ() {
  return (
    <section style={{ padding: '96px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>

        <FadeUp style={{ textAlign: 'center', marginBottom: 64 }}>
          <Label>FAQ</Label>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 50px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
          }}>
            Questions? We have answers.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          {faqs.map(faq => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </FadeUp>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 7 — LIVESTREAM TEASER
───────────────────────────────────────────── */

function LivestreamTeaser() {
  return (
    <section style={{
      padding: '96px 24px',
      background: grad.dark,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <DotGrid color="rgba(255,255,255" opacity={0.04} />

      {/* Ambient glow */}
      <div aria-hidden style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(0,168,150,0.15) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <FadeUp>
          {/* Coming soon badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(93,214,60,0.14)',
            border: '1px solid rgba(93,214,60,0.3)',
            borderRadius: 100,
            padding: '6px 16px',
            marginBottom: 28,
          }}>
            <Play size={11} color={C.green} fill={C.green} />
            <span style={{ fontSize: 12, fontWeight: 700, color: C.green, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Coming Soon
            </span>
          </div>

          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 46px)',
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            marginBottom: 20,
          }}>
            Want to see us build a website from scratch?
          </h2>

          <p style={{
            fontSize: 17,
            color: 'rgba(255,255,255,0.68)',
            lineHeight: 1.72,
            marginBottom: 40,
          }}>
            We believe web design shouldn't be a black box.
            We're launching a video series that shows the full build process — from blank page to live website — so you know exactly what goes into building something great.
            No secrets. No jargon. Just the real work.
          </p>

          <div style={{
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 28,
          }}>
            {['YouTube', 'TikTok', 'Instagram'].map(platform => (
              <div key={platform} style={{
                padding: '8px 20px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: 'rgba(255,255,255,0.75)',
                fontSize: 13,
                fontWeight: 600,
              }}>
                {platform}
              </div>
            ))}
          </div>

          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)' }}>
            Follow us to be notified when the first video drops.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   SECTION 8 — FINAL CTA
───────────────────────────────────────────── */

function FinalCTA() {
  return (
    <section style={{ padding: '96px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center' }}>
        <FadeUp>
          <SpotBadge />

          <h2 style={{
            fontSize: 'clamp(28px, 4.5vw, 54px)',
            fontWeight: 800,
            color: C.text,
            letterSpacing: '-0.022em',
            lineHeight: 1.13,
            marginBottom: 20,
          }}>
            Ready for a site you'll actually be proud of?
          </h2>

          <p style={{
            fontSize: 17,
            color: C.muted,
            lineHeight: 1.7,
            marginBottom: 40,
          }}>
            It takes 2 minutes to apply. We'll be in touch within 1 business day.
          </p>

          <PrimaryBtn href={TYPEFORM_URL} large>
            Apply for a Pilot Spot <ArrowRight size={20} />
          </PrimaryBtn>

          <p style={{ marginTop: 20, fontSize: 13, color: '#9AA3B5' }}>
            No payment required to apply. No commitment until you love what we build.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */

function Footer() {
  return (
    <footer style={{
      padding: '28px 24px',
      background: C.navyDark,
      textAlign: 'center',
    }}>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
        © {new Date().getFullYear()} EasyWebTech. All rights reserved.
      </p>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   PAGE EXPORT
───────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatYouGet />
        <Pricing />
        <RiskReversal />
        <HowItWorks />
        <ConceptGallery />
        <FinalCTA />
        <LivestreamTeaser />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}