import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Background Image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: backgroundY }}>
        <img
          src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1920&q=80"
          alt="Drone flying over landscape"
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* Dark Gradient Overlay */}
      <motion.div
        className="absolute inset-0 z-[1] bg-gradient-to-b from-dark-950/70 via-dark-950/50 to-dark-950"
        style={{ opacity: overlayOpacity }}
      />

      {/* Grid Background Overlay */}
      <div className="absolute inset-0 z-[2] grid-bg opacity-40" />

      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 -right-20 z-[3] w-96 h-96 bg-neon/10 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/3 -left-10 z-[3] w-64 h-64 bg-neon/5 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Pill Badge */}
          <motion.div variants={fadeSlideUp}>
            <span className="inline-block rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs tracking-[0.2em] text-white/60 mb-8 backdrop-blur-sm">
              NEXT-GEN AUTONOMOUS FLIGHT
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeSlideUp}
            className="font-[Outfit] text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          >
            <span className="text-white block">Next Generation</span>
            <span className="text-gradient-neon block">UAV Solutions</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeSlideUp}
            className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 leading-relaxed"
          >
            UAV solutions for agriculture, surveillance, mapping, and enterprise
            operations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeSlideUp}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <a
              href="#products"
              className="group bg-neon text-dark-950 font-semibold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-neon/30 transition-all duration-300 text-base inline-flex items-center gap-2"
            >
              Explore Products
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
            <a
              href="#demo"
              className="group border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/5 transition-all duration-300 text-base inline-flex items-center gap-3"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-neon/20 transition-colors">
                <Play size={14} className="ml-0.5 group-hover:text-neon transition-colors" />
              </span>
              Watch Demo
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-[0.2em] uppercase">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={20} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
