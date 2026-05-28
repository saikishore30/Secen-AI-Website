import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wheat, Shield, Building2 } from 'lucide-react';

const categories = [
  {
    title: 'Agriculture',
    icon: Wheat,
    image: 'https://images.unsplash.com/photo-1586771107445-b3e7eb5e0f5b?w=800&q=80',
    description:
      'Precision agriculture solutions with advanced multispectral imaging, crop health monitoring, and autonomous spraying capabilities for modern farming operations.',
  },
  {
    title: 'Defence',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=800&q=80',
    description:
      'Military-grade surveillance and reconnaissance UAVs with encrypted communications, thermal imaging, and extended range for defense and security applications.',
  },
  {
    title: 'Enterprise',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=800&q=80',
    description:
      'Commercial drone solutions for infrastructure inspection, aerial surveying, logistics delivery, and smart city integration with enterprise-grade reliability.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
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

export default function DroneCategories() {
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
          <span className="text-white">Drone</span>{' '}
          <span className="text-gradient-neon">Categories</span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-lg text-base text-white/40"
          variants={headingVariants}
        >
          Purpose-built UAV platforms for every mission profile
        </motion.p>

        <motion.div
          className="mx-auto mb-12 mt-6 h-0.5 w-20 bg-neon"
          variants={headingVariants}
        />
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-3"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.title}
              className="glass-card group overflow-hidden rounded-2xl"
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Card Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-8">
                {/* Icon Circle */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neon/10">
                  <Icon className="h-5 w-5 text-neon" />
                </div>

                {/* Title */}
                <h3 className="font-[Outfit] text-xl font-semibold text-white">
                  {category.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-white/40">
                  {category.description}
                </p>

                {/* Read More Link */}
                <a
                  href="#"
                  className="mt-6 inline-block text-sm font-medium text-neon transition-all hover:tracking-wider"
                >
                  Read More →
                </a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
