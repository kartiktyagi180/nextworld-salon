import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const team: TeamMember[] = [
  {
    name: 'Sohaib Salmani',
    role: 'Senior Hair Artist',
    image: '/assets/images/staff.jpeg',
  },
  {
    name: 'Saanvi Malhotra',
    role: 'Bridal Makeup Artist',
    image: 'https://images.pexels.com/photos/3993455/pexels-photo-3993455.jpeg?auto=compress&cs=tinysrgb&w=700',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Skin Specialist',
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=700',
  },

];

export default function Team() {
  return (
    <section id="team" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#0B0B0B]">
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
              Our Team
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            The <span className="gold-text">Artists</span>
          </h2>
          <p className="mt-6 text-[#F5F4EF]/50 font-body font-light max-w-xl mx-auto">
            Certified specialists with years of training at the world's finest houses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative aspect-[3/4] rounded-sm overflow-hidden gold-border"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.55rem] font-body mb-2">
                  {member.role}
                </p>
                <h3 className="font-display text-[#F5F4EF] italic text-2xl lg:text-3xl mb-3">
                  {member.name}
                </h3>
                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <a
                    href="#"
                    className="w-9 h-9 rounded-full border border-[#C9A96E]/30 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E]/10 transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
