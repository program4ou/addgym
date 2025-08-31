import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.trainers": "Trainers",
    "nav.transformations": "Transformations",
    "nav.gyms": "Gyms",
    "nav.pricing": "Pricing",
    "nav.login": "Login",

    // Hero Section
    "hero.title": "ADD",
    "hero.subtitle": "Add Power to your Life",
    "hero.description":
      "Premium fitness experience • State-of-the-art equipment • Expert trainers",
    "hero.joinNow": "Join Now",

    // Features
    "features.title": "Why Choose Add Gym?",
    "features.subtitle":
      "Experience the ultimate fitness destination with cutting-edge facilities and unmatched service",
    "features.equipment": "Premium Equipment",
    "features.equipmentDesc":
      "State-of-the-art machines and free weights from top brands",
    "features.trainers": "Expert Trainers",
    "features.trainersDesc":
      "Certified professionals to guide your fitness journey",
    "features.access": "24/7 Access",
    "features.accessDesc":
      "Train on your schedule with round-the-clock gym access",
    "features.energy": "High Energy",
    "features.energyDesc":
      "Motivating atmosphere with energizing music and lighting",

    // Services
   'services.subtitle': 'Comprehensive fitness programs designed for every goal',

'services.womensBoxing': "Women's Boxing",
'services.womensBoxingDesc': 'Technical boxing classes designed for women',

'services.boxing': 'Boxing Classes',
'services.boxingDesc': 'Technical boxing training for all levels',

'services.mma': 'MMA Training',
'services.mmaDesc': 'Mixed martial arts: striking, grappling, and conditioning',

'services.kungfu': 'Kung Fu',
'services.kungfuDesc': 'Traditional martial arts and self-defense',

'services.yoga': 'Yoga Classes',
'services.yogaDesc': 'Mindfulness, flexibility, and balance',

'services.bellydance': 'Belly Dance',
'services.bellydanceDesc': 'Graceful movement, rhythm, and core strength',

'services.zumba': 'Zumba Classes',
'services.zumbaDesc': 'High-energy dance fitness workout',

'services.insanity': 'Insanity® Classes',
'services.insanityDesc': 'High-intensity interval training (HIIT) program',

'services.aerobics': 'Aerobics Classes',
'services.aerobicsDesc': 'Cardio group workouts to boost endurance',

