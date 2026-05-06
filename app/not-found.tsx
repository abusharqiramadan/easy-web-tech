'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

// Using the same theme values from your Hero code
const C = {
    navy: '#1A3A8F',
    teal: '#2DD4BF',
    green: '#10B981',
    text: '#111827',
    muted: '#4B5563',
};

const grad = {
    hero: 'linear-gradient(to bottom, #f8fafc, #eff6ff)',
};

export default function NotFound() {
    return (
        <section style={{
            background: grad.hero,
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 24px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'sans-serif'
        }}>
            {/* Inline DotGrid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                opacity: 0.4,
                pointerEvents: 'none',
                backgroundImage: `radial-gradient(rgba(26, 58, 143, 0.15) 1px, transparent 1px)`,
                backgroundSize: '24px 24px',
            }} />

            {/* Ambient orbs */}
            {[
                { top: -100, right: -100, size: 400, color: C.teal, opacity: 0.08 },
                { bottom: -120, left: -100, size: 350, color: C.green, opacity: 0.07 },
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

            <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontSize: 'clamp(80px, 15vw, 120px)',
                        fontWeight: 900,
                        lineHeight: 1,
                        color: C.navy,
                        margin: 0,
                        letterSpacing: '-0.05em',
                        opacity: 0.15
                    }}
                >
                    404
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontSize: 'clamp(24px, 4vw, 36px)',
                        fontWeight: 800,
                        color: C.text,
                        marginBottom: 16,
                        marginTop: -20,
                        letterSpacing: '-0.02em',
                    }}
                >
                    Lost in the code?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        fontSize: '18px',
                        color: C.muted,
                        lineHeight: 1.6,
                        marginBottom: 40,
                        maxWidth: '450px',
                        marginInline: 'auto'
                    }}
                >
                    The page you're looking for doesn't exist.
                    Let's get you back to building your vision.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{ display: 'flex', justifyContent: 'center' }}
                >
                    <Link
                        href="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            background: `linear-gradient(135deg, ${C.navy} 0%, #254db3 100%)`,
                            color: 'white',
                            padding: '16px 32px',
                            borderRadius: 10,
                            fontWeight: 600,
                            fontSize: 16,
                            textDecoration: 'none',
                            boxShadow: '0 10px 20px -10px rgba(26, 58, 143, 0.4)',
                            transition: 'transform 0.2s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                        Return Home
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}