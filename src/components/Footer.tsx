import { Instagram, Facebook, MessageCircle } from 'lucide-react';

const quickLinks = ['About', 'Services', 'Gallery', 'Transformations', 'Team', 'Testimonials', 'Contact'];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#C9A96E]/15 pt-20 pb-10 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/assets/images/image.png" alt="Next World" className="w-12 h-12 object-contain rounded-full" />
              <div>
                <p className="font-display text-[#C9A96E] tracking-[0.22em] uppercase text-lg">Next World</p>
                <p className="text-[#F5F4EF]/40 tracking-[0.3em] uppercase text-[0.45rem] font-body mt-0.5">Transform Your Style</p>
              </div>
            </div>
            <p className="text-[#F5F4EF]/50 font-body font-light text-sm leading-relaxed max-w-xs">
              Premium unisex salon and luxury beauty studio in Vikaspuri, New Delhi. Where artistry meets elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.6rem] font-body mb-6">Quick Links</p>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => handleNav(`#${link.toLowerCase()}`)}
                  className="text-left text-[#F5F4EF]/60 hover:text-[#C9A96E] font-body text-sm transition-colors duration-300 bg-transparent border-0 cursor-pointer"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social + Contact */}
          <div>
            <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.6rem] font-body mb-6">Connect</p>
            <div className="flex gap-3 mb-6">
              <a href="https://www.instagram.com/next_world_unisexsalon"
                 target="_blank"
                 rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full border border-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/50 transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="w-11 h-11 rounded-full border border-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/50 transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="WhatsApp" className="w-11 h-11 rounded-full border border-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/50 transition-all duration-300">
                <MessageCircle size={16} />
              </a>
            </div>
            <p className="text-[#F5F4EF]/60 font-body text-sm">Vikaspuri, New Delhi</p>
            <p className="text-[#F5F4EF]/60 font-body text-sm mt-1">Mon – Sun • 10 AM – 9 PM</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E]/20 to-transparent mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#F5F4EF]/40 font-body text-xs tracking-wider">
            © {new Date().getFullYear()} Next World. All rights reserved.
          </p>
          <p className="text-[#F5F4EF]/30 font-body text-xs tracking-wider">
            Crafted with precision in New Delhi
          </p>
        </div>
      </div>
    </footer>
  );
}
