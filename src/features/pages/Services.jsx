import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wifi, ShieldCheck, RefreshCw, BookOpen, Dumbbell, Coffee, Check, Radio,
  X, ChevronLeft, ChevronRight, Image as ImageIcon, Utensils
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

const WEEKLY_MENU = {
  Monday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Idli & Wada', desc: 'Soft steamed rice cakes and crispy lentil fritters served with sambar & coconut chutney.', tags: ['Veg', 'South Indian'], cals: '320 kcal', img: '/idli_wada.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'North Indian Thali', desc: 'Paneer Butter Masala, Dal Makhani, Jeera Rice, Butter Roti, and Gulab Jamun.', tags: ['Veg', 'Thali'], cals: '680 kcal', img: '/north_indian_thali.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Samosa & Chai', desc: 'Crispy potato-filled pastries served with hot cardamom tea or filter coffee.', tags: ['Veg', 'Snack'], cals: '250 kcal', img: '/samosa_chai.png' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Veg Hakka Noodles', desc: 'Wok-tossed noodles with colorful seasonal vegetables and Paneer Manchurian.', tags: ['Veg', 'Indo-Chinese'], cals: '450 kcal', img: '/dinner_meal.png' }
  ],
  Tuesday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Masala Dosa', desc: 'Crispy rice crepes filled with spiced potato mash, served with tomato & coconut chutney.', tags: ['Veg', 'Gluten-Free'], cals: '350 kcal', img: '/masala_dosa.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Katsu Curry & Rice', desc: 'Crispy panko-breaded cottage cheese cutlet served with a rich Japanese curry sauce over steamed rice.', tags: ['Veg', 'Japanese Fusion'], cals: '580 kcal', img: '/katsu_curry.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Veg Cutlet & Tea', desc: 'Pan-fried beetroot and mixed vegetable patties, served with mint chutney and ginger tea.', tags: ['Veg', 'Snack'], cals: '210 kcal', img: '/hitea_meal.png' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Phulka & Aloo Gobi', desc: 'Freshly puffed soft rotis served with homestyle potato-cauliflower sabzi and yellow Moong Dal.', tags: ['Veg', 'Comfort Food'], cals: '420 kcal', img: '/dinner_meal.png' }
  ],
  Wednesday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Aloo Paratha', desc: 'Griddle-roasted flatbreads stuffed with spiced mashed potato, served with fresh curd and pickles.', tags: ['Veg', 'North Indian'], cals: '420 kcal', img: '/aloo_paratha.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Hyderabadi Veg Biryani', desc: 'Fragrant basmati rice cooked with exotic vegetables and spices, served with Mirchi ka Salan and Raita.', tags: ['Veg', 'Spicy'], cals: '650 kcal', img: '/veg_biryani.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Dhokla & Filter Coffee', desc: 'Steamed, fluffy chickpea flour cakes tempered with mustard seeds and curry leaves.', tags: ['Veg', 'Light'], cals: '180 kcal', img: '/tea_lounge_2.jpg' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Shahi Paneer & Naan', desc: 'Rich cottage cheese cubes cooked in a creamy tomato-cashew gravy, served with garlic naan.', tags: ['Veg', 'Festive'], cals: '620 kcal', img: '/dinner_meal.png' }
  ],
  Thursday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Poha & Jalebi', desc: 'Flattened rice flakes tempered with mustard seeds, turmeric, and peanuts, served with crispy sweet jalebis.', tags: ['Veg', 'Indori Special'], cals: '380 kcal', img: '/poha_jalebi.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Rajma Chawal', desc: 'Slow-cooked red kidney beans in a thick tomato-onion gravy, served over steaming hot basmati rice.', tags: ['Veg', 'Comfort Food'], cals: '520 kcal', img: '/lunch_meal.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Medu Wada & Tea', desc: 'Crispy, savory lentil donuts served with coconut chutney and hot milk tea.', tags: ['Veg', 'South Indian'], cals: '240 kcal', img: '/idli_wada.png' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Noodle Soup & Dumplings', desc: 'Comforting hot ramen broth with wheat noodles, pak choi, tofu, and steamed vegetable gyozas.', tags: ['Veg', 'Japanese Comfort'], cals: '410 kcal', img: '/tea_lounge_1.jpg' }
  ],
  Friday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Uttapam Trio', desc: 'Thick rice pancakes topped with onion, tomato, and capsicum, served with gun powder and ghee.', tags: ['Veg', 'South Indian'], cals: '340 kcal', img: '/masala_dosa.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Chole Bhature', desc: 'Spiced chickpea curry served with puffed deep-fried leavened bread, sliced onions, and green chilies.', tags: ['Veg', 'Rich'], cals: '720 kcal', img: '/north_indian_thali.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Matcha Cake & Cookies', desc: 'Delicate green tea castella cake served with butter shortbread cookies and warm matcha tea.', tags: ['Veg', 'Sweet'], cals: '290 kcal', img: '/tea_lounge_4.jpg' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Kadai Paneer & Roti', desc: 'Stir-fried cottage cheese and bell peppers in a freshly ground spice mix, served with hot tandoori roti.', tags: ['Veg', 'North Indian'], cals: '480 kcal', img: '/dinner_meal.png' }
  ],
  Saturday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Poori Bhaji', desc: 'Golden fried whole wheat bread served with spiced potato gravy and sweet halwa.', tags: ['Veg', 'Weekend Special'], cals: '460 kcal', img: '/aloo_paratha.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Paneer Pulao & Dal Tadka', desc: 'Fragrant basmati rice tossed with paneer cubes and mild spices, paired with smoky yellow dal.', tags: ['Veg', 'Healthy'], cals: '540 kcal', img: '/lunch_meal.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Paneer Pakora & Chai', desc: 'Batter-fried cottage cheese fritters served with tasty tamarind chutney and hot adrak chai.', tags: ['Veg', 'Crispy'], cals: '310 kcal', img: '/samosa_chai.png' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Pasta Primavera', desc: 'Penne pasta tossed in a creamy alfredo sauce with broccoli, bell peppers, and mushrooms, served with garlic bread.', tags: ['Veg', 'Italian'], cals: '590 kcal', img: '/dinner_meal.png' }
  ],
  Sunday: [
    { type: 'Breakfast', time: '08:00 AM - 09:30 AM', name: 'Veg Sandwich & Juice', desc: 'Grilled club sandwich filled with cucumber, tomatoes, cheese, and mint pesto, served with fresh orange juice.', tags: ['Veg', 'Fresh'], cals: '310 kcal', img: '/veg_sandwich.png' },
    { type: 'Lunch', time: '01:00 PM - 02:30 PM', name: 'Paneer Makhani Biryani', desc: 'Layered rice and tender cottage cheese in a butter gravy, slow-cooked in dum style, served with raita.', tags: ['Veg', 'Weekend Feast'], cals: '690 kcal', img: '/veg_biryani.png' },
    { type: 'Hi-Tea', time: '05:00 PM - 06:00 PM', name: 'Pav Bhaji', desc: 'Thick vegetable curry mash prepared in butter and served with soft toasted dinner rolls.', tags: ['Veg', 'Mumbai Special'], cals: '420 kcal', img: '/hitea_meal.png' },
    { type: 'Dinner', time: '08:30 PM - 10:00 PM', name: 'Khichdi & Kadhi', desc: 'Light, comforting yellow lentil and rice mash served with spiced yogurt kadhi, roasted papad, and ghee.', tags: ['Veg', 'Light Dinner'], cals: '330 kcal', img: '/dinner_meal.png' }
  ]
};

