import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Scene3D from '../components/Scene3D';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ServicesSection from '../components/ServicesSection';
import PlansSection from '../components/PlansSection';
import TrainersSection from '../components/TrainersSection';
import Footer from '../components/Footer';

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLoadComplete = () => {
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-x-hidden">
      {/* Loading Screen */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: loading ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 bg-black z-50 flex items-center justify-center"
        style={{ pointerEvents: loading ? 'auto' : 'none' }}
      >
        <div className="text-center">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-4xl font-bold mb-4"
          >
            ADD<span className="text-sky-400">GYM</span>
          </motion.div>
          <div className="w-12 h-12 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </motion.div>

      {/* 3D Scene - Only on desktop */}
      {<Scene3D onLoadComplete={handleLoadComplete} />}
      
      {/* Mobile loading complete */}
      {isMobile && !loading && (
        <div style={{ opacity: 0, height: 0 }} onLoad={handleLoadComplete} />
      )}

      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-transparent to-blue-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.1),transparent_50%)]"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <ServicesSection />
        <PlansSection />
        <TrainersSection />
        <Footer />
      </main>

      {/* Mobile load trigger */}
      {isMobile && (
        <div 
          className="opacity-0 pointer-events-none" 
          ref={() => setTimeout(() => setLoading(false), 1000)}
        />
      )}
    </div>
  );
}