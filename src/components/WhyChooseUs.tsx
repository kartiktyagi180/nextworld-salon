import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  return (
    <section className="relative py-32 lg:py-40 px-6 lg:px-12 bg-[#161616] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#C9A96E]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="luxury-divider" />
            <span className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-body">
              Why Next World?
            </span>
            <div className="luxury-divider" />
          </div>

          <h2
            className="font-display text-[#F5F4EF] italic"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            Certified <span className="gold-text">Professional Excellence</span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left - Certificate */}
          <motion.div
           initial={{ opacity: 0, x: -40 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="flex justify-center"
          >
            <img
              src="/assets/images/cert.jpeg"
              alt="Wella Discovery Koleston Perfect Certificate"
              className="rounded-lg shadow-2xl w-[65%] border border-[#C9A96E]/20"
            />
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-md mx-auto"
          >
            <h3 className="text-4xl font-display italic text-[#F5F4EF] mb-6">
              Certified by
              <span className="gold-text"> Wella Professionals</span>
            </h3>

            <p className="text-[#F5F4EF]/75 leading-8 text-lg mb-6">
              At Next World Unisex Salon, quality begins with professional
              education. Our stylist has successfully completed the
              <span className="text-[#C9A96E]">
                {" "}Wella Discovery – Koleston Perfect
              </span>{" "}
              certification, demonstrating expertise in professional hair colour,
              consultation, formulation and advanced colouring techniques.
            </p>

            <p className="text-[#F5F4EF]/70 leading-8 text-lg mb-8">
              This internationally recognised training reflects our commitment to
              delivering modern colour services using premium products, industry
              best practices, and personalised care for every client.
            </p>

            <div className="border-l-2 border-[#C9A96E] pl-6">
              <p className="text-[#C9A96E] text-lg font-medium italic">
                "Professional training. Premium products. Beautiful results."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}