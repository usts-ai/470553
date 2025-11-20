import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { number: '500+', label: 'Projets réalisés' },
    { number: '98%', label: 'Clients satisfaits' },
    { number: '15+', label: 'Années d\'expérience' },
    { number: '24/7', label: 'Support disponible' },
  ];

  return (
    <section
      id="apropos"
      ref={ref}
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-br from-[#002D62] to-[#001f47] text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            À Propos de Nous
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Experts en création de sites vitrines optimisés pour le référencement naturel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-[#00AEEF]">
              Notre Mission
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              Nous créons des sites web vitrines qui allient esthétique moderne,
              performance technique et optimisation SEO pour maximiser votre visibilité
              en ligne et convertir vos visiteurs en clients.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Notre approche combine design percutant, développement de qualité et
              stratégie de référencement naturel pour vous offrir une solution complète
              et performante.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Équipe"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/60 to-transparent" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                className="text-4xl sm:text-5xl font-bold text-[#00AEEF] mb-2"
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
