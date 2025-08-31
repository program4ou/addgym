import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const transformations = [
  {
    id: 1,
    name: "John Martinez",
    age: 28,
    before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "8",
    program: "Strength Training",
    weightLoss: "25 lbs",
    story: "Lost 25 pounds and gained incredible strength through consistent training and proper nutrition."
  },
  {
    id: 2,
    name: "Sarah Chen",
    age: 32,
    before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "6",
    program: "CrossFit",
    weightLoss: "18 lbs",
    story: "Transformed her body and mindset through high-intensity CrossFit training."
  },
  {
    id: 3,
    name: "Mike Johnson",
    age: 35,
    before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "10",
    program: "Powerlifting",
    weightLoss: "30 lbs",
    story: "Built massive strength while losing fat through powerlifting and nutrition coaching."
  },
  {
    id: 4,
    name: "Lisa Wang",
    age: 29,
    before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "4",
    program: "Yoga & Cardio",
    weightLoss: "15 lbs",
    story: "Found balance and strength through yoga while improving cardiovascular health."
  },
  {
    id: 5,
    name: "David Rodriguez",
    age: 26,
    before: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "7",
    program: "MMA Training",
    weightLoss: "22 lbs",
    story: "Developed fighting skills while achieving peak physical condition."
  },
  {
    id: 6,
    name: "Emma Thompson",
    age: 31,
    before: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400",
    after: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400",
    duration: "5",
    program: "HIIT & Cardio",
    weightLoss: "20 lbs",
    story: "Achieved her dream body through high-intensity interval training."
  }
];

const programs = ["All", "Strength Training", "CrossFit", "Powerlifting", "Yoga & Cardio", "MMA Training", "HIIT & Cardio"];

export default function TransformationsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();
  const [selectedProgram, setSelectedProgram] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransformations = transformations.filter(transformation => {
    const matchesProgram = selectedProgram === "All" || transformation.program === selectedProgram;
    const matchesSearch = transformation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transformation.program.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesProgram && matchesSearch;
  });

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
            {t('transformations.title')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('transformations.subtitle')}
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('common.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-sky-400 transition-colors"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="bg-gray-800/50 border border-gray-700 rounded-full px-4 py-3 text-white focus:outline-none focus:border-sky-400 transition-colors"
              >
                {programs.map(program => (
                  <option key={program} value={program}>
                    {program === "All" ? t('common.all') : program}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Transformations Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTransformations.map((transformation, index) => (
            <motion.div
              key={transformation.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{transformation.name}</h3>
                  <span className="text-sm text-gray-400">Age {transformation.age}</span>
                </div>
                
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

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">{t('transformations.duration')}:</span>
                    <span className="text-white">{transformation.duration} {t('transformations.months')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">{t('transformations.program')}:</span>
                    <span className="text-sky-400">{transformation.program}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Weight Loss:</span>
                    <span className="text-white">{transformation.weightLoss}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {transformation.story}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTransformations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No transformations found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}