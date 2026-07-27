import { motion } from 'framer-motion';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/assets/images/girlafterone.jpeg',
    alt: 'Styling station',
    caption: 'The Chair',
  },
  {
    src: '/assets/images/home.jpeg',
    alt: 'Bridal makeup',
    caption: 'Bridal',
  },
  {
    src: '/assets/images/girlhair.jpeg',
    alt: 'Hair color',
    caption: 'Color',
  },
  {
    src: 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Hair wash',
    caption: 'Ritual',
  },
  {
    src: 'https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Stylist at work',
    caption: 'Artistry',
  },
  {
    src: '/assets/images/girlaftertwo.jpeg',
    alt: 'Smoothening',
    caption: 'Smoothening',
  },
  {
    src: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Editorial styling',
    caption: 'Editorial',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-32 lg:py-48 px-6 lg:px-12 bg-[#161616]">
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
              Gallery
            </span>
            <div className="luxury-divider" />
          </div>
          <h2 className="font-display text-[#F5F4EF] italic leading-[1.05]" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Moments of <span className="gold-text">Beauty</span>
          </h2>
        </motion.div>

        <div className="masonry">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="masonry-item img-zoom group relative rounded-sm overflow-hidden gold-border"
            >
              <img src={img.src} alt={img.alt} className="w-full h-auto block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-[#C9A96E] tracking-[0.25em] uppercase text-[0.55rem] font-body">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
