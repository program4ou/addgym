import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Heart, Activity } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import mma from "../assets/mma.jpg"
import kongfu from "../assets/kongfu2.jpg"
import yoga from "../assets/yoga.jpg"
import dance from "../assets/dance.jpg"
import boxing from "../assets/boxing.jpg"
import boxinggirl from "../assets/boxing-girl.jpg"
import zomba from "../assets/zomba.jpg"
import insanity from "../assets/insanity-coach.jpg"
import zomba_aerobics from "../assets/aerobicszomba.jpg"
import hawssa_dance from "../assets/hawssadance.jpg"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const services = [
  {
    icon: Shield,
    key: 'boxinggirl',
    image: boxinggirl
  },
    {
    icon: Shield,
    key: 'boxing',
    image: boxing
  },
  {
    icon: Shield,
    key: 'mma',
    image: mma
  },
  {
    icon: Shield,
    key: 'kungfu',
    image: kongfu
  },
  {
    icon: Heart,
    key: 'yoga',
    image: yoga
  },
  {
    icon: Heart,
    key: 'bellydance',
    image: dance
  },
  {
    icon: Heart,
    key: 'zomba',
    image: zomba
  },
   {
    icon: Activity,
    key: 'insanity',
    image: insanity
  },
   {
    icon: Zap,
    key: 'aerobics',
    image: zomba_aerobics
  }
  ,
   {
    icon: Activity,
    key: 'hawssa',
    image: hawssa_dance
  }
  
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useLanguage();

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
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            loop
            className="pb-16"
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 transform hover:scale-105 overflow-hidden max-w-3xl mx-auto"
                >
                  <div className="inline-block rounded-xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={t(`services.${service.key}`)}
                      className="block w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-sky-400/20 backdrop-blur-sm rounded-full p-3">
                      <service.icon className="w-6 h-6 text-sky-400" />
                    </div>
                  </div>

                  <div className="  p-6 text-center">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {t(`services.${service.key}`)}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {t(`services.${service.key}Desc`)}
                    </p>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="absolute text-center  top-1/2 left-0 z-10 -translate-y-1/2">
            <button className="swiper-button-prev bg-white/10 hover:bg-white/20 text-white p-10 rounded-full">
              
            </button>
          </div>
          <div className="absolute top-1/2 right-0 z-10 -translate-y-1/2">
            <button className="swiper-button-next bg-white/10 hover:bg-white/20 text-white p-10 rounded-full">
              
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
