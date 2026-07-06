/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import YurtSection from './components/YurtSection';
import ReservationSection from './components/ReservationSection';
import AiGuideSection from './components/AiGuideSection';
import LocationVideoTour from './components/LocationVideoTour';
import GoogleMapSection from './components/GoogleMapSection';
import FoodExpenseCalculator from './components/FoodExpenseCalculator';
import { YurtType, Reservation } from './types';
import { Compass, Tent, Sparkles, Calendar, BookOpen, Clock, Phone, MapPin, X, Trash2, Heart, Calculator, ArrowRight } from 'lucide-react';
import { Language, TRANSLATIONS } from './translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'yurts' | 'reservations' | 'guide' | 'calculator'>('home');
  const [selectedYurt, setSelectedYurt] = useState<YurtType>('standard-table');
  const [prefilledGuests, setPrefilledGuests] = useState<number>(4);
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [myReservations, setMyReservations] = useState<Reservation[]>([]);
  const [showBookingsModal, setShowBookingsModal] = useState(false);

  const t = TRANSLATIONS[lang];

  // Load reservations from localStorage on mount
  useEffect(() => {
    const loaded = JSON.parse(localStorage.getItem('son_kul_reservations') || '[]');
    setMyReservations(loaded);
  }, []);

  const handleReservationSuccess = (newRes: Reservation) => {
    // Reload reservations list
    const loaded = JSON.parse(localStorage.getItem('son_kul_reservations') || '[]');
    setMyReservations(loaded);
  };

  const cancelReservation = (id: string) => {
    const confirmationMsg = lang === 'kg' 
      ? 'Боз үй ээлөөсүнөн баш тартууну каалайсызбы? Аянага кабарлайбыз.'
      : lang === 'ru'
      ? 'Вы уверены, что хотите отменить бронирование юрты? Мы уведомим Аяну.'
      : "Are you sure you want to release this yurt reservation? We will notify Ayana.";
    if (window.confirm(confirmationMsg)) {
      const updated = myReservations.filter(res => res.id !== id);
      localStorage.setItem('son_kul_reservations', JSON.stringify(updated));
      setMyReservations(updated);
    }
  };

  // Navigates to a tab and optionally scrolls to view if already on it
  const navigateTo = (tab: 'home' | 'menu' | 'yurts' | 'reservations' | 'guide' | 'calculator') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCalculatorNavigation = (tab: string, initialPrompt?: string, yurtType?: string, guestCount?: number) => {
    if (tab === 'guide' && initialPrompt) {
      setAiPrompt(initialPrompt);
      setActiveTab('guide');
    } else if (tab === 'reservations') {
      if (yurtType) {
        setSelectedYurt(yurtType as YurtType);
      }
      if (guestCount) {
        setPrefilledGuests(guestCount);
      }
      setActiveTab('reservations');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectYurtFromShowcase = (type: string) => {
    setSelectedYurt(type as YurtType);
    navigateTo('reservations');
  };

  const handleSelectDishForChat = (dishName: string) => {
    const promptText = lang === 'kg'
      ? `Ушул ${dishName} тамагынын тарыхы, курамы жана жасалуу ыкмасы жөнүндө айтып бере аласызбы?`
      : lang === 'ru'
      ? `Можете рассказать историческую справку, ингредиенты и способ приготовления блюда ${dishName}?`
      : `Can you tell me the historical story, ingredients, and traditional preparation behind ${dishName}?`;
    setAiPrompt(promptText);
    navigateTo('guide');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-charcoal-900 flex flex-col font-sans selection:bg-gold-500/20 antialiased">
      {/* HEADER & NAVIGATION */}
      <nav id="main-navigation" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4 transition-all">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <button 
            id="nav-logo-btn"
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-3 group text-left cursor-pointer flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-clay-500 text-white flex items-center justify-center shadow-md shadow-clay-500/10 group-hover:bg-clay-600 transition-colors">
              <Tent size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <span className="font-serif text-lg font-black tracking-tight block text-charcoal-900 group-hover:text-clay-500 transition-colors">
                Son-Kul <span className="text-clay-500 font-semibold italic">{lang === 'kg' ? 'Ашканасы' : lang === 'ru' ? 'Кухня' : 'Cuisine'}</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block -mt-1">
                {lang === 'kg' ? 'Шарлотт, ТК' : lang === 'ru' ? 'Шарлотт, СК' : 'Charlotte, NC'}
              </span>
            </div>
          </button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <button
              id="nav-link-home"
              onClick={() => navigateTo('home')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'home' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              {t.home}
            </button>
            <button
              id="nav-link-menu"
              onClick={() => navigateTo('menu')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'menu' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              {t.menu}
            </button>
            <button
              id="nav-link-yurts"
              onClick={() => navigateTo('yurts')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'yurts' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              {lang === 'kg' ? 'Боз үйлөр' : lang === 'ru' ? 'Юрты' : 'Yurt Pavilions'}
            </button>
            <button
              id="nav-link-res"
              onClick={() => navigateTo('reservations')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'reservations' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              {lang === 'kg' ? 'Ээлөө' : lang === 'ru' ? 'Бронирование' : 'Reservations'}
            </button>
            <button
              id="nav-link-calc"
              onClick={() => navigateTo('calculator')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'calculator' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              <Calculator size={14} />
              <span>{lang === 'kg' ? 'Эсептегич' : lang === 'ru' ? 'Калькулятор' : 'Feast Calculator'}</span>
            </button>
            <button
              id="nav-link-guide"
              onClick={() => navigateTo('guide')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'guide' ? 'bg-clay-50 text-clay-500' : 'text-gray-600 hover:text-clay-500 hover:bg-gray-50'
              }`}
            >
              <Sparkles size={14} className="text-gold-500" />
              <span>{lang === 'kg' ? 'Аяна AI' : lang === 'ru' ? 'Аяна AI' : 'Ask Ayana (AI)'}</span>
            </button>
          </div>

          {/* Right Action Menu: Language toggle & Bookings lookup */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Language Toggle */}
            <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl p-0.5">
              {(['en', 'kg', 'ru'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-1 text-[10px] sm:text-[11px] font-bold rounded-lg uppercase transition-all ${
                    lang === l
                      ? 'bg-clay-500 text-white shadow-sm'
                      : 'text-gray-500 hover:text-charcoal-900'
                  }`}
                >
                  {l === 'en' ? 'EN' : l === 'kg' ? 'КГ' : 'РУ'}
                </button>
              ))}
            </div>

            <button
              id="nav-my-bookings-btn"
              onClick={() => setShowBookingsModal(true)}
              className="relative px-3 sm:px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold hover:bg-gray-50 transition-all text-gray-700 flex items-center gap-2"
            >
              <span className="hidden sm:inline">{t.myBookings}</span>
              <span className="sm:hidden">{lang === 'kg' ? 'Орундарым' : lang === 'ru' ? 'Брони' : 'Bookings'}</span>
              {myReservations.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[10px] font-mono font-bold animate-pulse">
                  {myReservations.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <div id="mobile-nav" className="md:hidden fixed bottom-4 inset-x-4 z-40 bg-white/95 backdrop-blur-md shadow-2xl border border-gray-100 rounded-2xl flex justify-around py-3 px-2">
        <button
          id="mob-nav-home"
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
            activeTab === 'home' ? 'text-clay-500' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Compass size={18} />
          <span>{t.home}</span>
        </button>
        <button
          id="mob-nav-menu"
          onClick={() => navigateTo('menu')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
            activeTab === 'menu' ? 'text-clay-500' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <BookOpen size={18} />
          <span>{t.menu}</span>
        </button>
        <button
          id="mob-nav-yurts"
          onClick={() => navigateTo('yurts')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
            activeTab === 'yurts' ? 'text-clay-500' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Tent size={18} />
          <span>{lang === 'kg' ? 'Боз үй' : lang === 'ru' ? 'Юрты' : 'Yurts'}</span>
        </button>
        <button
          id="mob-nav-res"
          onClick={() => navigateTo('reservations')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
            activeTab === 'reservations' ? 'text-clay-500' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Calendar size={18} />
          <span>{lang === 'kg' ? 'Ээлөө' : lang === 'ru' ? 'Бронь' : 'Book'}</span>
        </button>
        <button
          id="mob-nav-guide"
          onClick={() => navigateTo('guide')}
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-all ${
            activeTab === 'guide' ? 'text-clay-500' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Sparkles size={18} className="text-gold-500" />
          <span>{lang === 'kg' ? 'Аяна' : lang === 'ru' ? 'Аяна' : 'Ayana'}</span>
        </button>
      </div>

      {/* MAIN CONTENT WORKSPACE */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-8 pb-24 md:pb-12 space-y-12">
        {activeTab === 'home' && (
          <div className="space-y-16 animate-in fade-in duration-300">
            {/* Hero Header */}
            <Hero onNavigate={navigateTo} lang={lang} />

            {/* Cultural Teaser */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold-50 text-gold-700 text-xs font-bold uppercase tracking-wider">
                  <Heart size={12} className="fill-gold-500 stroke-gold-500" />
                  <span>{t.spiritTitle}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900 leading-tight">
                  "Конок келсе кут келет" <br />
                  <span className="text-clay-500 italic text-lg sm:text-xl block mt-1">{t.spiritSubtitle}</span>
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {t.spiritText1}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {t.spiritText2}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => navigateTo('guide')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-clay-500 hover:text-clay-600 border-b-2 border-clay-500/20 hover:border-clay-500 pb-1 transition-all"
                  >
                    <span>{t.learnStories}</span>
                    <Sparkles size={12} />
                  </button>
                </div>
              </div>

              {/* Decorative bento layout for visual rich textures */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-clay-900 text-white rounded-2xl p-6 flex flex-col justify-between aspect-square border border-clay-950/20">
                  <Tent size={28} className="text-gold-500" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-gold-100 mb-1">{t.trueFeltsTitle}</h4>
                    <p className="text-xs text-gray-300 font-light leading-snug">{t.trueFeltsDesc}</p>
                  </div>
                </div>

                <div className="bg-gold-50 border border-gold-100/50 rounded-2xl p-6 flex flex-col justify-between aspect-square">
                  <Sparkles size={28} className="text-clay-500" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-clay-900 mb-1">{t.handRolledTitle}</h4>
                    <p className="text-xs text-gray-600 leading-snug">{t.handRolledDesc}</p>
                  </div>
                </div>

                <div className="col-span-2 bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-center gap-4">
                  <div className="text-3xl">🍲</div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-charcoal-900 mb-0.5">{t.nationalBeshTitle}</h4>
                    <p className="text-xs text-gray-500 font-light leading-snug">{t.nationalBeshDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Cinematic Video Location Tour */}
            <LocationVideoTour lang={lang} />

            {/* Interactive Google Map Location */}
            <GoogleMapSection lang={lang} />

            {/* Feast Calculator Callout Banner */}
            <div className="bg-[#1C1917] text-white rounded-3xl p-6 sm:p-8 border border-stone-850 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-2 max-w-2xl text-left">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-clay-500/20 text-clay-400 text-[10px] font-bold uppercase tracking-widest">
                  <Calculator size={11} className="stroke-[2.5]" />
                  <span>{lang === 'kg' ? 'Жаңы курал' : lang === 'ru' ? 'Новый инструмент' : 'Interactive Planner'}</span>
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-black text-white tracking-tight">
                  {lang === 'kg' ? 'Өзүңүздүн мааракеңиздин чыгымын эсептеңиз' : 
                   lang === 'ru' ? 'Рассчитайте бюджет вашего праздника' : 
                   'Plan & Estimate Your Custom Steppe Feast'}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                  {lang === 'kg' ? 'Коноктордун санын көрсөтүңүз, улуттук даамдарды жана боз үйдү тандап, тейлөө акысы менен бирге болжолдуу сумманы заматта билиңиз!' : 
                   lang === 'ru' ? 'Укажите число гостей, выберите национальные блюда, юрту и получите моментальный расчёт стоимости банкета под ключ!' : 
                   'Select your yurt pavilion, add authentic dishes and beverages, adjust guest count, and receive a detailed receipt with cost-per-person estimates instantly.'}
                </p>
              </div>
              <button
                onClick={() => navigateTo('calculator')}
                className="w-full md:w-auto px-6 py-3 bg-clay-500 hover:bg-clay-600 text-white text-xs font-black rounded-xl transition-all shadow-md active:scale-95 whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>{lang === 'kg' ? 'Эсептегичке өтүү' : lang === 'ru' ? 'Открыть Калькулятор' : 'Open Feast Calculator'}</span>
                <ArrowRight size={14} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Main Showcases */}
            <MenuSection onSelectDishForChat={handleSelectDishForChat} lang={lang} />
            <YurtSection onSelectYurt={handleSelectYurtFromShowcase} lang={lang} />
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="animate-in fade-in duration-300">
            <MenuSection onSelectDishForChat={handleSelectDishForChat} lang={lang} />
          </div>
        )}

        {activeTab === 'yurts' && (
          <div className="animate-in fade-in duration-300">
            <YurtSection onSelectYurt={handleSelectYurtFromShowcase} lang={lang} />
          </div>
        )}

        {activeTab === 'reservations' && (
          <div className="animate-in fade-in duration-300">
            <ReservationSection 
              selectedYurtType={selectedYurt} 
              prefilledGuestsCount={prefilledGuests}
              onReservationSuccess={handleReservationSuccess} 
              lang={lang}
            />
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="animate-in fade-in duration-300">
            <FoodExpenseCalculator 
              lang={lang} 
              onNavigateToTab={handleCalculatorNavigation} 
            />
          </div>
        )}

        {activeTab === 'guide' && (
          <div className="animate-in fade-in duration-300">
            <AiGuideSection initialPrompt={aiPrompt} lang={lang} />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer id="main-footer" className="mt-auto bg-charcoal-900 text-white pt-16 pb-24 md:pb-16 px-6 sm:px-12 md:px-20 border-t border-charcoal-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo Brand column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-clay-500 text-white flex items-center justify-center">
                <Tent size={18} />
              </div>
              <span className="font-serif text-lg font-bold text-gold-100">
                Son-Kul <span className="text-clay-500 font-semibold italic">{lang === 'kg' ? 'Ашканасы' : lang === 'ru' ? 'Кухня' : 'Cuisine'}</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              {lang === 'kg' 
                ? 'Ала-Тоонун бийик тоолуу аймактарынын салттуу улуттук ашканасы, Каролинанын жаңы органикалык азыктары менен айкалышкан.' 
                : lang === 'ru'
                ? 'Подаем шедевры традиционной кухни Центральноазиатского нагорья, приготовленные из свежих фермерских продуктов Каролины.'
                : 'Serving the authentic culinary heritage of the Central Asian highlands, crafted with modern organic Carolinian ingredients.'}
            </p>
            <div className="text-[10px] text-gold-500/80 font-mono">
              "Конок келсе кут келет" <br />
              <span className="text-gray-400 italic font-sans">— {lang === 'kg' ? 'Кыргыз меймандостук батасы' : lang === 'ru' ? 'Кыргызское пожелание меймандости' : 'Traditional Kyrgyz Blessing'}</span>
            </div>
          </div>

          {/* Location / Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-500">
              {lang === 'kg' ? 'Биздин Дарек' : lang === 'ru' ? 'Наш адрес' : 'The Pasture'}
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-clay-500 flex-shrink-0 mt-0.5" />
                <span>1220 East Blvd, <br />Charlotte, NC 28203</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-clay-500" />
                <span>(704) 555-YURT (9878)</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-clay-500" />
                <span>{lang === 'kg' ? 'Шейшемби – Жекшемби: 16:30 - 22:00' : lang === 'ru' ? 'Вт – Вс: 16:30 - 22:00' : 'Tue – Sun: 4:30 PM – 10:00 PM'}</span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-500">
              {lang === 'kg' ? 'Шилтемелер' : lang === 'ru' ? 'Карта сайта' : 'Journey Links'}
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-300">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-clay-500 transition-colors">
                  {t.home}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('menu')} className="hover:text-clay-500 transition-colors">
                  {t.menu}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('yurts')} className="hover:text-clay-500 transition-colors">
                  {lang === 'kg' ? 'Боз үйлөр' : lang === 'ru' ? 'Юрты-Павильоны' : 'Yurt Pavilions'}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('reservations')} className="hover:text-clay-500 transition-colors">
                  {lang === 'kg' ? 'Орун ээлөө' : lang === 'ru' ? 'Бронирование столов' : 'Secure a Space'}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('guide')} className="hover:text-clay-500 transition-colors">
                  {lang === 'kg' ? 'Аянадан суроо (AI)' : lang === 'ru' ? 'Спросить ИИ-Аяну' : 'Ask AI Host (Ayana)'}
                </button>
              </li>
            </ul>
          </div>

          {/* Dietary note / Disclaimer */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-500">
              {lang === 'kg' ? 'Улуттук сапат' : lang === 'ru' ? 'Вековое качество' : 'Heirloom Quality'}
            </h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              {lang === 'kg' 
                ? 'Беш-бармактын ысык чыгы жана кесмеси муундан муунга өтүп келген улуттук рецепттер боюнча даярдалат. Сиздин каалооңуз боюнча глютенсиз тунук шорпо, вегетариандык манты жана тамактар берилет.' 
                : lang === 'ru'
                ? 'Мы готовим наваристый бульон чик и домашнюю лапшу по старинным рецептам кочевников. Глютен-фри шорпо, вегетарианские блюда и сочные манты с тыквой всегда доступны к заказу.'
                : 'We prepare our meat broth (Chyk) and hand noodles using ancestral recipes passed down through generations. Gluten-free shorpo broth, vegetarian options, and pumpkin-based dumplings are lovingly available upon request.'}
            </p>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="max-w-6xl mx-auto pt-8 border-t border-charcoal-800 flex flex-col sm:row sm:flex-row items-center justify-between text-[10px] text-gray-500">
          <p>© 2026 Son-Kul Kyrgyz Cuisine. Charlotte, North Carolina. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">{lang === 'kg' ? 'Google AI Studio колдоосу менен жасалган.' : lang === 'ru' ? 'Разработано при поддержке Google AI Studio.' : 'Built in partnership with Google AI Studio.'}</p>
        </div>
      </footer>

      {/* MY BOOKINGS LOOKUP MODAL */}
      {showBookingsModal && (
        <div id="bookings-lookup-modal-overlay" className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div id="bookings-lookup-content" className="bg-white text-charcoal-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tent size={18} className="text-clay-500" />
                <h3 className="font-serif text-lg font-bold">{t.steppeRes}</h3>
              </div>
              <button
                id="btn-close-bookings"
                onClick={() => setShowBookingsModal(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* List Body */}
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
              {myReservations.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">⛺</div>
                  <p className="text-sm font-medium text-gray-500">{t.noRes}</p>
                  <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
                    {t.noResDesc}
                  </p>
                </div>
              ) : (
                myReservations.map((res) => (
                  <div key={res.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-150 space-y-2 relative">
                    <button
                      onClick={() => cancelReservation(res.id)}
                      className="absolute top-4 right-4 text-xs font-semibold text-red-500 hover:text-red-600 hover:underline flex items-center gap-1"
                      title="Cancel reservation"
                    >
                      <Trash2 size={12} />
                      <span>{t.releaseBtn}</span>
                    </button>

                    <div className="pr-16">
                      <span className="text-[10px] font-mono text-gray-400 bg-gray-200 px-1.5 py-0.5 rounded">
                        ID: {res.id}
                      </span>
                      <h4 className="font-bold text-sm text-charcoal-900 mt-1">
                        {res.name}
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-gray-600">
                      <div>
                        <strong>{t.dateLabel}:</strong> {res.date}
                      </div>
                      <div>
                        <strong>{t.timeLabel}:</strong> {res.time}
                      </div>
                      <div>
                        <strong>{t.guestsLabel}:</strong> {res.guestsCount} {t.travelersCount}
                      </div>
                      <div>
                        <strong>{t.spaceLabel}:</strong> {
                          res.yurtType === 'royal-khan-yurt' 
                            ? (lang === 'kg' ? '«Хан Ордо» VIP Боз Үйү' : lang === 'ru' ? 'Королевская Ханская Юрта (VIP)' : 'The Royal Khan Yurt')
                            : res.yurtType === 'yurt-booth' 
                            ? (lang === 'kg' ? 'Боз Үй Кабинкасы' : lang === 'ru' ? 'Юрта-Кабинка' : 'Nomadic Yurt Booth')
                            : (lang === 'kg' ? 'Башкы конок залы' : lang === 'ru' ? 'Главный зал Кочевников' : 'Steppe Main Salon')
                        }
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowBookingsModal(false)}
                className="px-5 py-2 bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-bold rounded-xl transition-all"
              >
                {t.doneBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
