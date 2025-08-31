import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Heart, Target , Dumbbell} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './swiper-custom.css'; // هنضيف شوية ستايلات خاصة هنا
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
// import image 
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
    name: "Ahmed Yasser",
    specialty: "Head Coach",
    experience: "8 years",
    image: coach1,
    icon: Dumbbell,
    description: "Specializes in powerlifting and functional strength training"
  },
  {
    name: "C Hassan",
    specialty: "Floor Coach",
    experience: "6 years",
    image: coach2,
    icon: Dumbbell,
    description: "Expert in high-intensity interval training and cardiovascular fitness"
  },
  {
    name: "Walaa Ahmed ",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach3,
    icon: Target,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }, {
    name: "C Shams",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach4,
    icon: Target,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }, {
    name: "Noor Khaled",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach5,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }, {
    name: "C Aya",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach6,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }
  , {
    name: "C Walaa ",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach8,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }
  , {
    name: "C Aya",
    specialty: "Fitness & Nutrition",
    experience: "10 years",
    image: coach7,
    icon: Award,
    description: "Certified yoga instructor with focus on mobility and mindfulness"
  }
];

export default function TrainersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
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
            {t('trainers.title')}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t('trainers.subtitle')}
          </p>
        </motion.div>

        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 10000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Pagination, Navigation, Autoplay]}
          className="pb-16"
          ////
        >
          {trainers.map((trainer, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden"
              >
                <div className="relative h-full overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-sky-400/20 backdrop-blur-sm rounded-full p-2">
                    <trainer.icon className="w-6 h-6 text-sky-400" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sky-400 font-semibold">{trainer.specialty}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-400">{trainer.experience}</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {trainer.description}
                  </p>
                  <Link
                    to={`/trainer/${index + 1}`}
                    className="mt-4 w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-2 px-4 rounded-full font-semibold transition-all duration-300 hover:from-sky-400 hover:to-blue-500 text-center block"
                  >
                    {t('trainers.viewProfile')}
                  </Link>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
