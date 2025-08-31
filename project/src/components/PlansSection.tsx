import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Star } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { FaWhatsapp } from "react-icons/fa";

const plans = [
  {
    name: "Basic",
    price: "50E£",
    period: "day",
    description: "Suitable for discovering the gym",
    features: [
      "basic.access",
      "basic.training",
      "basic.locker",
      "basic.consultation",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "500E£",
    period: "month",
    description: "Most popular choice",
    features: [
      "premium.access",
      "premium.training",
      "premium.trainer",
      "premium.nutrition",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "350E£",
    period: "month",
    description: "Ultimate Weight experience",
    features: [
      "elite.training",
      "elite.access",
      "elite.trainer",
      "elite.locker",
      "elite.guid",
    ],
    popular: false,
  },
];

export default function PlansSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  // 🔹 state للتحكم في ظهور الانذار
  const [showAlert, setShowAlert] = useState(false);

  const handleGetStarted = () => {
    setShowAlert(true);
  };

  return (
    <section
      ref={ref}
      className="py-20 px-4 relative z-10"
      id="payment-section"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t("plans.title")}
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {t("plans.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border transition-all duration-300 hover:transform hover:scale-105 ${
                plan.popular
                  ? "border-sky-400/50 hover:border-sky-400"
                  : "border-gray-700/50 hover:border-sky-400/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-sky-400 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={16} />
                    {t("plans.mostPopular")}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {t(`plans.${plan.name.toLowerCase()}`)}
                </h3>
                <p className="text-gray-400 mb-4">
                  {t(`plans.${plan.name.toLowerCase()}Desc`)}
                </p>
                <div className="flex items-baseline justify-center mb-4">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 ml-2">
                    /{t(`plans.${plan.period}`)}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-gray-300"
                  >
                    <Check className="w-5 h-5 text-sky-400 mr-3 flex-shrink-0" />
                    {t(`features.${feature}`)}
                  </li>
                ))}
              </ul>

              <button
                onClick={handleGetStarted}
                className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white hover:from-sky-400 hover:to-blue-500"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
              >
                {t("plans.getStarted")}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 Overlay Alert */}
      {showAlert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setShowAlert(false)} // يقفل لما تدوس بره
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-[3px] rounded-3xl max-w-lg w-[90%]"
            onClick={(e) => e.stopPropagation()} // يمنع القفل لما تدوس جوه
          >
            <div className="bg-gray-900/95 backdrop-blur-lg rounded-3xl px-8 py-10 flex flex-col items-center text-center">
              <h3 className="text-2xl font-bold text-white mb-3">
                💳 سيتم إضافة الدفع أونلاين قريبًا
              </h3>
              <p className="text-gray-200 text-base leading-relaxed mb-6">
                يمكنك الدفع عن طريق{" "}
                <span className="font-semibold">فودافون كاش</span> أو{" "}
                <span className="font-semibold">انستا باي</span> 🚀
              </p>

              <motion.a
                whileHover={{ scale: 1.1, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                href="https://wa.me/201019071456" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
              >
                <FaWhatsapp size={24} />
                تواصل عبر واتساب
              </motion.a>

              <button
                onClick={() => setShowAlert(false)}
                className="mt-6 text-gray-400 hover:text-white"
              >
                إغلاق ✖
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
