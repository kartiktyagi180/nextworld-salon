import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Instagram, Mail, Clock } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: 'C 14, Near Cantabil showroom, Block C, Vikaspuri, Delhi, 110018' },
  { icon: Phone, label: 'Call Us', value: '+91 98703 43127' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98703 43127' },
  { icon: Instagram, label: 'Instagram', value: '@next_world_unisexsalon' },
  { icon: Mail, label: 'Email', value: 'hello@nextworldsalon.com' },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#161616]">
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
              Contact
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Visit <span className="gold-text">Next World</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-center gap-5 group">
                    <div className="w-12 h-12 rounded-full border border-[#C9A96E]/20 flex items-center justify-center shrink-0 group-hover:border-[#C9A96E]/50 transition-colors duration-500">
                      <Icon size={18} className="text-[#C9A96E]" strokeWidth={1.3} />
                    </div>
                    <div>
                      <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.55rem] font-body mb-1">{info.label}</p>
                      <p className="text-[#F5F4EF]/80 font-body text-sm">{info.value}</p>
                    </div>
                  </div>
                );
              })}

              {/* Hours */}
              <div className="flex items-center gap-5 group pt-6 border-t border-[#C9A96E]/10">
                <div className="w-12 h-12 rounded-full border border-[#C9A96E]/20 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#C9A96E]" strokeWidth={1.3} />
                </div>
                <div>
                  <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.55rem] font-body mb-1">Business Hours</p>
                  <p className="text-[#F5F4EF]/80 font-body text-sm">Monday – Sunday</p>
                  <p className="text-[#F5F4EF]/60 font-body text-sm">10:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="img-zoom relative aspect-square lg:aspect-auto lg:min-h-[500px] rounded-sm overflow-hidden gold-border"
          >
            <iframe
              title="Next World Location"
              src="https://www.google.com/maps?q=Next+world+Unisex+salon,+C+14,+Block+C,+Vikaspuri,+Delhi+110018&output=embed"
              className="w-full h-full grayscale invert opacity-80"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 bg-[#0B0B0B]/20 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