'services.hawssa': 'Hawssa Dance Classes',
'services.hawssaDesc': 'Energetic group dance for cardio and fun',

    // Plans
    "plans.title": "Choose Your Plan",
    "plans.subtitle":
      "Flexible membership options designed to fit your lifestyle and goals",
    "plans.basic": "Basic",
    "plans.basicDesc": "Suitable for discovering the gym",
    "plans.premium": "Premium",
    "plans.premiumDesc": "Most popular choice",
    "plans.elite": "Elite",
    "plans.eliteDesc": "Ultimate Weight experience",
    "plans.month": "month",
    "plans.day": "Day",
    "plans.getStarted": "Get Started",
    "plans.mostPopular": "Most Popular",
    "features.basic.access": "Gym access 24 hours",
    "features.basic.training": "Weight training and cardio",
    "features.basic.locker": "Locker room access",
    "features.basic.consultation": "Free initial consultation",
    "features.premium.access": "24/7 gym access",
    "features.premium.training": "Weight training and cardio",
    "features.premium.trainer": "Personal trainer session",
    "features.premium.nutrition": "Nutritional guidance",
    "features.elite.training": "Weight training ",
    "features.elite.access": "24/7 gym access",
    "features.elite.trainer": "Unlimited personal training",
    "features.elite.locker": "Locker room access",
    "features.elite.guid": "Nutritional guidance",

    // Trainers
    "trainers.title": "Meet Our Expert Trainers In Gym",
    "trainers.subtitle":
      "Professional trainers dedicated to helping you achieve your fitness goals",
    "trainers.viewProfile": "View Profile",

    // Payment
    "payment.title": "Complete Your Membership",
    "payment.planDetails": "Plan Details",
    "payment.personalInfo": "Personal Information",
    "payment.paymentMethod": "Payment Method",
    "payment.firstName": "First Name",
    "payment.lastName": "Last Name",
    "payment.code": "Code for your membership card",
    "payment.phone": "Phone",
    "payment.cardNumber": "Card Number",
    "payment.expiryDate": "Expiry Date",
    "payment.cvv": "CVV",
    "payment.cardholderName": "Cardholder Name",
    "payment.billingAddress": "Billing Address",
    "payment.address": "Address",
    "payment.city": "City",
    "payment.zipCode": "ZIP Code",
    "payment.country": "Country",
    "payment.completePayment": "Complete Payment",
    "payment.securePayment": "Secure Payment",
    "payment.total": "Total",

    // Footer
    "footer.quickLinks": "Quick Links",
    "footer.programs": "Programs",
    "footer.contactInfo": "Contact Info",
    "footer.aboutUs": "About Us",
    "footer.classes": "Classes",
    "footer.pricing": "Pricing",
    "footer.strengthTraining": "Strength Training",
    "footer.cardioClasses": "Cardio Classes",
    "footer.personalTraining": "Personal Training",
    "footer.copyright":
      "© 2024 Add Gym. All rights reserved. Built with passion for fitness.",

    // Common
    "common.loading": "Loading...",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.close": "Close",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.submit": "Submit",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.all": "All",
    "common.years": "years",
    "common.experience": "experience",

    // Transformations
    "transformations.title": "Amazing Transformations",
    "transformations.subtitle":
      "Real results from real people who transformed their lives at Add Gym",
    "transformations.before": "Before",
    "transformations.after": "After",
    "transformations.duration": "Duration",
    "transformations.program": "Program",
    "transformations.months": "months",

    // Gyms
    "gyms.title": "Our Locations",
    "gyms.subtitle": "Find the Add Gym location nearest to you",
    "gyms.facilities": "Facilities",
    "gyms.hours": "Hours",
    "gyms.contact": "Contact",
    "gyms.getDirections": "Get Directions",
    "gyms.open247": "Open 24/7",
    "gyms.weekdays": "Mon-Fri: 5:00 AM - 11:00 PM",
    "gyms.weekends": "Sat-Sun: 6:00 AM - 10:00 PM",
    "bio.bio": "Ahmed is a certified strength and conditioning specialist with over 8 years of experience helping clients achieve their fitness goals. She specializes in powerlifting, functional training, and injury prevention.",

  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.services": "الخدمات",
    "nav.trainers": "المدربين",
    "nav.transformations": "التحولات",
    "nav.gyms": "الصالات",
    "nav.pricing": "الأسعار",
    "nav.login": "سجل دخول ",

    // Hero Section
    "hero.title": "ADD",
    "hero.subtitle": "Add Power to your Life",
    "hero.description": "تجربة لياقة متميزة • معدات حديثة • مدربين خبراء",
    "hero.joinNow": "انضم الآن",

    // Features
    "features.title": "لماذا تختار ADD Gym؟",
    "features.subtitle":
      "اختبر وجهة اللياقة المثلى مع مرافق متطورة وخدمة لا مثيل لها",
    "features.equipment": "معدات متميزة",
    "features.equipmentDesc": "آلات حديثة وأوزان حرة من أفضل العلامات التجارية",
    "features.trainers": "مدربين خبراء",
    "features.trainersDesc": "محترفين معتمدين لإرشادك في رحلة اللياقة",
    "features.access": "وصول 24/7",
    "features.accessDesc": "تدرب وفقاً لجدولك مع وصول على مدار الساعة",
    "features.energy": "طاقة عالية",
    "features.energyDesc": "جو محفز مع موسيقى وإضاءة منشطة",

    // Services
    "services.title": "خدماتنا",
 'services.subtitle': 'برامج لياقة شاملة مصممة لتحقيق كل الأهداف',

'services.womensBoxing': 'ملاكمة للسيدات',
'services.womensBoxingDesc': 'حصص ملاكمة فنية مخصصة للسيدات',

'services.boxing': 'حصص الملاكمة',
'services.boxingDesc': 'تدريب ملاكمة تقني لجميع المستويات',

'services.mma': 'تدريب MMA',
'services.mmaDesc': 'فنون القتال المختلطة: ضرب، مصارعة، ولياقة بدنية',

'services.kungfu': 'كونغ فو',
'services.kungfuDesc': 'فنون قتالية تقليدية ودفاع عن النفس',

'services.yoga': 'حصص اليوغا',
'services.yogaDesc': 'الذهن الواعي، المرونة، والتوازن',

'services.bellydance': 'رقص شرقي',
'services.bellydanceDesc': 'حركات انسيابية، إيقاع، وقوة للجسم',

'services.zumba': 'حصص الزومبا',
'services.zumbaDesc': 'تمارين لياقة راقصة عالية الطاقة',

'services.insanity': 'حصص إنسانيتي®',
'services.insanityDesc': 'برنامج تدريب عالي الكثافة (HIIT)',

'services.aerobics': 'حصص الإيروبكس',
'services.aerobicsDesc': 'تمارين جماعية لزيادة اللياقة والتحمل',

