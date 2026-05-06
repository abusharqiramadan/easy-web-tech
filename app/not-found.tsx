'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Compass } from 'lucide-react';
// Assuming your constants and components are in these paths
import { C, grad } from '@/constants/theme'; 
import PrimaryBtn from '@/components/PrimaryBtn'; 
import DotGrid from '@/components/DotGrid';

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
    }}>
      <DotGrid />

      {/* Ambient orbs - matching your Hero design */}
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

      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ 
            display: 'inline-flex', 
            padding: '12px', 
            background: 'rgba(255,255,255,0.5)', 
            borderRadius: '50%', 
            marginBottom: 24,
            border: `1px solid rgba(26,58,143,0.1)`
          }}
        >
          <Compass size={40} color={C.teal} />
        </motion.div>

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
            opacity: 0.2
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
          }}
        >
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back to building your vision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ display: 'flex', gap: 14, justifyContent: 'center' }}
        >
          <PrimaryBtn href="/" large>
            <Home size={18} style={{ marginRight: 8 }} /> Return Home
          </PrimaryBtn>
        </motion.div>
      </div>
    </section>
  );
}