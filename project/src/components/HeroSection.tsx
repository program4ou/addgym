import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function HeroSection() {
  const [showButton, setShowButton] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
   
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 2000);

    return () => {
    
      clearTimeout(timer);
    };
  }, []);
 const handleScrollToPayment = () => {
    const section = document.getElementById("payment-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
            {t('hero.title')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              GYM
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            {t('hero.subtitle')}
          </p>
        </motion.div>

        {/* Mobile fallback - animated SVG */}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-gray-400 text-lg mb-8"
        >
          {t('hero.description')}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: showButton ? 1 : 0, 
            scale: showButton ? 1 : 0.8 
          }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-sky-400 hover:to-blue-500"
          style={{
            boxShadow: showButton ? '0 0 30px rgba(34, 197, 94, 0.3)' : 'none'
          }}
            onClick={handleScrollToPayment}
        >
          {t('hero.joinNow')}
        </motion.button>
      </div>
    </section>
  );
}