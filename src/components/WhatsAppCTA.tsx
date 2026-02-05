import { motion } from 'framer-motion';

/**
 * WhatsApp CTA Button
 * Premium floating contact button with glassmorphism, gradient, and animations
 * 
 * Features:
 * - Dark gradient background (black → gold → black)
 * - Neon green WhatsApp icon
 * - Glassmorphism blur effect
 * - Soft glow animation
 * - Smooth hover scale + glow increase
 * - Floating pulse animation
 * - Fully responsive
 */

interface WhatsAppCTAProps {
  phoneNumber?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  className?: string;
}

export default function WhatsAppCTA({
  phoneNumber = '91XXXXXXXXXX',
  position = 'bottom-right',
  className = '',
}: WhatsAppCTAProps) {
  const waUrl = `https://wa.me/${phoneNumber}`;

  // Position classes mapping
  const positionClasses = {
    'bottom-right': 'bottom-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'top-right': 'top-3 right-3',
    'top-left': 'top-3 left-3',
  };

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact HYNTRIXX on WhatsApp"
      // Entrance animation
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
      }}
      // Floating pulse animation (subtle continuous motion)
      whileInView={{
        y: [0, -6, 0],
        transition: {
          duration: 3,
          ease: 'easeInOut',
          repeat: Infinity,
        },
      }}
      // Hover animation: scale up + increase glow
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.3, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.98 }}
      className={`fixed ${positionClasses[position]} z-[9999] inline-flex items-center gap-4 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 group ${className}`}
      // Dark gradient background + glassmorphism
      style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.85) 0%, rgba(120, 80, 0, 0.4) 50%, rgba(0, 0, 0, 0.85) 100%)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 215, 0, 0.15)',
        boxShadow: '0 0 30px rgba(34, 197, 94, 0.3), 0 8px 32px rgba(0, 0, 0, 0.3)',
      }}
    >
      {/* Soft glow background (pseudo-element effect via shadow) */}
      <div
        className="absolute inset-0 rounded-full blur-2xl -z-10 opacity-50 group-hover:opacity-75 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, transparent 70%)',
        }}
      />

      {/* WhatsApp Icon Container */}
      <motion.div
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.2 }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="#22C55E"
          className="w-6 h-6 drop-shadow-lg"
          aria-hidden
        >
          <path d="M20.52 3.48A11.9 11.9 0 0012 .5C5.65.5.87 4.95.13 10.9a11.8 11.8 0 001.67 7.03L.5 23.5l5.77-1.5a11.86 11.86 0 005.69 1.48h.02c6.33 0 11.02-4.45 11.76-10.4.74-5.95-3.55-11.02-9.22-11.57zM12 21.5c-1.8 0-3.55-.48-5.06-1.38l-.36-.21-3.43.9.92-3.34-.23-.37A8.56 8.56 0 013.5 11.4c.04-4.69 4.02-8.5 8.5-8.5 2.27 0 4.4.88 6 2.48 1.6 1.6 2.48 3.73 2.48 6 0 4.48-3.81 8.46-8.5 8.46z" />
          <path
            d="M17.5 14.1c-.3-.15-1.82-.9-2.1-1-.28-.1-.48-.15-.68.15-.2.3-.77 1-.95 1.2-.18.2-.36.25-.66.08-.3-.18-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.12.3-.31.45-.46.15-.15.18-.25.3-.4.12-.15.05-.3-.03-.45-.08-.15-.68-1.64-.93-2.25-.24-.6-.49-.52-.68-.53l-.58-.01c-.2 0-.45.07-.68.32-.23.25-.9.88-.9 2.15 0 1.27.92 2.5 1.05 2.67.12.17 1.82 2.86 4.4 3.9 2.58 1.04 2.58.69 3.05.65.46-.05 1.5-.6 1.71-1.18.2-.58.2-1.07.14-1.18-.06-.12-.22-.18-.46-.33"
            fill="white"
          />
        </svg>
      </motion.div>

      {/* Text Container */}
      <div className="flex flex-col leading-tight gap-0.5">
        {/* Title: HYNTRIXX */}
        <motion.span
          className="text-sm font-black text-white drop-shadow-md"
          whileHover={{ letterSpacing: '0.05em' }}
          transition={{ duration: 0.2 }}
        >
          HYNTRIXX
        </motion.span>

        {/* Subtitle: Contact us */}
        <span className="text-xs font-light text-white/80">Contact us</span>
      </div>

      {/* Hover glow indicator */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={{ boxShadow: '0 0 20px rgba(34, 197, 94, 0.2)' }}
        whileHover={{
          boxShadow: '0 0 40px rgba(34, 197, 94, 0.5), 0 0 60px rgba(255, 215, 0, 0.2)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}
