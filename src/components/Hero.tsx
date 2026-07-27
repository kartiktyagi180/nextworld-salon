import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/bridalbnw.jpeg"
          alt="home"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/70 via-[#0B0B0B]/55 to-[#0B0B0B]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/60 via-transparent to-[#0B0B0B]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          
        </motion.div>

        {/* Headline */}
        <h1 className="font-display text-[#F5F4EF] leading-[0.95] mb-8">
          {['Transform', 'Your', 'Style'].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 + i * 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="block italic"
              style={{
                fontSize: 'clamp(3.5rem, 11vw, 9rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              {i === 0 ? <span className="gold-text">{word}</span> : word}
            </motion.span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-[#F5F4EF]/70 tracking-[0.35em] uppercase text-[0.7rem] sm:text-[0.8rem] font-body font-light mb-12"
        >
          Premium Hair <span className="text-[#C9A96E]">•</span> Skin{' '}
          <span className="text-[#C9A96E]">•</span> Makeup{' '}
          <span className="text-[#C9A96E]">•</span> Grooming
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('#booking')}
            className="btn-gold px-10 py-4 rounded-sm w-full sm:w-auto"
          >
            <span>Book Appointment</span>
          </button>
          <button
            onClick={() => scrollTo('#services')}
            className="btn-outline px-10 py-4 rounded-sm w-full sm:w-auto"
          >
            View Services
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[#F5F4EF]/40 tracking-[0.3em] uppercase text-[0.55rem] font-body">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#C9A96E]/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