'services.hawssa': 'رقص هاوسا',
'services.hawssaDesc': 'رقص جماعي مليء بالطاقة للكارديو والمتعة',


    // Plans
    "plans.title": "اختر خطتك",
    "plans.subtitle": "خيارات عضوية مرنة مصممة لتناسب نمط حياتك وأهدافك",
    "plans.basic": "أساسي",
    "plans.basicDesc": "مناسب لاكتشاف الجيم ",
    "plans.premium": "متميز",
    "plans.premiumDesc": "الخيار الأكثر شعبية",
    "plans.elite": "نخبة",
    "plans.eliteDesc": "تجربة اللياقة المثالي",
    "plans.month": "شهر",
    "plans.day": "يوم",
    "plans.getStarted": "ابدأ الآن",
    "plans.mostPopular": "الأكثر شعبية",
    "features.basic.access": "الجيم متاح  24 ساعه",
    "features.basic.training": "تمرين حديد وكارديو",
    "features.basic.locker": "استشارات مدربين  للحصول علي افضل تمرينه",
    "features.basic.consultation": " مكان مخصص للفيتنس ",
    "features.premium.access": "دخول الجيم 24/7",
    "features.premium.training": "تمرين حديد وكارديو",
    "features.premium.trainer": "جلسة مع مدرب شخصي",
    "features.premium.nutrition": "إرشادات غذائية",
    "features.elite.locker": "مكان مخصص للفيتنس",
    "features.elite.training": " تمرين حديد",
    "features.elite.access": " دخول الجيم 24/7",
    "features.elite.trainer": "ارشادات غذائية",
    "features.elite.guid": "جلسة مدرب شخصي",
    // Trainers
    "trainers.title": "تعرف على مدربينا الخبراء",
    "trainers.subtitle":
      "مدربين محترفين مكرسين لمساعدتك في تحقيق أهداف اللياقة",
    "trainers.viewProfile": "عرض الملف الشخصي",

    // Payment
    "payment.title": "أكمل عضويتك",
    "payment.planDetails": "تفاصيل الخطة",
    "payment.personalInfo": "المعلومات الشخصية",
    "payment.paymentMethod": "طريقة الدفع",
    "payment.firstName": "الاسم الأول",
    "payment.lastName": "اسم العائلة",
    "payment.code": "الكود  الخاص بيك في الكارنيه ",
    "payment.phone": "الهاتف",
    "payment.cardNumber": "رقم البطاقة",
    "payment.expiryDate": "تاريخ الانتهاء",
    "payment.cvv": "رمز الأمان",
    "payment.cardholderName": "اسم حامل البطاقة",
    "payment.billingAddress": "عنوان الفوترة",
    "payment.address": "العنوان",
    "payment.city": "المدينة",
    "payment.zipCode": "الرمز البريدي",
    "payment.country": "البلد",
    "payment.completePayment": "إتمام الدفع",
    "payment.securePayment": "دفع آمن",
    "payment.total": "المجموع",

    // Footer
    "footer.quickLinks": "روابط سريعة",
    "footer.programs": "البرامج",
    "footer.contactInfo": "معلومات الاتصال",
    "footer.aboutUs": "من نحن",
    "footer.classes": "الدروس",
    "footer.pricing": "الأسعار",
    "footer.strengthTraining": "تدريب القوة",
    "footer.cardioClasses": "دروس الكارديو",
    "footer.personalTraining": "التدريب الشخصي",
    "footer.copyright": "© 2024 ADD Gym. جميع الحقوق محفوظة. بُني بشغف للياقة.",

    // Common
    "common.loading": "جاري التحميل...",
    "common.back": "رجوع",
    "common.next": "التالي",
    "common.previous": "السابق",
    "common.close": "إغلاق",
    "common.save": "حفظ",
    "common.cancel": "إلغاء",
    "common.submit": "إرسال",
    "common.search": "بحث",
    "common.filter": "تصفية",
    "common.all": "الكل",
    "common.years": "سنوات",
    "common.experience": "خبرة",

    // Transformations
    "transformations.title": "تحولات مذهلة",
    "transformations.subtitle":
      "نتائج حقيقية من أشخاص حقيقيين غيروا حياتهم في ADD Gym",
    "transformations.before": "قبل",
    "transformations.after": "بعد",
    "transformations.duration": "المدة",
    "transformations.program": "البرنامج",
    "transformations.months": "أشهر",

    // Gyms
    "gyms.title": "مواقعنا",
    "gyms.subtitle": "اعثر على أقرب موقع لADD Gym إليك",
    "gyms.facilities": "المرافق",
    "gyms.hours": "ساعات العمل",
    "gyms.contact": "الاتصال",
    "gyms.getDirections": "الحصول على الاتجاهات",
    "gyms.open247": "مفتوح 24/7",
    "gyms.weekdays": "الإثنين-الجمعة: 5:00 ص - 11:00 م",
    "gyms.weekends": "السبت-الأحد: 6:00 ص - 10:00 م",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === 'en' ? 'ltr' : 'rtl'} className={language === 'en' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};