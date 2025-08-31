import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Clock, Phone, Mail, Dumbbell, Users, Wifi, Car, ShowerHead as Shower, Coffee, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import video from "../assets/202507091431 (1).mp4"
const gyms = [
  {
    id: 2,
    name: "Add Gym ",
    address: "Alexandria, AlAgamy, Al Radwan",
    phone: "01019071456",
    email: "ddgym.com",
    video: video, // حط الفيديو هنا
    hours: {
      weekdays: "24/7",
      weekends: "24/7",
      is24_7: true
    },
    facilities: [
      { icon: Dumbbell, name: "Free Weights" },
      { icon: Users, name: "Group Classes" },
      { icon: Shower, name: "Locker Rooms" },
      { icon: Coffee, name: "Smoothie Bar" }
    ]
  },
];

export default function GymsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const [videoOpen, setVideoOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = (videoUrl) => {
    setActiveVideo(videoUrl);
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setActiveVideo(null);
    setVideoOpen(false);
  };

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
            {t('gyms.title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('gyms.subtitle')}
          </p>
        </motion.div>

        <div ref={ref} className="space-y-12">
          {gyms.map((gym, index) => (
            <motion.div
              key={gym.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* بدل الصورة */}
                <div className="relative h-80 lg:h-auto group  ">
                  <video
                    src={gym.video}
                    className="w-full h-full absolute -rotate-90  object-cover rounded-none"
                    muted
                    playsInline
                    loop
                    autoPlay
                    
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />
                  <button
                    onClick={() => openVideo(gym.video)}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-sky-600 hover:bg-sky-500 text-white p-4 rounded-full shadow-xl transition"
                  >
                    ▶
                  </button>
                  {gym.hours.is24_7 && (
                    <div className="absolute top-4 left-4 bg-sky-400/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-sky-400 text-sm font-semibold">{t('gyms.open247')}</span>
                    </div>
                  )}
                </div>

                {/* باقي التفاصيل */}
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-white mb-4">{gym.name}</h2>
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-sky-400 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{gym.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-sky-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{gym.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 text-sky-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{gym.email}</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-sky-400 mb-3 flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      {t('gyms.hours')}
                    </h3>
                    <p className="text-gray-300">{t('gyms.open247')}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-sky-400 mb-4">{t('gyms.facilities')}</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {gym.facilities.map((facility, facilityIndex) => (
                        <div key={facilityIndex} className="flex items-center text-gray-300">
                          <facility.icon className="w-4 h-4 text-sky-400 mr-2" />
                          <span className="text-sm">{facility.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 px-6 rounded-full font-semibold transition-all duration-300 hover:from-sky-400 hover:to-blue-500">
                    <a href="https://www.google.com/maps/dir/31.1095286,29.7554519/31.10467,29.76569/@31.1085673,29.7691315,15z/data=!3m1!4b1!4m4!4m3!1m1!4e1!1m0?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D">{t('gyms.getDirections')}</a>
                    
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ✅ Modal Video */}
      {videoOpen && (
        <div className="fixed  inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="relative w-full max-w-4xl mx-auto aspect-video">
            <button
              onClick={closeVideo}
              className="absolute -top-6 -right-6 bg-red-600 hover:bg-red-500 text-white rounded-full p-2 z-50"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={activeVideo}
              className="w-full h-full rounded-lg"
              controls
              autoPlay
               
                playsInline
                loop
            />
          </div>
        </div>
      )}
    </div>
  );
}
