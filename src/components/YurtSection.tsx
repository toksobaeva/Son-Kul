/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { YURT_OPTIONS } from '../data';
import { CheckCircle2, ShieldCheck, Sparkles, Tent } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface YurtSectionProps {
  onSelectYurt: (type: string) => void;
  lang: Language;
}

export default function YurtSection({ onSelectYurt, lang }: YurtSectionProps) {
  const t = TRANSLATIONS[lang];

  // Dynamically translate yurt values to guarantee perfect multilingual display
  const getLocalizedYurt = (type: string) => {
    switch (type) {
      case 'standard-hall':
        return {
          capacity: lang === 'kg' ? '2–12 коноктор' : lang === 'ru' ? '2–12 гостей' : '2–12 guests',
          name: lang === 'kg' ? 'Башкы конок залы' : lang === 'ru' ? 'Главный зал Кочевников' : 'Steppe Main Salon',
          description: lang === 'kg' 
            ? 'Башкы конок залыбыздагы колго жасалган кооз жыгач үстөлдөр, жез чырактар жана тоо сүрөттөрү менен кооздолгон.' 
            : lang === 'ru' 
            ? 'Деревянные столы ручной работы в нашем главном зале, украшенные медными светильниками и пейзажами кыргызских озер.' 
            : 'Handcrafted wood tables in our main dining area, decorated with copper lanterns and fine portraits of Kyrgyzstan’s lakes.',
          features: lang === 'kg'
            ? ['Баардык менюга уруксат', 'Акысыз орун ээлөө', 'Салттуу кыргыз обондору', 'Ыңгайлуу шарт']
            : lang === 'ru'
            ? ['Доступ ко всему меню', 'Без комиссии за бронь', 'Традиционная фоновая музыка', 'Прекрасно для уютного ужина']
            : ['Full a la carte menu access', 'No reservation fee', 'Traditional Kyrgyz background music', 'Perfect for casual dining'],
          btnLabel: t.bookStandard
        };
      case 'yurt-booth':
        return {
          capacity: lang === 'kg' ? '2–4 коноктор' : lang === 'ru' ? '2–4 гостей' : '2–4 guests',
          name: lang === 'kg' ? 'Боз Үй Үстөлү (Кабинка)' : lang === 'ru' ? 'Уютная Юрта-Кабинка' : 'Nomadic Yurt Booth',
          description: lang === 'kg' 
            ? 'Чыныгы боз үйдүн уук-керегелери сыяктуу жасалып, дубалында кооз кийиз шырдактар илинген жайлуу чакан кабина.' 
            : lang === 'ru' 
            ? 'Дизайн воссоздает купол традиционной юрты, предлагая уютную приватность с красивыми шерстяными коврами (Шырдаками) на стенах.' 
            : 'Designed to resemble the felt ribs of a traditional yurt, offering cozy privacy with beautiful wool felt wall-hangings (Shyrdaks).',
          features: lang === 'kg'
            ? ['Жартылай жабык көшөгө бөлмөсү', 'Чыныгы жүндөн жасалган шырдактар', 'Самоор чайы ичине кирет', 'Жылуу жана жарык маанай']
            : lang === 'ru'
            ? ['Полуприватные кабинки с занавесом', 'Аутентичный войлочный декор стен', 'Самоварный чайный сервис включен', 'Теплый медный свет']
            : ['Semi-private curtain separation', 'Authentic wool felt wall ornaments', 'Samovar tea service included', 'Warm ambient copper lighting'],
          btnLabel: t.bookBooth
        };
      case 'royal-khan-yurt':
      default:
        return {
          capacity: lang === 'kg' ? '4–8 коноктор' : lang === 'ru' ? '4–8 гостей' : '4–8 guests',
          name: lang === 'kg' ? '«Хан Ордо» VIP Боз Үйү' : lang === 'ru' ? 'Королевская Ханская Юрта (VIP)' : 'The Royal Khan Yurt',
          description: lang === 'kg' 
            ? 'Толугу менен таза кой жүнүнөн жасалган, жер үстөлгө отуруп шырдактын үстүндө тамак иче турган Хандык стилдеги улуу VIP боз үйүбүз.' 
            : lang === 'ru' 
            ? 'Полностью аутентичная войлочная юрта VIP-класса. Традиционный низкий стол, мягкие шырдаки на полу, шелковые подушки и украшения ручной работы.' 
            : 'Our centerpiece VIP experience inside a full-sized authentic Kyrgyz yurt. Traditional low table floor seating over plush pressed Shyrdak rugs, silk pillows, and historic Komuz instrument decor.',
          features: lang === 'kg'
            ? ['Толук обочолонгон чыныгы жылуу кийиз боз үй', 'Төркү кооз куш жастыктар жана жер үстөл', 'Кош келиңиз ысык Борсок жана Каймак себети', 'Дубалда илинген кооз үч кылдуу Комуз улуттук аспабы']
            : lang === 'ru'
            ? ['Полностью приватная утепленная войлочная юрта', 'Низкий стол с мягкими шелковыми подушками', 'Приветственная корзина горячих боорсоков с каймаком', 'Традиционный трехструнный комуз для антуража']
            : ['Fully private authentic insulated yurt pavilion', 'Low table floor seating with luxury silk pillows', 'Complimentary Boorsok & Kaymak welcome basket', 'Demonstrative Komuz three-string lute on the wall'],
          btnLabel: t.bookRoyal
        };
    }
  };

  return (
    <section id="yurt-section" className="py-12 bg-clay-50/50 -mx-6 sm:-mx-12 md:-mx-20 px-6 sm:px-12 md:px-20 rounded-3xl border border-clay-100">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay-100 text-clay-700 text-xs font-semibold uppercase tracking-wider mb-3">
          <Tent size={12} />
          <span>{t.yurtTitle}</span>
        </div>
        <h2 id="yurt-title" className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight mb-4">
          {t.yurtSubtitle} (<span className="text-clay-500 font-semibold italic">{t.yurtTitleBold}</span>)
        </h2>
        <div className="w-24 h-1 bg-gold-500 mx-auto mb-4 rounded-full" />
        <p className="text-gray-600 text-sm sm:text-base">
          {lang === 'kg' 
            ? 'Миңдеген жылдык бай тарыхы бар көчмөн элинин жашоосуна аралашып, боз үй ичинде тамак ичиңиз. Биздин боз үйлөр таза жүндөн жасалган жылуулукту жана бейпилдикти тартуулайт.'
            : lang === 'ru'
            ? 'Почувствуйте ужин так, как его чувствовали кыргызские кочевники на протяжении тысячелетий. Наши юрты обеспечивают тепло, уют и гармонию.'
            : 'Experience meals the way Kyrgyz nomads have for millennia. Our felt yurts represent the crown of pastoral engineering, offering unmatched comfort, warmth, and absolute spiritual tranquility.'}
        </p>
      </div>

      {/* Yurt Options Grid */}
      <div id="yurt-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {YURT_OPTIONS.map((yurt) => {
          const isRoyal = yurt.type === 'royal-khan-yurt';
          const localYurt = getLocalizedYurt(yurt.type);
          
          return (
            <div
              key={yurt.type}
              id={`yurt-card-${yurt.type}`}
              className={`flex flex-col rounded-3xl overflow-hidden transition-all duration-300 relative group ${
                isRoyal 
                  ? 'bg-charcoal-900 text-white ring-2 ring-gold-500 shadow-xl lg:scale-105 z-10' 
                  : 'bg-white text-gray-800 border border-gray-100 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Yurt Image Header */}
              {yurt.image && (
                <div className="h-48 sm:h-52 overflow-hidden relative border-b border-charcoal-800">
                  <img
                    src={yurt.image}
                    alt={localYurt.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent" />
                </div>
              )}

              {/* Top Banner Accent */}
              {isRoyal && (
                <div className="absolute top-4 right-4 bg-gold-500 text-charcoal-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles size={10} />
                  <span>{lang === 'kg' ? 'Хан Сыйлыгы' : lang === 'ru' ? 'Ханский Прием' : 'Royal Feast'}</span>
                </div>
              )}

              {/* Header Details */}
              <div className="p-6 sm:p-8 flex-grow">
                <div className="mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isRoyal ? 'text-gold-400' : 'text-clay-500'
                  }`}>
                    {localYurt.capacity}
                  </span>
                  <h3 className={`font-serif text-xl sm:text-2xl font-bold mt-1 ${
                    isRoyal ? 'text-gold-100' : 'text-charcoal-900'
                  }`}>
                    {localYurt.name}
                  </h3>
                </div>

                <p className={`text-sm mb-6 font-light leading-relaxed ${
                  isRoyal ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {localYurt.description}
                </p>

                {/* Divider */}
                <div className={`h-[1px] w-full my-6 ${isRoyal ? 'bg-charcoal-800' : 'bg-gray-100'}`} />

                {/* Feature List */}
                <div className="mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-wider mb-4 text-gray-400">
                    {t.includedTitle}
                  </h4>
                  <ul className="space-y-3">
                    {localYurt.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 size={16} className={`flex-shrink-0 mt-0.5 ${
                          isRoyal ? 'text-gold-500' : 'text-clay-500'
                        }`} />
                        <span className={isRoyal ? 'text-gray-200' : 'text-gray-700'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Actions Area */}
              <div className={`p-6 border-t ${
                isRoyal ? 'bg-charcoal-950/50 border-charcoal-800' : 'bg-gray-50 border-gray-100'
              }`}>
                {/* Deposit Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <ShieldCheck size={14} className={isRoyal ? 'text-gold-500/80' : 'text-clay-500/80'} />
                    <span>{t.depositLabel}</span>
                  </span>
                  <span className={`text-sm font-mono font-bold ${isRoyal ? 'text-gold-100' : 'text-charcoal-900'}`}>
                    {yurt.depositRequired ? `$${yurt.priceAmount}` : t.free}
                  </span>
                </div>

                <button
                  id={`btn-select-yurt-${yurt.type}`}
                  onClick={() => onSelectYurt(yurt.type)}
                  className={`w-full py-3 rounded-xl font-medium text-sm tracking-wide transition-all active:scale-98 ${
                    isRoyal
                      ? 'bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold shadow-lg hover:shadow-gold-500/10'
                      : 'bg-white hover:bg-clay-500 text-clay-500 hover:text-white border border-clay-200 hover:border-clay-500 font-semibold shadow-sm'
                  }`}
                >
                  {localYurt.btnLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