export default function Services() {
  const [galleryType, setGalleryType] = useState(null); // 'tea' | 'fitness' | 'study' | null
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedMenuDay, setSelectedMenuDay] = useState('Monday');

  useEffect(() => {
    if (galleryType || isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [galleryType, isMenuOpen]);

  const TEA_IMAGES = [
    { src: '/tea_lounge_3.jpg', caption: 'Earthy ceramic pots and cups in the cozy lounge dining alcove.' },
    { src: '/tea_lounge_2.jpg', caption: 'Glass teapots with fresh herbs and infusion on bamboo trays.' },
    { src: '/tea_lounge_1.jpg', caption: 'Polished clay teapot and tea cup on warm cedar table.' },
    { src: '/tea_lounge_4.jpg', caption: 'Relaxing study snack: freshly baked cookies and iced tea terminal.' }
  ];

  const FITNESS_IMAGES = [
    { src: '/fitness_1.jpg', caption: 'Modern glass-walled shipping container Dojo gym set in lush green gardens.' },
    { src: '/fitness_2.jpg', caption: 'Premium Swedish Eleiko competition barbell weight plates and lifting shoes.' }
  ];

  const STUDY_IMAGES = [
    { src: '/study_1.jpg', caption: 'Warm timber study desks under minimalist disk lighting arrays with bookshelves.' },
    { src: '/study_2.jpg', caption: 'Window-side reading counter with comfortable seating pads and green planters.' },
    { src: '/study_3.jpg', caption: 'Grand circular bookshelf columns and spiral staircases draped in ivy vines.' },
    { src: '/study_4.jpg', caption: 'Spacious study hall featuring beanbags and modern wood paneled bookshelves.' }
  ];

  const activeImages = galleryType === 'tea' ? TEA_IMAGES : galleryType === 'fitness' ? FITNESS_IMAGES : STUDY_IMAGES;
  const activeTitle = galleryType === 'tea' ? 'Tea Lounge & Culinary Gallery' : galleryType === 'fitness' ? 'Fitness & Zen Dojo Gallery' : 'Silent Study Lounges Gallery';
  const activeIcon = galleryType === 'tea' ? Coffee : galleryType === 'fitness' ? Dumbbell : BookOpen;
  const activeLabel = galleryType === 'tea' ? 'TEA & CULINARY' : galleryType === 'fitness' ? 'FITNESS & ZEN' : 'SILENT STUDY';

  const coreServices = [
     {
      title: 'Tea & Culinary Station',
      desc: 'Healthy, locally prepared diet options coordinated by our on-site culinary crew. Smart coffee machinery is accessible around the clock.',
      Icon: Coffee,
      color: 'text-theme-mustard',
      specs: ['Organic Tea Pantry', 'Diet Plan Catering', '24/7 Coffee Machine'],
      stamp: 'OPEN'
    },
    {
      title: 'Mess Dining Service',
      desc: 'Authentic, freshly prepared meals served four times daily. A healthy balanced diet curated by certified nutritionists to feel just like home.',
      Icon: Utensils,
      color: 'text-theme-terracotta',
      specs: ['4-Meal Daily Loop', 'Dietary Customization', 'Hygiene-Certified Kitchen'],
      stamp: 'DINING'
    },
     {
      title: 'Silent Study Lounges',
      desc: 'Quiet rooms configured for deep research work. Equipped with ergonomic seating, paper partition dividers, and secondary power.',
      Icon: BookOpen,
      color: 'text-theme-terracotta',
      specs: ['Ergonomic Seating', 'Shoji Dividers', '24/7 Silent Policy'],
      stamp: 'QUIET'
    },
    {
      title: 'Fitness & Zen Dojo',
      desc: 'Quiet training room featuring tatami workout mats, free weights, and cardio decks. Monitored ventilation ensures optimal air quality.',
      Icon: Dumbbell,
      color: 'text-theme-sage',
      specs: ['Tatami Workout Deck', 'Air Quality Loop', 'Dumbbell Selection'],
      stamp: 'ACTIVE'
    },
    {
      title: 'Matcha Fiber Internet',
      desc: 'Isolated high-speed lines with built-in backup circuits. Complete coverage throughout private suites, tea gardens, and study cells.',
      Icon: Wifi,
      color: 'text-theme-terracotta',
      specs: ['10 Gbps Node Backbone', 'Isolated Client LAN', 'Automatic Grid Failover'],
      stamp: 'ONLINE'
    },
    {
      title: 'NFC Lock Security',
      desc: 'No heavy iron keys. Access suites, private desks, laundry cabinets, and mail storage vaults via secure contactless keycards.',
      Icon: ShieldCheck,
      color: 'text-theme-sage',
      specs: ['Cryptographic Keys', 'Biometric Backups', 'Audit Log Access'],
      stamp: 'SECURED'
    },
    {
      title: 'Automated Wash House',
      desc: 'High-capacity washer and dryer units connected directly to the resident dashboard. Check machine availability status remotely.',
      Icon: RefreshCw,
      color: 'text-theme-mustard',
      specs: ['IoT Queue Status', 'NFC Payment Sync', 'Express Steam Cycle'],
      stamp: 'ACTIVE'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 scrapbook-grid opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        
        {/* Page Header */}
        <div className="text-left space-y-4 max-w-3xl mb-16 border-b-2 border-theme-ink pb-6">
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2">
            <span className="hanko-stamp text-[10px] py-0.5 px-2">CHAPTER 02</span>
            <span className="font-serif text-xs font-bold text-theme-mustard uppercase tracking-widest">
              — Utilities Register
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl font-serif font-black text-theme-text-light leading-none"
          >
            Smart <span className="text-theme-terracotta underline decoration-wavy decoration-2 underline-offset-4">Residency Services</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="text-sm sm:text-base text-theme-mustard font-medium leading-relaxed pt-2"
          >
            We remove the complexity of renting by providing fully integrated utilities, high-speed networks, and safety systems.
          </motion.p>
        </div>

        {/* Diagnostic ledger (Inspiration: NRG Data center but styled like a guidebook register) */}
        <motion.section 
          variants={itemVariants} 
          className="paper-sheet rounded-lg p-6 sm:p-8 mb-16 text-left relative overflow-hidden"
        >
          <div className="absolute inset-0 halftone-bg pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-4 border-b border-theme-ink/30 relative">
            <div className="space-y-1">
              <h2 className="text-lg font-serif font-black text-theme-ink flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-theme-sage mr-2 animate-pulse" />
                Live Service Status Ledger
              </h2>
              <p className="text-xs text-theme-ink-light font-sans font-medium">Real-time status updates of active utility zones across HOMELIKE.</p>
            </div>
            <div className="flex space-x-4 text-[10px] font-serif font-bold text-theme-ink-light">
              <span className="flex items-center text-theme-sage">
                ● 6 NODES ONLINE
              </span>
              <span>|</span>
              <span className="text-theme-terracotta">0 BLOCKED CIRCUITS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 font-serif text-xs font-bold text-theme-ink-light relative">
            {[
              { label: 'POWER GRID', val: 'UPS Balanced', detail: 'Uptime: 99.99%', color: 'text-theme-sage' },
              { label: 'HEATING LOOP', val: 'Thermostats Active', detail: 'Temp: 21°C', color: 'text-theme-sage' },
              { label: 'SUITE NETWORK', val: '1.2ms Latency', detail: 'Throughput: Max', color: 'text-theme-sage' },
              { label: 'ACCESS CONTROL', val: 'Hanko NFC Active', detail: 'Secured: AES-256', color: 'text-theme-sage' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-theme-paper-light border border-theme-ink rounded space-y-1 shadow-[2px_2px_0px_var(--color-theme-ink)]">
                <span className="text-[10px] text-theme-terracotta block uppercase tracking-wider">{item.label}</span>
                <span className="text-theme-ink block">{item.val}</span>
                <span className={`${item.color} flex items-center text-[10px] pt-1`}>
                  ✓ {item.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreServices.map((service, index) => {
            const Icon = service.Icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="bg-theme-paper border border-theme-ink p-8 rounded-lg text-left flex flex-col justify-between shadow-[4px_4px_0px_var(--color-theme-ink)] hover:shadow-[6px_6px_0px_var(--color-theme-ink)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 halftone-bg pointer-events-none" />
                <div className="space-y-6 relative">
                  
                  {/* Icon & Stamp */}
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-full border border-theme-ink flex items-center justify-center bg-theme-paper-light">
                      <Icon className={`w-5 h-5 ${service.color}`} />
                    </div>
                    <span className="hanko-stamp-green text-[8px] py-0.5 px-1.5 rotate-6">
                      {service.stamp}
                    </span>
                  </div>
                  
                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-serif font-black text-theme-ink">{service.title}</h3>
                    <p className="text-xs sm:text-sm text-theme-ink-light leading-relaxed font-sans font-medium">{service.desc}</p>
                  </div>
                </div>

                {/* Specs check items */}
                <div className="pt-6 mt-6 border-t border-theme-ink/15 flex justify-between items-end relative">
                  <div className="space-y-2">
                    {service.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center text-xs text-theme-ink font-serif font-bold">
                        <Check className="w-3.5 h-3.5 mr-2 text-theme-sage stroke-[3]" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {(service.title === 'Tea & Culinary Station' || service.title === 'Fitness & Zen Dojo' || service.title === 'Silent Study Lounges') && (
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentImageIndex(0);
                        setGalleryType(
                          service.title === 'Tea & Culinary Station' 
                            ? 'tea' 
                            : service.title === 'Fitness & Zen Dojo' 
                            ? 'fitness' 
                            : 'study'
                        );
                      }}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper text-[10px] font-serif font-black uppercase tracking-wider rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] transition-all cursor-pointer select-none"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>View Gallery</span>
                    </button>
                  )}

                  {service.title === 'Mess Dining Service' && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsMenuOpen(true);
                      }}
                      className="flex items-center space-x-1.5 px-3 py-1.5 bg-theme-terracotta hover:bg-theme-terracotta-dark text-theme-paper text-[10px] font-serif font-black uppercase tracking-wider rounded border border-theme-ink shadow-[2px_2px_0px_var(--color-theme-ink)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_var(--color-theme-ink)] transition-all cursor-pointer select-none"
                    >
                      <Utensils className="w-3.5 h-3.5" />
                      <span>View Meal Menu</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </section>

      </div>

      {/* Gallery Modal rendered via portal to prevent stacking/z-index issues with background layout or footer */}
      {createPortal(
        <AnimatePresence>
          {galleryType && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setGalleryType(null)}
                className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              />

              {/* Modal Content Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-theme-paper border-ink-double rounded-lg w-full max-w-2xl p-6 sm:p-8 relative z-10 text-left shadow-2xl overflow-hidden"
              >
                {/* Halftone BG Pattern */}
                <div className="absolute inset-0 halftone-bg pointer-events-none opacity-10" />

                {/* Close Button */}
                <button
                  onClick={() => setGalleryType(null)}
                  className="absolute top-4 right-4 text-theme-ink-light hover:text-theme-terracotta border border-theme-ink/20 hover:border-theme-terracotta p-1.5 rounded transition-colors cursor-pointer z-20 bg-theme-paper/80"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="border-b-2 border-theme-ink pb-4 mb-6 relative z-10 flex justify-between items-end pr-10">
                  <div>
                    <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest">{activeLabel} GALLERY</span>
                    <h3 className="text-xl font-serif font-black text-theme-ink">{activeTitle}</h3>
                  </div>
                </div>

                {/* Image & Slider Container */}
                <div className="relative aspect-video sm:aspect-[16/9] w-full rounded border border-theme-ink overflow-hidden bg-theme-bg shadow-inner z-10">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={activeImages[currentImageIndex]?.src}
                      alt={activeImages[currentImageIndex]?.caption}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-contain bg-black/95"
                    />
                  </AnimatePresence>

                  {/* Left/Right Buttons */}
                  <button
                    type="button"
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? activeImages.length - 1 : prev - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-theme-paper/90 border border-theme-ink flex items-center justify-center text-theme-ink hover:bg-theme-terracotta hover:text-theme-paper hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentImageIndex((prev) => (prev === activeImages.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-theme-paper/90 border border-theme-ink flex items-center justify-center text-theme-ink hover:bg-theme-terracotta hover:text-theme-paper hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Counter Badge */}
                  <span className="absolute top-3 left-3 bg-black/60 text-white font-mono text-[10px] px-2 py-0.5 rounded border border-white/20">
                    {currentImageIndex + 1} / {activeImages.length}
                  </span>
                </div>

                {/* Caption Section */}
                <div className="mt-4 p-4 bg-theme-paper-light border border-theme-ink rounded relative z-10 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-theme-terracotta/10 border border-theme-terracotta/20 flex items-center justify-center text-theme-terracotta shrink-0 mt-0.5">
                    {React.createElement(activeIcon, { className: "w-4 h-4" })}
                  </div>
                  <div>
                    <span className="text-[9px] font-serif font-black text-theme-terracotta uppercase tracking-wider block">CAPTION REGISTRY</span>
                    <p className="text-xs text-theme-ink font-sans font-medium leading-relaxed mt-0.5">
                      {activeImages[currentImageIndex]?.caption}
                    </p>
                  </div>
                </div>

                {/* Image Previews bar */}
                <div className="mt-4 flex items-center space-x-2 relative z-10 overflow-x-auto py-1">
                  {activeImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-16 h-10 rounded border overflow-hidden shrink-0 transition-all ${
                        idx === currentImageIndex ? 'border-2 border-theme-terracotta scale-105 shadow-md' : 'border-theme-ink/30 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Menu Modal */}
      {createPortal(
        <AnimatePresence>
          {isMenuOpen && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
              />

              {/* Modal Content Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-theme-paper border-ink-double rounded-lg w-full max-w-4xl p-6 sm:p-8 relative z-10 text-left shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              >
                {/* Halftone BG Pattern */}
                <div className="absolute inset-0 halftone-bg pointer-events-none opacity-10" />

                {/* Close Button */}
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute top-4 right-4 text-theme-ink-light hover:text-theme-terracotta border border-theme-ink/20 hover:border-theme-terracotta p-1.5 rounded transition-colors cursor-pointer z-20 bg-theme-paper/80"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="border-b-2 border-theme-ink pb-4 mb-6 relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end pr-10 gap-2">
                  <div>
                    <span className="text-[9px] font-serif font-bold text-theme-terracotta uppercase tracking-widest flex items-center">
                      <Utensils className="w-3.5 h-3.5 mr-1 text-theme-terracotta" />
                      HOMELIKE KITCHEN REGISTRY
                    </span>
                    <h3 className="text-2xl font-serif font-black text-theme-ink">Four-Meals-a-Day Menu</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-theme-ink-light block">HEALTHY & BALANCED COHORT DIET</span>
                    <span className="text-xs text-theme-sage font-bold font-serif">✓ 100% Organic & Locally Sourced</span>
                  </div>
                </div>

                {/* Day Selector Tabs */}
                <div className="relative z-10 flex border-b border-theme-ink/20 overflow-x-auto pb-3 pt-2 scrollbar-none gap-2 mb-6 min-h-[50px] items-end">
                  {Object.keys(WEEKLY_MENU).map((day) => {
                    const isActive = day === selectedMenuDay;
                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedMenuDay(day)}
                        className={`h-9 flex items-center justify-center px-4 text-xs font-serif font-black uppercase tracking-wider rounded-t border transition-all cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-theme-terracotta text-theme-paper border-theme-ink border-b-theme-terracotta shadow-[2px_-2px_0px_var(--color-theme-ink)]'
                            : 'bg-theme-paper-light text-theme-ink-light border-theme-ink/30 border-b-transparent hover:text-theme-ink hover:bg-theme-paper'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Meals Grid */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-1 flex-grow">
                  {WEEKLY_MENU[selectedMenuDay].map((meal, index) => {
                    // Decide color badge based on meal type
                    const badgeStyles = 
                      meal.type === 'Breakfast' 
                        ? { bg: 'bg-theme-mustard/15 border-theme-mustard/35 text-theme-mustard', color: 'text-theme-mustard' }
                        : meal.type === 'Lunch'
                        ? { bg: 'bg-theme-terracotta/10 border-theme-terracotta/30 text-theme-terracotta', color: 'text-theme-terracotta' }
                        : meal.type === 'Hi-Tea'
                        ? { bg: 'bg-theme-sage/15 border-theme-sage/35 text-theme-sage', color: 'text-theme-sage' }
                        : { bg: 'bg-theme-violet/10 border-theme-violet/30 text-theme-violet', color: 'text-theme-violet' };

                    return (
                      <motion.div
                        key={meal.type}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-theme-paper-light border border-theme-ink rounded-lg p-5 flex flex-col justify-between shadow-[3px_3px_0px_var(--color-theme-ink)] hover:shadow-[4px_4px_0px_var(--color-theme-ink)] transition-all duration-200"
                      >
                        <div className="space-y-3">
                          {/* Meal Type Header & Timings */}
                          <div className="flex justify-between items-center border-b border-theme-ink/10 pb-2">
                            <span className={`px-2 py-0.5 text-[9px] font-serif font-black uppercase tracking-wider rounded border ${badgeStyles.bg}`}>
                              {meal.type}
                            </span>
                            <span className="text-[10px] font-mono text-theme-ink-light">
                              {meal.time}
                            </span>
                          </div>

                          {/* Flex container for side-by-side smaller image and details */}
                          <div className="flex gap-4 items-start pt-1">
                            {/* Meal Image */}
                            <div className="w-20 sm:w-24 aspect-square shrink-0 rounded overflow-hidden border border-theme-ink relative shadow-[1.5px_1.5px_0px_var(--color-theme-ink)]">
                              <img 
                                src={meal.img}
                                alt={meal.name}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 halftone-bg pointer-events-none opacity-20" />
                            </div>

                            {/* Meal Title & Description */}
                            <div className="space-y-1 flex-grow">
                              <h4 className="text-sm sm:text-base font-serif font-black text-theme-ink leading-tight">{meal.name}</h4>
                              <p className="text-[11px] sm:text-xs text-theme-ink-light leading-relaxed font-sans font-medium">
                                {meal.desc}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Badges and Calories */}
                        <div className="mt-4 pt-3 border-t border-theme-ink/10 flex justify-between items-center">
                          <div className="flex flex-wrap gap-1.5">
                            {meal.tags.map((tag) => (
                              <span key={tag} className="text-[9px] font-serif font-bold text-theme-ink-light border border-theme-ink/20 px-1.5 py-0.5 rounded bg-theme-paper">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="text-[10px] font-mono font-bold text-theme-sage">
                            {meal.cals}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Footer disclaimer inside modal */}
                <div className="border-t border-theme-ink/20 pt-4 mt-6 relative z-10 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] text-theme-ink-light font-serif">
                  <span>* Subject to change based on seasonal availability of local organic produce.</span>
                  <span className="font-bold">HANKO STAMP DEPT OF QUALITY CONTROL</span>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.div>
  );
}
