import { motion } from 'framer-motion';
import {
  Scissors, Palette, Sparkles, Droplet, Wind, Syringe, Layers, Crown, Brush,
  AirVent, Heart, Gem, Leaf, Hand, Footprints, HandHeart, Sparkle, User, FlaskConical, Baby, Package,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Service {
  name: string;
  icon: LucideIcon;
}

const services: Service[] = [
  { name: 'Haircuts', icon: Scissors },
  { name: 'Hair Coloring', icon: Palette },
  { name: 'Hair Spa', icon: Sparkles },
  { name: 'Keratin Treatment', icon: Droplet },
  { name: 'Smoothening', icon: Wind },
  { name: 'Botox Hair Treatment', icon: Syringe },
  { name: 'Hair Extensions', icon: Layers },
  { name: 'Bridal Makeup', icon: Crown },
  { name: 'Party Makeup', icon: Brush },
  { name: 'HD Makeup', icon: Sparkle },
  { name: 'Airbrush Makeup', icon: AirVent },
  { name: 'Facials', icon: Heart },
  { name: 'Hydra Facial', icon: Gem },
  { name: 'Skin Treatments', icon: Leaf },
  { name: 'Cleanup', icon: Wind },
  { name: 'Waxing', icon: Hand },
  { name: 'Threading', icon: Footprints },
  { name: 'Manicure', icon: HandHeart },
  { name: 'Pedicure', icon: Footprints },
  { name: 'Nail Extensions', icon: Sparkle },
  { name: 'Gel Polish', icon: Gem },
  { name: "Men's Grooming", icon: User },
  { name: 'Beard Styling', icon: Scissors },
  { name: 'Luxury Shaving', icon: Sparkle },
  
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#0B0B0B]">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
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
              Our Services
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Crafted For <span className="gold-text">Every Detail</span>
          </h2>
          <p className="mt-6 text-[#F5F4EF]/50 font-body font-light max-w-xl mx-auto leading-relaxed">
            A comprehensive suite of premium services, each performed by certified specialists
            using world-class products and technology.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="service-card group p-6 lg:p-8 rounded-sm cursor-pointer"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center border border-[#C9A96E]/20 group-hover:border-[#C9A96E]/50 transition-colors duration-500">
                    <Icon
                      size={20}
                      className="text-[#C9A96E]/70 group-hover:text-[#C9A96E] transition-colors duration-500"
                      strokeWidth={1.2}
                    />
                  </div>
                  <h3 className="font-body text-[#F5F4EF]/80 group-hover:text-[#F5F4EF] text-[0.8rem] lg:text-[0.85rem] font-medium tracking-wide transition-colors duration-500 leading-snug">
                    {service.name}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
