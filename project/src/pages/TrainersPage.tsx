import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Target, Dumbbell, Zap, Shield, Activity, Calendar, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import coach1 from "../assets/ahmed-yasser.jpg"
import coach2 from "../assets/hassan.jpg"
import coach3 from "../assets/fitness-coach1.jpg"
import coach4 from "../assets/fitness-coach2.jpg"
import coach5 from "../assets/fitness-coach3.jpg"
import coach6 from "../assets/aya1.jpg"
import coach7 from "../assets/aya2.jpg"
import coach8 from "../assets/coach-gym.jpg"
const trainers = [
  {
    id: 1,
      name: "Ahmed Yasser",
    specialty: "Head Coach",
    experience: "8 years",
    image: coach1,
    icon: Dumbbell,
    description: "Specializes in powerlifting and functional strength training",
    rating: 4.9,
    clients: 150
  },
  {
    id: 2,
    name: "C Hassan",
    specialty: "Floor Coach",
    experience: "6 years",
    image: coach2,
    icon: Dumbbell,
    description: "Expert in high-intensity interval training and cardiovascular fitness",
    rating:"New",
    clients: 120
  },
  {
    id: 3,
    name: "Walaa Ahmed ",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach3,
    icon: Target,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 5.0,
    clients: 200
  },
  {
    id: 4,
    name: "C Shams",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach4,
    icon: Target,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 4.9,
    clients: 180
  },
  {
    id: 5,
   name: "Noor Khaled",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach5,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 4.8,
    clients: 90
  },
  {
    id: 6,
     name: "C Aya",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach6,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 5.0,
    clients: 75
  }
  ,
  {
    id: 7,
    name: "C Walaa ",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach8,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 5.0,
    clients: 75
  }
  ,
  {
    id: 8,
     name: "C Aya",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach7,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness",
    rating: 5.0,
    clients: 75
  }
];

export default function TrainersPage() {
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
            {t('trainers.title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('trainers.subtitle')}
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group"
            >
              <div className="relative  w-full overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-sky-400/20 backdrop-blur-sm rounded-full p-2">
                  <trainer.icon className="w-6 h-6 text-sky-400" />
                </div>
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                  <Activity className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="text-white text-sm font-semibold">{trainer.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sky-400 font-semibold">{trainer.specialty}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-400">{trainer.experience} {t('common.years')} {t('common.experience')}</span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {trainer.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {trainer.clients} clients
                  </div>
                </div>
                <Link
                  to={`/trainer/${trainer.id}`}
                  className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-2 px-4 rounded-full font-semibold transition-all duration-300 hover:from-sky-400 hover:to-blue-500 text-center block"
                >
                  {t('trainers.viewProfile')}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}