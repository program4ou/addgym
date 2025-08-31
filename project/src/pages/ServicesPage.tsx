import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, Shield, Heart, Dumbbell, Target, Activity, Clock, Users, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import mma from "../assets/mma.jpg"
import kongfu from "../assets/kongfu2.jpg"
import yoga from "../assets/yoga.jpg"
// import dance from "../assets/dance.jpg"
import boxing from "../assets/boxing.jpg"
import boxinggirl from "../assets/boxing-girl.jpg"
import zomba from "../assets/zomba.jpg"
import insanity from "../assets/insanity-coach.jpg"
import zomba_aerobics from "../assets/aerobicszomba.jpg"
import hawssa_dance from "../assets/hawssadance.jpg"
const services = [
  {
    icon: Shield,
    key: 'womensBoxing',
    image: boxinggirl,
    features: ['High-intensity workouts', 'Functional movements', 'Community support', 'Scalable for all levels'],
    schedule: ['Mon-Fri: 6:00 AM, 7:00 AM, 6:00 PM, 7:00 PM', 'Sat-Sun: 8:00 AM, 10:00 AM']
  },
  {
    icon: Shield,
    key: 'boxing',
    image: boxing,
    features: ['Technical boxing drills', 'Self-defense techniques', 'Professional coaching', 'Competition preparation'],
    schedule: ['Mon-Wed-Fri: 7:00 PM - 8:30 PM', 'Tue-Thu: 6:00 PM - 7:30 PM', 'Sat: 10:00 AM - 12:00 PM']
  },
  {
    icon: Shield,
    key: 'mma',
    image: mma,
    features: ['Striking and grappling', 'Self-defense', 'Strength and conditioning', 'Mixed martial arts basics'],
    schedule: ['Mon-Wed-Fri: 5:00 PM - 6:00 PM', 'Sat: 9:00 AM - 10:30 AM']
  },
  {
    icon: Shield,
    key: 'kungfu',
    image: kongfu,
    features: ['Traditional martial arts', 'Discipline and focus', 'Mind-body connection', 'Cultural heritage'],
    schedule: ['Daily: 7:00 AM, 12:00 PM, 6:00 PM', 'Weekend workshops available']
  },
  {
    icon: Heart,
    key: 'yoga',
    image: yoga,
    features: ['Flexibility and balance', 'Stress reduction', 'Breathing techniques', 'Mindfulness practice'],
    schedule: ['Mon-Wed-Fri: 5:00 AM - 7:00 AM', 'Tue-Thu-Sat: 6:00 PM - 8:00 PM']
  },
  {
    icon: Heart,
    key: 'zumba',
    image: zomba,
    features: ['High-energy dance', 'Fun group atmosphere', 'Cardio endurance', 'Calorie burning'],
    schedule: ['Mon-Fri: 6:00 AM, 12:00 PM, 7:00 PM', 'Sat-Sun: 9:00 AM, 11:00 AM']
  },
  {
    icon: Activity,
    key: 'insanity',
    image: insanity,
    features: ['HIIT workouts', 'Extreme cardio', 'Strength endurance', 'Maximum calorie burn'],
    schedule: ['Mon-Fri: 6:00 AM, 12:00 PM, 7:00 PM', 'Sat-Sun: 9:00 AM, 11:00 AM']
  },
  {
    icon: Zap,
    key: 'aerobics',
    image: zomba_aerobics,
    features: ['Cardio conditioning', 'Rhythmic movement', 'Coordination improvement', 'Weight management'],
    schedule: ['Mon-Fri: 6:00 AM, 12:00 PM, 7:00 PM', 'Sat-Sun: 9:00 AM, 11:00 AM']
  },
  {
    icon: Target,
    key: 'hawssa',
    image: hawssa_dance,
    features: ['Energetic dance', 'Cultural rhythm', 'Group fun', 'Cardio workout'],
    schedule: ['Mon-Fri: 6:00 AM, 12:00 PM, 7:00 PM', 'Sat-Sun: 9:00 AM, 11:00 AM']
  },
];


export default function ServicesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {t('services.title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div ref={ref} className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="relative  rounded-2xl overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={t(`services.${service.key}`)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 bg-sky-400/20 backdrop-blur-sm rounded-full p-4">
                    <service.icon className="w-8 h-8 text-sky-400" />
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {t(`services.${service.key}`)}
                </h2>
                <p className="text-xl text-gray-300 mb-8">
                  {t(`services.${service.key}Desc`)}
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-sky-400 mb-3 flex items-center">
                      <Award className="w-5 h-5 mr-2" />
                      Features
                    </h3>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-gray-300 flex items-center">
                          <div className="w-2 h-2 bg-sky-400 rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-sky-400 mb-3 flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      Schedule
                    </h3>
                    <ul className="space-y-2">
                      {service.schedule.map((time, timeIndex) => (
                        <li key={timeIndex} className="text-gray-300">
                          {time}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}