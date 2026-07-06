/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Map as MapIcon, Compass, Sparkles, Key, Tent } from 'lucide-react';
import { Language } from '../translations';

interface GoogleMapSectionProps {
  lang: Language;
}

// Coordinates of 1220 East Blvd, Charlotte, NC 28203
const RESTAURANT_COORDS = { lat: 35.2016, lng: -80.8412 };

const LOCAL_TEXTS = {
  en: {
    title: "Find the Steppe in Charlotte",
    subtitle: "We are nestled in the heart of Dilworth. Step inside our authentic felt yurt pavilions and experience true Central Asian hospitality.",
    addressTitle: "Our Sanctuary Address",
    interactiveBadge: "Interactive Map",
    directionsButton: "Open in Google Maps",
    keyRequiredTitle: "Interactive Google Map Activation",
    keyRequiredDesc: "To view our live interactive map, satellite terrain, and driving directions, please configure your Google Maps API Key in AI Studio:",
    keyStep1: "Get a free Google Maps API Key from the Google Cloud Console",
    keyStep2: "Open the Settings menu (⚙️ gear icon in the top-right corner of AI Studio)",
    keyStep3: "Select 'Secrets', create a secret named GOOGLE_MAPS_PLATFORM_KEY, and paste your API key",
    keyStep4: "The applet will automatically rebuild and unlock the interactive map experience!",
    yurtCampMarker: "Son-Kul Restaurant & Yurt Camp",
    yurtCampMarkerDesc: "1220 East Blvd, Charlotte, NC • Open 4:30 PM - 10:00 PM",
    viewSatellite: "Satellite view",
    viewTerrain: "Terrain view",
  },
  kg: {
    title: "Шарлоттдогу кыргыз ордосу",
    subtitle: "Биз Дилворт районунун чок ортосунда жайгашканбыз. Кадам таштап, чыныгы кийиз боз үйлөрүбүздүн жылуулугун жана меймандостугун сезиңиз.",
    addressTitle: "Биздин Дарек",
    interactiveBadge: "Интерактивдүү Карта",
    directionsButton: "Гүүгл Картадан ачуу",
    keyRequiredTitle: "Интерактивдүү Картаны Иштетүү",
    keyRequiredDesc: "Биздин түз интерактивдүү картаны, спутниктик жер түзүлүшүн жана багыттарды көрүү үчүн, Гүүгл Карта API ачкычыңызды AI Studioго киргизиңиз:",
    keyStep1: "Google Cloud консолунан акысыз Google Maps API ачкычын алыңыз",
    keyStep2: "AI Studioдогу Орнотуулар менюсун ачыңыз (жогорку оң бурчтагы ⚙️ тиштүү дөңгөлөк сүрөтчөсү)",
    keyStep3: "Секреттер (Secrets) бөлүмүн тандап, атын GOOGLE_MAPS_PLATFORM_KEY деп атап, ачкычты чаптаңыз",
    keyStep4: "Колдонмо автоматтык түрдө жаңыланып, интерактивдүү картаны ачат!",
    yurtCampMarker: "«Соң-Көл» ашканасы жана боз үй шаарчасы",
    yurtCampMarkerDesc: "1220 East Blvd, Charlotte, NC • Иштөө убактысы: 16:30 - 22:00",
    viewSatellite: "Спутник көрүнүшү",
    viewTerrain: "Жер түзүлүшү көрүнүшү",
  },
  ru: {
    title: "Кыргызский очаг в Шарлотте",
    subtitle: "Мы находимся в самом сердце района Дилворт. Загляните в наши войлочные юрты и прочувствуйте искреннее гостеприимство Средней Азии.",
    addressTitle: "Адрес Обители",
    interactiveBadge: "Интерактивная Карта",
    directionsButton: "Открыть в Google Картах",
    keyRequiredTitle: "Активация Интерактивной Карты Google",
    keyRequiredDesc: "Чтобы увидеть нашу интерактивную карту, спутниковый ландшафт и проложить маршрут, добавьте API-ключ Google Maps в AI Studio:",
    keyStep1: "Получите бесплатный API-ключ Google Maps в консоли Google Cloud",
    keyStep2: "Откройте меню настроек (иконка шестеренки ⚙️ в правом верхнем углу AI Studio)",
    keyStep3: "Выберите раздел 'Secrets', создайте секрет с именем GOOGLE_MAPS_PLATFORM_KEY и вставьте ваш ключ",
    keyStep4: "Приложение автоматически пересоберется и разблокирует интерактивную карту!",
    yurtCampMarker: "Ресторан «Сон-Куль» и юртовый лагерь",
    yurtCampMarkerDesc: "1220 East Blvd, Charlotte, NC • Время работы: 16:30 - 22:00",
    viewSatellite: "Спутниковый вид",
    viewTerrain: "Вид ландшафта",
  }
};

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

