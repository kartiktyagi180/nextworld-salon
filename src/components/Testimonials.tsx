import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Bikram Shah',
    role: 'Customer',
    quote: 'Great experience!I visited this unisex salon recently and was really impressed by the service. The staff were friendly, professional, and made sure I was comfortable throughout. The place was clean, well-organized, and had a relaxing vibe. I got a haircut and facial — both were done with great attention to detail. Prices are reasonable too. Highly recommend this place if youre looking for quality grooming services!',
  },
  {
    name: 'Sahil Harjai',
    role: 'Customer',
    quote: 'Best Salon on the vicinity. Amazing service. Very talented people. Great workVery nice staff. Very polite and helpful. Owners are also very cooperative and considerate. ',
  },
  {
    name: 'Vishnu Khushwah',
    role: 'Customer',
    quote: 'Best salon in the area. Friendly nature. Budget friendly. Professional staff and owner. Highly recommend.'
  },
  
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#161616] overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C9A96E]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative">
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
              Testimonials
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Words From <span className="gold-text">Our Clients</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="service-card p-8 lg:p-10 rounded-sm flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} className="text-[#C9A96E] fill-[#C9A96E]" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-display text-[#F5F4EF]/80 italic text-lg lg:text-xl leading-relaxed mb-8 flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#C9A96E]/10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#A37A42] flex items-center justify-center text-[#0B0B0B] font-display text-lg font-medium">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-body text-[#F5F4EF] font-medium text-sm">{t.name}</p>
                  <p className="text-[#C9A96E] tracking-[0.15em] uppercase text-[0.55rem] font-body mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
