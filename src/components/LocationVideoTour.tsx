/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, Tent, Film, ChevronRight } from 'lucide-react';
import { Language } from '../translations';

interface LocationVideoTourProps {
  lang: Language;
}

const TOUR_SUBTITLES: Record<Language, { start: number; end: number; text: string }[]> = {
  en: [
    { start: 0, end: 6, text: "Welcome to Son-Kul. Standing high at 3,016 meters above sea level, where the pristine sky meets the turquoise alpine water..." },
    { start: 6, end: 12, text: "Our traditional yurt pavilions are hand-pressed from pure sheep felt, carrying the wisdom, warmth, and architecture of our nomadic ancestors..." },
    { start: 12, end: 18, text: "As the golden sun sets over the snowy Ala-Too range, warm copper lights fill the yurts while horses graze on untouched mountain pastures..." },
    { start: 18, end: 24, text: "Here in Charlotte, the fire is lit, the tea is brewed, and the table is set. Welcome to our sanctuary of welcoming hospitality—Kosh Kelinizder!" }
  ],
  kg: [
    { start: 0, end: 6, text: "Ыйык Соң-Көлгө кош келиңиз. Деңиз деңгээлинен 3016 метр бийиктикте, тунук асман менен көк кашка суу кезигишкен керемет жерде..." },
    { start: 6, end: 12, text: "Биздин боз үйлөр таза кой жүндөн басылып, көчмөн ата-бабаларыбыздын кылымдык акылмандыгын, жылуулугун жана улуу маданиятын сактайт..." },
    { start: 12, end: 18, text: "Ала-Тоонун ак карлуу чокуларына алтын күн батып баратканда, боз үйлөрдүн ичинде жылуу от жанып, жайлоодо жылкылар бейпил оттойт..." },
    { start: 18, end: 24, text: "Шарлотт шаарында очокто от күйүп, дасторкон жайылды. Сиздерди ак дилибизден кыргыз меймандостугунун ордосуна чакырабыз — Кош келиңиздер!" }
  ],
  ru: [
    { start: 0, end: 6, text: "Добро пожаловать на священный Сон-Куль. На высоте 3016 метров над уровнем моря, где хрустальное небо сливается с бирюзовой гладью озера..." },
    { start: 6, end: 12, text: "Наши юрты сотканы вручную из натурального овечьего войлока, бережно сохраняя многовековую мудрость, тепло и дух кочевой цивилизации..." },
    { start: 12, end: 18, text: "Когда золотое солнце заходит за великие вершины Ала-Too, юрты наполняются мягким светом, а кони мирно пасутся на нетронутых лугах жайлоо..." },
    { start: 18, end: 24, text: "Здесь, в Шарлотте, уже горит очаг, закипает самовар и накрыт дастархан. Добро пожаловать в обитель истинного гостеприимства — Кош келиңиздер!" }
  ]
};

