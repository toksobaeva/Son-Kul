/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Clock, Phone, Sparkles, Compass } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface HeroProps {
  onNavigate: (section: string) => void;
  lang: Language;
}

export default function Hero({ onNavigate, lang }: HeroProps) {
  const t = TRANSLATIONS[lang];

  return (
    <header className="relative overflow-hidden bg-charcoal-900 text-white py-16 px-6 sm:px-12 md:px-20 lg:py-24 rounded-3xl shadow-xl border border-charcoal-800">
      {/* Background Decorative Pattern ( Kyrgyz Nomadic Felt Motif Silhouette ) */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-1/4 bottom-0 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Grid Pattern or Nomadic motif accent */}
      <div className="absolute inset-0 opacity-5 mix-blend-overlay pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Golden Badge */}
        <div id="hero-badge" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 text-gold-500 text-sm font-medium tracking-wide mb-6 border border-gold-500/30">
          <Sparkles size={14} />
          <span>{t.heroBadge}</span>
        </div>

        {/* Title */}
        <h1 id="hero-title" className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gold-100 mb-6 leading-tight">
          {lang === 'en' ? (
            <>Son-Kul <span className="text-clay-500 italic font-semibold">Kyrgyz Cuisine</span></>
          ) : lang === 'kg' ? (
            <><span className="text-clay-500 italic font-semibold">Соң-Көл</span> Кыргыз Ашканасы</>
          ) : (
            <>Кыргызская Кухня <span className="text-clay-500 italic font-semibold">Сон-Куль</span></>
          )}
        </h1>

        {/* Subtitle */}
        <p id="hero-subtitle" className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mb-8 font-light leading-relaxed">
          {t.heroSubtitle}
        </p>

        {/* Call to Actions */}
        <div id="hero-actions" className="flex flex-col sm:flex-row gap-4 mb-12">
          <button
            id="btn-hero-menu"
            onClick={() => onNavigate('menu')}
            className="px-8 py-3.5 rounded-xl bg-clay-500 hover:bg-clay-600 text-white font-medium tracking-wide transition-all shadow-lg hover:shadow-clay-500/20 active:scale-98 flex items-center justify-center gap-2"
          >
            <Compass size={18} />
            <span>{t.exploreMenu}</span>
          </button>
          
          <button
            id="btn-hero-yurt"
            onClick={() => onNavigate('reservations')}
            className="px-8 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold tracking-wide transition-all shadow-lg hover:shadow-gold-500/20 active:scale-98 flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            <span>{t.reserveYurt}</span>
          </button>
          
          <button
            id="btn-hero-ai"
            onClick={() => onNavigate('guide')}
            className="px-8 py-3.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-gold-100 font-medium tracking-wide transition-all border border-charcoal-700 hover:border-gold-500/40 flex items-center justify-center gap-2"
          >
            <span>{t.askAyana}</span>
          </button>
        </div>

        {/* Quick Info Bar */}
        <div id="hero-info" className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-charcoal-800 text-sm text-gray-300">
          <div className="flex items-center justify-center gap-3">
            <div className="p-2 bg-charcoal-800 rounded-lg text-clay-500 border border-charcoal-700">
              <MapPin size={18} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-white">{t.ourSanctuary}</p>
              <p className="text-xs text-gray-400">1220 East Blvd, Charlotte, NC</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="p-2 bg-charcoal-800 rounded-lg text-gold-500 border border-charcoal-700">
              <Clock size={18} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-white">{t.nomadicHours}</p>
              <p className="text-xs text-gray-400">{t.hoursVal}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="p-2 bg-charcoal-800 rounded-lg text-emerald-500 border border-charcoal-700">
              <Phone size={18} />
            </div>
            <div className="text-left">
              <p className="font-semibold text-white">{t.callSteppe}</p>
              <p className="text-xs text-gray-400">(704) 555-YURT (9878)</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
