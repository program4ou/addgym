import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Users, Clock, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const features = [
    {
      icon: Trophy,
      titleKey: "features.equipment",
      descKey: "features.equipmentDesc"
    },
    {
      icon: Users,
      titleKey: "features.trainers",
      descKey: "features.trainersDesc"
    },
    {
      icon: Clock,
      titleKey: "features.access",
      descKey: "features.accessDesc"
    },
    {
      icon: Zap,
      titleKey: "features.energy",
      descKey: "features.energyDesc"
    }
  ];

  return (
    <section ref={ref} className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="mb-4">
                <feature.icon className="w-12 h-12 text-sky-400 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 text-center">
                {t(feature.titleKey)}
              </h3>
              <p className="text-gray-300 text-center leading-relaxed">
                {t(feature.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}