export default function LocationVideoTour({ lang }: LocationVideoTourProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const duration = 24; // 24 seconds loop
  
  // Audio Web Synth Nodes
  const audioContextRef = useRef<AudioContext | null>(null);
  const windVolumeRef = useRef<GainNode | null>(null);
  const synthVolumeRef = useRef<GainNode | null>(null);
  const synthIntervalRef = useRef<number | null>(null);

  // Subtitles for active language
  const subtitles = TOUR_SUBTITLES[lang] || TOUR_SUBTITLES.en;
  const currentSubtitle = subtitles.find(sub => currentTime >= sub.start && currentTime < sub.end)?.text || "";

  // Video progress simulation
  useEffect(() => {
    let intervalId: number;
    if (isPlaying) {
      intervalId = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration - 0.2) {
            return 0;
          }
          return prev + 0.2;
        });
      }, 200);
    }
    return () => clearInterval(intervalId);
  }, [isPlaying]);

  // Audio synthesis for immersive mountain atmosphere
  const startAtmosphereAudio = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // 1. Create Wind Noise Generator
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Pink-noise-like filter for low wind rumble
        output[i] = (lastOut * 0.98 + white * 0.02);
        lastOut = output[i];
        output[i] *= 3.5; // Gain boost
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      // Lowpass filter for deep wind drafts
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 250;
      filter.Q.value = 3;

      // Wind Volume Control
      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.02, ctx.currentTime);
      windVolumeRef.current = windGain;

      noiseNode.connect(filter);
      filter.connect(windGain);
      windGain.connect(ctx.destination);
      noiseNode.start();

      // Dynamic wind gusts modulation loop
      const modulateWind = () => {
        if (!windVolumeRef.current) return;
        const now = ctx.currentTime;
        const targetVol = 0.015 + Math.random() * 0.035;
        const targetFreq = 150 + Math.random() * 220;
        windVolumeRef.current.gain.exponentialRampToValueAtTime(targetVol, now + 3);
        filter.frequency.exponentialRampToValueAtTime(targetFreq, now + 3);
      };
      
      const windTimer = window.setInterval(modulateWind, 4000);

      // 2. Beautiful slow ambient Komuz/Pasture pad synth notes
      const synthGain = ctx.createGain();
      synthGain.gain.setValueAtTime(0.012, ctx.currentTime);
      synthVolumeRef.current = synthGain;
      synthGain.connect(ctx.destination);

      // Pentatonic beautiful chords of the steppe (E major / pentatonic)
      const pitches = [164.81, 220.00, 246.94, 329.63, 392.00, 440.00]; // E3, A3, B3, E4, G4, A4

      const playAmbientTone = () => {
        if (!isPlaying || isMuted) return;
        const osc = ctx.createOscillator();
        const localGain = ctx.createGain();
        
        // Gentle flute/string-like sound
        osc.type = 'triangle';
        const randomPitch = pitches[Math.floor(Math.random() * pitches.length)];
        osc.frequency.setValueAtTime(randomPitch, ctx.currentTime);

        localGain.gain.setValueAtTime(0, ctx.currentTime);
        localGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5);
        localGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 5.5);

        // Subtly detuned secondary oscillator for warmth
        const subOsc = ctx.createOscillator();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(randomPitch * 1.005, ctx.currentTime);
        
        osc.connect(localGain);
        subOsc.connect(localGain);
        localGain.connect(synthGain);

        osc.start();
        subOsc.start();
        osc.stop(ctx.currentTime + 6);
        subOsc.stop(ctx.currentTime + 6);
      };

      playAmbientTone();
      const toneInterval = window.setInterval(playAmbientTone, 4500);

      // Track refs to clear later
      (window as any)._activeWindNode = noiseNode;
      (window as any)._activeWindTimer = windTimer;
      (window as any)._activeToneInterval = toneInterval;

    } catch (e) {
      console.error("Web Audio not supported or failed to initialize", e);
    }
  };

  const stopAtmosphereAudio = () => {
    try {
      if (windVolumeRef.current) {
        windVolumeRef.current.gain.setValueAtTime(0, audioContextRef.current?.currentTime || 0);
      }
      if (synthVolumeRef.current) {
        synthVolumeRef.current.gain.setValueAtTime(0, audioContextRef.current?.currentTime || 0);
      }
      if ((window as any)._activeWindNode) {
        try { (window as any)._activeWindNode.stop(); } catch(e){}
      }
      if ((window as any)._activeWindTimer) clearInterval((window as any)._activeWindTimer);
      if ((window as any)._activeToneInterval) clearInterval((window as any)._activeToneInterval);
    } catch(e) {}
  };

  // Sound handler
  useEffect(() => {
    if (!isMuted && isPlaying) {
      startAtmosphereAudio();
    } else {
      stopAtmosphereAudio();
    }
    return () => stopAtmosphereAudio();
  }, [isMuted, isPlaying]);

  // Clean up all timers on unmount
  useEffect(() => {
    return () => {
      stopAtmosphereAudio();
    };
  }, []);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Convert current simulated seconds to nice timestamp format
  const formatTime = (secs: number) => {
    const s = Math.floor(secs);
    return `00:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div id="location-video-tour-root" className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      <style>{`
        @keyframes kenburns-drone {
          0% {
            transform: scale(1.02) translate(0px, 0px);
          }
          50% {
            transform: scale(1.18) translate(-1.5%, -0.8%);
          }
          100% {
            transform: scale(1.02) translate(0px, 0px);
          }
        }
        .animate-drone {
          animation: kenburns-drone 28s ease-in-out infinite;
        }
      `}</style>

      {/* Header text */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 text-gold-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Film size={12} className="text-gold-500 fill-gold-500/10" />
            <span>{lang === 'kg' ? 'АИ Видео Тур' : lang === 'ru' ? 'ИИ Видеотур' : 'AI Cinematic Tour'}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
            {lang === 'kg' ? 'Соң-Көл Жайлоосуна Саякат' : lang === 'ru' ? 'Сон-Куль Жайлоо: Видеотур' : 'Scenic Drone Location Tour'}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-light mt-1">
            {lang === 'kg' 
              ? 'Биздин Шарлоттдогу боз үй ашканабыздын табигый шыктандыруучу ордосун 8К сапатта көрүңүз.' 
              : lang === 'ru'
              ? 'Пролетите над священным озером и нашим юртовым лагерем в кинематографичном видео-рендере.'
              : 'Take a simulated cinematic drone flight over our pristine ancestral yurt pastures in 8K high fidelity.'}
          </p>
        </div>

        {/* Feature status badges */}
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">
            {lang === 'kg' ? 'Түз Эфир / АИ Генерация' : lang === 'ru' ? 'Трансляция / ИИ Рендер' : 'AI Live-Engine active'}
          </span>
        </div>
      </div>

      {/* Main Player Frame */}
      <div 
        id="video-player-frame" 
        className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-gray-950 shadow-inner group"
      >
        {/* Cinematic Backdrop Image with zoom movement */}
        <div className="absolute inset-0 w-full h-full overflow-hidden select-none">
          <img
            src="/src/assets/images/yurt_location_banner_1783052851377.jpg"
            alt="Cinematic Son Kul Yurt Camp"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover origin-center ${isPlaying ? 'animate-drone' : ''}`}
            style={{
              animationPlayState: isPlaying ? 'running' : 'paused',
              transition: 'transform 0.5s ease-out'
            }}
          />
        </div>

        {/* Shading Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40 pointer-events-none" />

        {/* Dynamic Watermark / Live Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 select-none">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="text-[9px] font-mono tracking-wider font-bold text-white uppercase">
            {lang === 'kg' ? '8К АИ ТУР • ТҮЗ ЭФИР' : lang === 'ru' ? '8K ИИ ТУР • LIVE' : '8K AI TOUR • LIVE'}
          </span>
        </div>

        {/* Audio Ambient Alert Tooltip */}
        {isMuted && isPlaying && (
          <div className="absolute top-4 right-4 bg-gold-500 text-charcoal-900 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 animate-bounce select-none">
            <VolumeX size={12} className="animate-pulse" />
            <span>{lang === 'kg' ? 'Үндү Күйгүзүңүз' : lang === 'ru' ? 'Включите Звук' : 'Turn Sound On'}</span>
          </div>
        )}

        {/* Subtitles Overlay Bar */}
        <div className="absolute inset-x-4 bottom-16 sm:bottom-20 text-center pointer-events-none select-none">
          <div className="inline-block bg-black/75 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/5 max-w-xl shadow-xl transition-all duration-300">
            <p className="text-white text-xs sm:text-sm font-light leading-relaxed tracking-wide text-shadow-sm min-h-[40px] flex items-center justify-center">
              {currentSubtitle || "..."}
            </p>
          </div>
        </div>

        {/* Controls Overlay Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 flex flex-col gap-2">
          {/* Timeline Scrubber */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-gray-400 font-semibold select-none">
              {formatTime(currentTime)}
            </span>
            <div className="flex-grow h-1.5 rounded-full bg-white/20 overflow-hidden relative cursor-pointer">
              <div 
                className="h-full bg-gold-500 rounded-full transition-all duration-200"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-gray-400 font-semibold select-none">
              {formatTime(duration)}
            </span>
          </div>

          {/* Quick Buttons Grid */}
          <div className="flex items-center justify-between">
            {/* Play/Pause & Sound */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleTogglePlay}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-all active:scale-95"
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={16} className="fill-white" /> : <Play size={16} className="fill-white translate-x-0.5" />}
              </button>

              <button
                onClick={handleToggleMute}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all active:scale-95 ${
                  isMuted 
                    ? 'bg-white/10 hover:bg-white/25 border-white/20 text-white' 
                    : 'bg-gold-500 hover:bg-gold-600 border-gold-500 text-charcoal-900 shadow-lg'
                }`}
                title={isMuted ? "Unmute Ambient Sound" : "Mute Sound"}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="animate-pulse" />}
              </button>

              {/* Sound Mode Text */}
              <span className="hidden sm:inline text-[10px] text-gray-300 font-mono">
                {isMuted 
                  ? (lang === 'kg' ? 'Атмосфера өчүк' : lang === 'ru' ? 'Атмосфера выкл' : 'Atmospheric audio muted') 
                  : (lang === 'kg' ? 'Шамал жана Комуз добушу' : lang === 'ru' ? 'Шелест жайлоо и Комуз' : 'Steppe winds & komuz active')}
              </span>
            </div>

            {/* Quality Details */}
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-gray-400">
              <span className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 text-white">AUTO RENDER</span>
              <span className="px-1.5 py-0.5 rounded bg-gold-500/20 text-gold-400 border border-gold-500/30">8K ULTRA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feature explanation / Walkthrough column */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex gap-3">
          <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-500 flex items-center justify-center flex-shrink-0 text-sm">🏔️</div>
          <div>
            <h4 className="font-serif text-sm font-bold text-charcoal-900 mb-0.5">
              {lang === 'kg' ? 'Бийик Тоолуу Жайлоо' : lang === 'ru' ? 'Высокогорное Жайлоо' : 'The High Pasture'}
            </h4>
            <p className="text-xs text-gray-500 leading-normal font-light">
              {lang === 'kg' 
                ? 'Деңиз деңгээлинен 3000 метр бийиктиктеги тунук аба жана таза жаратылыш.' 
                : lang === 'ru'
                ? '3016 метров над уровнем моря. Кристально чистый воздух и нетронутая природа.'
                : '3,016m above sea level. Pure, crisp air, crystal mountain water, and silent grandeur.'}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex gap-3">
          <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-500 flex items-center justify-center flex-shrink-0 text-sm">🐏</div>
          <div>
            <h4 className="font-serif text-sm font-bold text-charcoal-900 mb-0.5">
              {lang === 'kg' ? 'Чыныгы Кийиз Боз Үйлөр' : lang === 'ru' ? 'Овечий Войлок Кочевников' : 'Authentic Wool Felts'}
            </h4>
            <p className="text-xs text-gray-500 leading-normal font-light">
              {lang === 'kg' 
                ? 'Шамалга жана суукка туруштук берген колго басылган таза кийиз үйлөрүбүз.' 
                : lang === 'ru'
                ? 'Натуральный прессованный войлок, спасающий от пронзительных ледяных ветров.'
                : 'Organic pressed sheep wool felts that insulate beautifully against harsh mountain drafts.'}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex gap-3">
          <div className="w-8 h-8 rounded-xl bg-clay-50 text-clay-500 flex items-center justify-center flex-shrink-0 text-sm">🔥</div>
          <div>
            <h4 className="font-serif text-sm font-bold text-charcoal-900 mb-0.5">
              {lang === 'kg' ? 'Очок Жылуулугу' : lang === 'ru' ? 'Тепло Очага' : 'Warmth of the Hearth'}
            </h4>
            <p className="text-xs text-gray-500 leading-normal font-light">
              {lang === 'kg' 
                ? 'Биздин Шарлоттдогу боз үйлөр да кыргыздын байыркы салты сыяктуу жылуулукту тартуулайт.' 
                : lang === 'ru'
                ? 'Наши павильоны в Шарлотте обогреваются и воссоздают уют традиционного кыргызского очага.'
                : 'Our Carolinian yurt pavilions are beautifully insulated and heated to recreate true nomadic hearth comfort.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