export default function GoogleMapSection({ lang }: GoogleMapSectionProps) {
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const texts = LOCAL_TEXTS[lang] || LOCAL_TEXTS.en;

  const handleDirectionsClick = () => {
    const addressUrl = `https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_COORDS.lat},${RESTAURANT_COORDS.lng}`;
    window.open(addressUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="google-map-section-root" className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay-50 text-clay-700 text-xs font-bold uppercase tracking-wider">
            <MapIcon size={12} className="stroke-[2.5]" />
            <span>{texts.interactiveBadge}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
            {texts.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-light max-w-2xl leading-relaxed">
            {texts.subtitle}
          </p>
        </div>

        {/* Address and Directions Quick Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleDirectionsClick}
            className="px-4 py-2 bg-clay-500 hover:bg-clay-600 text-white rounded-xl text-xs font-bold shadow-md shadow-clay-500/10 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Navigation size={14} className="fill-white/10" />
            <span>{texts.directionsButton}</span>
          </button>
        </div>
      </div>

      {/* Map Content Box */}
      <div 
        id="map-container-frame" 
        className="w-full h-[400px] sm:h-[450px] rounded-2xl overflow-hidden border border-gray-200 shadow-inner relative bg-gray-50 flex items-center justify-center"
      >
        {hasValidKey ? (
          <APIProvider apiKey={API_KEY} version="weekly">
            <Map
              defaultCenter={RESTAURANT_COORDS}
              defaultZoom={15}
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
              className="w-full h-full"
              gestureHandling={'cooperative'}
            >
              <AdvancedMarker 
                ref={markerRef} 
                position={RESTAURANT_COORDS} 
                onClick={() => setInfoWindowOpen(true)}
                title={texts.yurtCampMarker}
              >
                <div className="relative group cursor-pointer">
                  {/* Decorative glowing pulse */}
                  <div className="absolute inset-0 bg-clay-500 rounded-full scale-125 opacity-40 animate-ping" />
                  
                  {/* Custom Pin Element */}
                  <div className="w-10 h-10 rounded-full bg-clay-500 text-white flex items-center justify-center shadow-lg border-2 border-white relative z-10 hover:bg-clay-600 transition-colors">
                    <Tent size={18} className="stroke-[2.5]" />
                  </div>
                </div>
              </AdvancedMarker>

              {infoWindowOpen && (
                <InfoWindow 
                  anchor={marker} 
                  onCloseClick={() => setInfoWindowOpen(false)}
                >
                  <div className="p-2 text-charcoal-900 font-sans max-w-[240px]">
                    <div className="flex items-center gap-1.5 text-clay-500 font-bold text-xs mb-1">
                      <Tent size={12} className="stroke-[2.5]" />
                      <span className="uppercase tracking-wider">{lang === 'kg' ? 'СОҢ-КӨЛ' : lang === 'ru' ? 'СОН-КУЛЬ' : 'SON-KUL'}</span>
                    </div>
                    <h4 className="font-serif font-bold text-sm text-charcoal-900 mb-1 leading-snug">
                      {texts.yurtCampMarker}
                    </h4>
                    <p className="text-[11px] text-gray-500 font-light leading-relaxed mb-2">
                      {texts.yurtCampMarkerDesc}
                    </p>
                    <button
                      onClick={handleDirectionsClick}
                      className="w-full py-1.5 bg-charcoal-900 hover:bg-charcoal-800 text-white text-[10px] font-bold rounded-lg transition-all flex items-center justify-center gap-1"
                    >
                      <Navigation size={10} />
                      <span>{texts.directionsButton}</span>
                    </button>
                  </div>
                </InfoWindow>
              )}
            </Map>
          </APIProvider>
        ) : (
          /* Splash Screen: Mandated by google-maps-platform Rule 1 */
          <div className="p-6 sm:p-10 text-center max-w-xl w-full mx-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mx-auto shadow-sm">
              <Key size={28} className="stroke-[2]" />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-serif text-xl sm:text-2xl font-black text-charcoal-900 tracking-tight">
                {texts.keyRequiredTitle}
              </h4>
              <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                {texts.keyRequiredDesc}
              </p>
            </div>

            <div className="bg-amber-50/50 border border-amber-100/50 rounded-2xl p-5 text-left space-y-3 shadow-inner">
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0 mt-0.5">1</span>
                <p className="text-xs text-charcoal-900 leading-normal">
                  <strong>{lang === 'kg' ? 'Ачкыч алуу:' : lang === 'ru' ? 'Получить ключ:' : 'Get an API Key:'}</strong>{' '}
                  <a 
                    href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-clay-500 font-semibold hover:underline"
                  >
                    {lang === 'kg' ? 'Google Cloud консолуна өтүү' : lang === 'ru' ? 'Открыть Google Cloud Console' : 'Sign up on Google Cloud'} &rarr;
                  </a>
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0 mt-0.5">2</span>
                <p className="text-xs text-charcoal-900 leading-normal">
                  <strong>{lang === 'kg' ? 'Орнотууларды ачуу:' : lang === 'ru' ? 'Открыть настройки:' : 'Open Settings:'}</strong>{' '}
                  {texts.keyStep2}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0 mt-0.5">3</span>
                <p className="text-xs text-charcoal-900 leading-normal">
                  <strong>{lang === 'kg' ? 'Секрет кошуу:' : lang === 'ru' ? 'Добавить секрет:' : 'Create a Secret:'}</strong>{' '}
                  {texts.keyStep3}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0 mt-0.5">4</span>
                <p className="text-xs text-charcoal-900 leading-normal font-medium text-amber-800">
                  {texts.keyStep4}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-gray-400 font-bold select-none">
              <Sparkles size={12} className="text-gold-500 fill-gold-500/10" />
              <span>{lang === 'kg' ? 'АИ Студия коопсуз ачкыч коргоосу' : lang === 'ru' ? 'Безопасное хранилище AI Studio' : 'Securely sandboxed by AI Studio'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Under-map contact information bento row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-150 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-clay-500 text-white flex items-center justify-center text-sm shadow-md shadow-clay-500/10 flex-shrink-0">
            📍
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">{texts.addressTitle}</span>
            <span className="text-sm font-bold text-charcoal-900 font-serif leading-tight font-semibold">1220 East Blvd, Charlotte, NC 28203</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-150 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gold-500 text-charcoal-900 flex items-center justify-center text-sm shadow-md shadow-gold-500/10 flex-shrink-0">
            ⏰
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">{lang === 'kg' ? 'Иштөө тартиби' : lang === 'ru' ? 'Часы приема' : 'Steppe Table Hours'}</span>
            <span className="text-sm font-bold text-charcoal-900 font-serif leading-tight font-semibold">
              {lang === 'kg' ? 'Шейшемби – Жекшемби: 16:30 - 22:00' : lang === 'ru' ? 'Вт – Вс: 16:30 - 22:00' : 'Tuesday – Sunday: 4:30 PM – 10:00 PM'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
