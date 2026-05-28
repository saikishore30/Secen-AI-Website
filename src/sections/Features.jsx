import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, ShieldCheck, BrainCircuit, Server } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: 'In-house Design & Technology',
    description:
      'Every component designed and engineered in-house for seamless integration and peak performance across all flight conditions.',
  },
  {
    icon: ShieldCheck,
    title: 'Enhanced Safety Systems',
    description:
      'Multi-redundant safety architecture with auto-return, collision avoidance, and real-time system health monitoring.',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Powered Navigation',
    description:
      'Advanced machine learning algorithms for autonomous pathfinding, obstacle detection, and intelligent mission planning.',
  },
  {
    icon: Server,
    title: 'Enterprise Reliability',
    description:
      'Military-grade build quality with 99.9% uptime guarantee, encrypted data transmission, and fleet management capabilities.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="relative bg-dark-950 py-24 md:py-28">
      {/* Section Header */}
      <motion.div
        className="mb-12 text-center"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        <motion.h2
          className="font-[Outfit] text-4xl font-bold md:text-5xl"
          variants={headingVariants}
        >
          <span className="text-white">Cutting-Edge</span>{' '}
          <span className="text-gradient-neon">Technology</span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-lg text-base text-white/40"
          variants={headingVariants}
        >
          Built with proprietary technology stack for uncompromised performance
        </motion.p>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              className="glass-card group rounded-2xl p-8 text-center"
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Icon Container */}
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-neon/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-neon/20">
                <Icon className="h-6 w-6 text-neon" />
              </div>

              {/* Title */}
              <h3 className="font-[Outfit] text-lg font-semibold text-white">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-white/40">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
