import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Award, Users, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import coach1 from "../assets/ahmed-yasser.jpg"
import coach2 from "../assets/hassan.jpg"
import coach3 from "../assets/fitness-coach1.jpg"
import coach4 from "../assets/fitness-coach2.jpg"
import coach5 from "../assets/fitness-coach3.jpg"
import coach6 from "../assets/aya1.jpg"
import coach7 from "../assets/aya2.jpg"
import coach8 from "../assets/coach-gym.jpg"
import { useState } from 'react';
const trainerData = {
  1: {
    name: "Ahmed Yasser",
    specialty: "Head Coach",
    experience: "8",
    image: coach1,
    rating: 4.9,
    clients: 150,
    bio: "Ahmed is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
  // Add more trainer data as needed
  2: {
    name: " C Hassam",
    specialty: "Floor Coach",
    experience: "8",
    image: coach2,
    rating: 4.9,
    clients: 150,
    bio: "Hassan is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
  3: {
    name: " Walaa Ahmed",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach3,
    rating: 4.9,
    clients: 150,
    bio: "Walaa is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
    4: {
    name: " C Shams",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach4,
    rating: 4.9,
    clients: 150,
    bio: "Shams is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
  5: {
    name: " Noor Khaled",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach5,
    rating: 4.9,
    clients: 150,
    bio: "Noor Khaled is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
  6: {
    name: " C Aya",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach6,
    rating: 4.9,
    clients: 150,
    bio: " C Aya is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
  7: {
    name: " C Walaa",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach8,
    rating: 4.9,
    clients: 150,
    bio: "C Walaa is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
   8: {
    name: "C Aya",
    specialty: "Fitness Coach",
    experience: "8",
    image: coach7,
    rating: 4.9,
    clients: 150,
    bio: "C Aya is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",
    certifications: [
      "NSCA Certified Strength and Conditioning Specialist",
      "USA Powerlifting Level 1 Coach",
      "Functional Movement Screen Level 2",
      "CPR/AED Certified"
    ],
    schedule: [
      { day: "Monday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Tuesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Wednesday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Thursday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 8:00 PM"] },
      { day: "Friday", times: ["6:00 AM - 8:00 AM", "5:00 PM - 7:00 PM"] },
      { day: "Saturday", times: ["8:00 AM - 12:00 PM"] },
      { day: "Sunday", times: ["Rest Day"] }
    ],
    transformations: [
      {
        clientName: "John D.",
        before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "6 months",
        program: "Strength Training"
      },
      {
        clientName: "Maria S.",
        before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=300",
        after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=300",
        duration: "4 months",
        program: "Functional Training"
      }
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@addgym.com",
      location: "Main Gym - Downtown"
    }
  },
};

export default function TrainerDetailPage() {
  const { id } = useParams();
  const { t } = useLanguage();
 const [showAlert, setShowAlert] = useState(true);

  const trainer = trainerData[id as keyof typeof trainerData];

  if (!trainer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Trainer not found</h1>
          <Link to="/trainers" className="text-sky-400 hover:text-sky-300">
            Back to Trainers
          </Link>
        </div>
      </div>
    );
  }

     if (!showAlert) return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
 
        <Link 
          to="/trainers"
          className="inline-flex items-center text-sky-400 hover:text-sky-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          {t('common.back')} to Trainers
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Trainer Info */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden sticky top-24"
            >
              <div className="relative h-80">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="text-white text-sm font-semibold">{trainer.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h1 className="text-2xl font-bold text-white mb-2">{trainer.name}</h1>
                <p className="text-sky-400 font-semibold mb-2">{trainer.specialty}</p>
                <p className="text-gray-400 mb-4">{trainer.experience} {t('common.years')} {t('common.experience')}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-300">
                    <Users className="w-5 h-5 mr-3 text-sky-400" />
                    {trainer.clients} Active Clients
                  </div>
                  <div className="flex items-center text-gray-300">
                    <MapPin className="w-5 h-5 mr-3 text-sky-400" />
                    {trainer.contact.location}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Phone className="w-5 h-5 mr-3 text-sky-400" />
                    {trainer.contact.phone}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Mail className="w-5 h-5 mr-3 text-sky-400" />
                    {trainer.contact.email}
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 text-white py-3 px-6 rounded-full font-semibold transition-all duration-300 hover:from-sky-400 hover:to-blue-500">
                  Book Session
                </button>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-4">About</h2>
              <p className="text-gray-300 leading-relaxed">{t(trainer.bio)}</p>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-sky-400" />
                Certifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainer.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-700/30 rounded-lg">
                    <div className="w-2 h-2 bg-sky-400 rounded-full mr-3" />
                    <span className="text-gray-300">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3 text-sky-400" />
                Weekly Schedule
              </h2>
              <div className="space-y-4">
                {trainer.schedule.map((day, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                    <span className="font-semibold text-white">{day.day}</span>
                    <div className="text-gray-300">
                      {day.times.map((time, timeIndex) => (
                        <div key={timeIndex} className="text-sm">
                          {time}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Client Transformations */}
            {/* <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Client Transformations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {trainer.transformations.map((transformation, index) => (
                  <div key={index} className="bg-gray-700/30 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">{transformation.clientName}</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-400 mb-2">{t('transformations.before')}</p>
                        <img 
                          src={transformation.before} 
                          alt="Before"
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400 mb-2">{t('transformations.after')}</p>
                        <img 
                          src={transformation.after} 
                          alt="After"
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">{t('transformations.duration')}:</span>
                        <span className="text-white">{transformation.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">{t('transformations.program')}:</span>
                        <span className="text-white">{transformation.program}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div> */}
          </div>
        </div>
      </div>
    </div>
  );
   return (
       <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-gradient-to-r from-red-600 via-amber-500 to-yellow-400 p-[3px] rounded-3xl max-w-lg w-[90%]"
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 0px rgba(56,189,248,0.5)",
              "0 0 40px rgba(56,189,248,0.9)",
              "0 0 0px rgba(56,189,248,0.5)",
            ],
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-gray-900/95 backdrop-blur-lg rounded-3xl px-8 py-10 flex flex-col items-center text-center relative"
        >
          {/* زرار اغلاق */}
          <button
            onClick={() => setShowAlert(false)}
            className="absolute top-4 right-4 text-gray-300 hover:text-white text-xl"
          >
            ✕
          </button>

          <motion.div
            animate={{ rotate: [0, -5, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="mb-4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-14 w-14 text-yellow-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L4.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </motion.div>

          <h3 className="text-2xl font-bold text-white mb-3">⚠️ تنويه مهم</h3>
          <p className="text-gray-200 text-base leading-relaxed">
            بعض المعلومات المعروضة داخل هذه الصفحة غير دقيقة
            وسيتم تحديثها قريبًا لتصبح صحيحة وكاملة ✅
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}