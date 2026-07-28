import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#0B0B0B] overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="img-zoom relative aspect-[4/5] rounded-sm overflow-hidden gold-border">
              <img
                src="/assets/images/homepage.jpeg"
                alt="Luxury salon styling station"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-4 lg:-right-8 bg-[#161616] gold-border px-8 py-6 rounded-sm"
            >
              <p className="font-display text-4xl gold-text italic">1000+</p>
              <p className="text-[#F5F4EF]/60 tracking-[0.2em] uppercase text-[0.55rem] font-body mt-1">
                Happy Clients
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="luxury-divider" />
              <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-[0.625rem] font-body font-medium">
                About Next World
              </span>
            </div>
            <h2 className="font-display text-[#F5F4EF] italic mb-8 leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
              Professional Hair, Skin & Beauty Services in <span className="gold-text">Vikaspuri</span>
            </h2>
            <div className="space-y-6 text-[#F5F4EF]/70 font-body font-light leading-[1.8] text-[0.95rem]">
              <p>
                Next World is a premium beauty destination in the heart of Vikaspuri, New Delhi —
                a sanctuary dedicated to personalized styling, expert consultation, and advanced
                treatments crafted for the discerning few.
              </p>
              <p>
                Our philosophy is simple: every guest deserves an experience that feels considered,
                refined, and entirely their own. From the moment you enter, our team of certified
                professionals guides you through a journey of transformation — blending artistry,
                advanced beauty technology, and exceptional customer service.
              </p>
              <p>
                We exist for those who expect more than a service. We deliver a standard of care
                worthy of the world's finest houses.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <button
                onClick={() => document.querySelector('#team')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline px-8 py-3.5 rounded-sm"
              >
                Meet Our Team
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
