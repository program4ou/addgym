import { useState, useEffect } from 'react';
import { Link,  useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Dumbbell, Home, Users ,Sparkles ,MapPin,CreditCard} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useClerk, useUser, UserButton, SignedIn, SignedOut } from '@clerk/clerk-react';



export default function Navigation() {
  // const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);
  const { openSignIn } = useClerk();
  const { user } = useUser();
const navigate = useNavigate();
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/services', label: t('nav.services') },
    { path: '/trainers', label: t('nav.trainers') },
    // { path: '/transformations', label: t('nav.transformations') },
    { path: '/gyms', label: t('nav.gyms') },
    { path: '/pricing', label: t('nav.pricing') },
  ];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-white">
              {t('hero.title')}<span className="text-sky-400">GYM</span>
            </span>
            <motion.div
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: 1, scale: 0.4 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ rotateZ: 360, y: [0, -10, 0] }}
                transition={{ rotateZ: { duration: 4, repeat: Infinity, ease: "linear" }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
                className="text-sky-400"
              >
                <Dumbbell size={80} />
              </motion.div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
             {/* Clerk Login / Profile */}
             <SignedOut>
              <button
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-sky-400 transition-colors"
                onClick={openSignIn}
              >
                {t('nav.login')}
              </button>
            </SignedOut>
           

            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-sky-400 bg-sky-400/10'
                    : 'text-gray-300 hover:text-sky-400 hover:bg-sky-400/5'
                }`}
              >
                {item.label}
              </Link>
            ))}       
          </div>

          {/* Language Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-sky-400 transition-colors"
            >
              <Globe size={16} />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </div>
           <SignedIn>
              <div className="flex items-center space-x-2 ">
              
                  {/* Mobile Login/Profile */}
                  <div>
                    {isMobile == true ? (
                      <UserButton>
                        <UserButton.MenuItems>
                          <UserButton.Action label={t('nav.home')} labelIcon={<Home size={16} />}  onClick={()=> navigate('/')} />
                          <UserButton.Action label={t('nav.services')} labelIcon={<Dumbbell size={16} />} onClick={()=> navigate('/services')} />
                          <UserButton.Action label={t('nav.trainers')} labelIcon={<Users size={16} />} onClick={()=> navigate('/trainers')} />
                          {/* <UserButton.Action label={t('nav.transformations')} labelIcon={<Sparkles size={16} />} onClick={()=> navigate('/transformations')} /> */}
                          <UserButton.Action label={t('nav.gyms')} labelIcon={<MapPin size={16} />} onClick={()=> navigate('/gyms')} />
                          <UserButton.Action label={t('nav.pricing')} labelIcon={<CreditCard size={16} />} onClick={()=> navigate('/pricing')} />

                        </UserButton.MenuItems>
                      </UserButton>
                    ) : (
                        <UserButton />
                    )}
                  </div>
              </div>
            </SignedIn>
        </div>
      </div>

      {/* Mobile Navigation */}
      {/* <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0 }}
        className="md:hidden overflow-hidden bg-black/90 backdrop-blur-md"
      >
        <div className="px-2 pt-2 pb-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                location.pathname === item.path
                  ? 'text-sky-400 bg-sky-400/10'
                  : 'text-gray-300 hover:text-sky-400 hover:bg-sky-400/5'
              }`}
            >
              {item.label}
            </Link>
          ))}

        
         
        

        </div>
      </motion.div> */}
    </nav>
  );
}
