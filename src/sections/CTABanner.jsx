import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

export default function CTABanner() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="relative py-28 md:py-32 overflow-hidden bg-gradient-to-br from-dark-800 via-dark-900 to-dark-950"
    >
      {/* Neon glow orb */}
      <div className="absolute w-[500px] h-[500px] bg-neon/8 rounded-full blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Grid background overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Badge */}
        <span className="inline-block rounded-full border border-neon/30 bg-neon/5 px-4 py-1.5 text-neon text-xs tracking-[0.2em] font-medium mb-8">
          READY TO LAUNCH?
        </span>

        {/* Heading */}
        <h2 className="font-[Outfit] text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Ready to Transform
          <br />
          <span className="text-gradient-neon">Aerial Operations?</span>
        </h2>

        {/* Subtitle */}
        <p className="text-white/40 text-lg max-w-xl mx-auto leading-relaxed mb-10">
          Join 50+ enterprises already leveraging next-generation UAV technology
          for mission-critical operations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-neon text-dark-950 font-semibold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-neon/30 transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          <motion.a
            href="#demo"
            className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/5 hover:border-white/40 transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Calendar className="w-4 h-4" />
            Schedule Demo
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
