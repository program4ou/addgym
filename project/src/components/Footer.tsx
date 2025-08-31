import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <footer ref={ref} className="py-16 px-4 relative z-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              {t('hero.title')}<span className="text-sky-400">GYM</span>
            </h3>
            <p className="text-gray-400 mb-4">
              {t('hero.subtitle')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.aboutUs')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.classes')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('nav.trainers')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.pricing')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.programs')}</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.strengthTraining')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.cardioClasses')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('services.yoga')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">{t('footer.personalTraining')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.contactInfo')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400">
                <MapPin size={16} className="mr-2 text-sky-400" />
                123 Fitness Street, City, State 12345
              </li>
              <li className="flex items-center text-gray-400">
                <Phone size={16} className="mr-2 text-sky-400" />
                (555) 123-4567
              </li>
              <li className="flex items-center text-gray-400">
                <Mail size={16} className="mr-2 text-sky-400" />
                info@addgym.com
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="border-t border-gray-800 pt-8 text-center"
        >
          <p className="text-gray-400">
            {t('footer.copyright')}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}