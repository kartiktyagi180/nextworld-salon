import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Transformation {
  before: string;
  after: string;
  label: string;
}

const transformations: Transformation[] = [
  {
    before: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=900',
    after: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Hair Color Transformation',
  },
  {
    before: 'https://images.pexels.com/photos/3993456/pexels-photo-3993456.jpeg?auto=compress&cs=tinysrgb&w=900',
    after: 'https://images.pexels.com/photos/3993455/pexels-photo-3993455.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Bridal Makeup',
  },
  {
    before: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=900',
    after: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Smoothening Treatment',
  },
  {
    before: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=900',
    after: 'https://images.pexels.com/photos/3993454/pexels-photo-3993454.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Grooming & Styling',
  },
];

function TransformationCard({ t, index }: { t: Transformation; index: number }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.15 }}
      className="group relative aspect-[4/5] rounded-sm overflow-hidden gold-border cursor-pointer"
      onMouseEnter={() => setShowAfter(true)}
      onMouseLeave={() => setShowAfter(false)}
      onClick={() => setShowAfter(!showAfter)}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={showAfter ? 'after' : 'before'}
          src={showAfter ? t.after : t.before}
          alt={t.label}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent pointer-events-none" />

      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
        <div>
          <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.55rem] font-body mb-1">
            {showAfter ? 'After' : 'Before'}
          </p>
          <h3 className="font-display text-[#F5F4EF] italic text-xl lg:text-2xl">{t.label}</h3>
        </div>
        <motion.div
          animate={{ rotate: showAfter ? 180 : 0 }}
          transition={{ duration: 0.4 }}
          className="w-10 h-10 rounded-full border border-[#C9A96E]/40 flex items-center justify-center text-[#C9A96E] text-[0.55rem] font-body tracking-widest"
        >
          {showAfter ? 'A' : 'B'}
        </motion.div>
      </div>

      {/* Hover hint */}
      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <span className="text-[#F5F4EF]/60 text-[0.55rem] tracking-[0.25em] uppercase font-body bg-[#0B0B0B]/60 px-3 py-1.5 rounded-sm backdrop-blur-sm">
          {showAfter ? 'View Before' : 'View After'}
        </span>
      </div>
    </motion.div>
  );
}

export default function Transformations() {
  return (
    <section id="transformations" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#0B0B0B]">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="luxury-divider" />
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-[0.625rem] font-body font-medium">
              Transformations
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Before & <span className="gold-text">After</span>
          </h2>
          <p className="mt-6 text-[#F5F4EF]/50 font-body font-light max-w-xl mx-auto">
            Hover or tap each card to reveal the transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {transformations.map((t, i) => (
            <TransformationCard key={t.label} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
