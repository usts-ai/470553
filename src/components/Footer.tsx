import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      'Conception Web',
      'Optimisation SEO',
      'Performance',
      'Design Responsive',
    ],
    entreprise: [
      'À propos',
      'Notre équipe',
      'Carrières',
      'Blog',
    ],
    legal: [
      'Mentions légales',
      'Politique de confidentialité',
      'CGV',
      'Cookies',
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#002D62] to-[#001f47] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-4">
                <span className="text-[#00AEEF]">SEO</span>Pro
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Experts en création de sites vitrines optimisés pour le référencement naturel.
                Nous transformons votre présence en ligne en opportunités de croissance.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-white/10 hover:bg-[#00AEEF] rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
                    aria-label={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className="text-gray-300 hover:text-[#00AEEF] transition-colors duration-300 inline-block hover:translate-x-1 transform text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold text-lg mb-4">Entreprise</h4>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className="text-gray-300 hover:text-[#00AEEF] transition-colors duration-300 inline-block hover:translate-x-1 transform text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold text-lg mb-4">Légal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className="text-gray-300 hover:text-[#00AEEF] transition-colors duration-300 inline-block hover:translate-x-1 transform text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/20 pt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-gray-300 text-sm mb-4 sm:mb-0">
            © {currentYear} SEOPro. Tous droits réservés.
          </p>
          <p className="text-gray-300 text-sm">
            Conçu avec ❤️ pour optimiser votre présence en ligne
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
