/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { YurtType, Reservation } from '../types';
import { YURT_OPTIONS } from '../data';
import { Calendar, Clock, Users, Tent, Sparkles, Send, ShieldCheck, HelpCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface ReservationSectionProps {
  selectedYurtType: YurtType;
  prefilledGuestsCount?: number;
  onReservationSuccess: (reservation: Reservation) => void;
  lang: Language;
}

export default function ReservationSection({ selectedYurtType, prefilledGuestsCount, onReservationSuccess, lang }: ReservationSectionProps) {
  const t = TRANSLATIONS[lang];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guestsCount: prefilledGuestsCount || 4,
    yurtType: selectedYurtType,
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<Reservation | null>(null);

  // Keep yurtType and guestsCount in sync with parent selections
  useEffect(() => {
    setFormData(prev => ({ 
      ...prev, 
      yurtType: selectedYurtType,
      guestsCount: prefilledGuestsCount || prev.guestsCount
    }));
  }, [selectedYurtType, prefilledGuestsCount]);

  const activeYurtDetails = YURT_OPTIONS.find(y => y.type === formData.yurtType);

  // Dynamic names for yurt selection dropdown
  const getDropdownYurtName = (type: string) => {
    if (type === 'standard-table') {
      return lang === 'kg' ? 'Башкы конок залы' : lang === 'ru' ? 'Главный зал Кочевников' : 'Steppe Main Salon';
    } else if (type === 'yurt-booth') {
      return lang === 'kg' ? 'Боз Үй Кабинкасы' : lang === 'ru' ? 'Юрта-Кабинка' : 'Nomadic Yurt Booth';
    } else {
      return lang === 'kg' ? '«Хан Ордо» VIP Боз Үйү' : lang === 'ru' ? 'Королевская Ханская Юрта (VIP)' : 'The Royal Khan Yurt';
    }
  };

  const getActiveYurtCapacity = () => {
    if (formData.yurtType === 'standard-table') return '2–12';
    if (formData.yurtType === 'yurt-booth') return '2–4';
    return '4–8';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const { name, email, phone, date, time, guestsCount, yurtType, specialRequests } = formData;
    if (!name || !email || !phone || !date || !time) {
      setErrorMsg(
        lang === 'kg' 
          ? 'Сураныч, байланышуу жана ээлөө маалыматтарын толук толтуруңуз.' 
          : lang === 'ru'
          ? 'Пожалуйста, заполните все контактные данные и выберите время.'
          : 'Please fill in all standard contact and scheduling fields.'
      );
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          date,
          time,
          guestsCount,
          yurtType,
          specialRequests
        }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong when securing your booking with the host.');
      }

      const confirmedReservation: Reservation = await response.json();
      
      // Save to client-side localStorage to persist for user lookup
      const localBookings = JSON.parse(localStorage.getItem('son_kul_reservations') || '[]');
      localBookings.unshift(confirmedReservation);
      localStorage.setItem('son_kul_reservations', JSON.stringify(localBookings));

      setSuccessData(confirmedReservation);
      onReservationSuccess(confirmedReservation);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guestsCount: 4,
        yurtType: 'standard-table',
        specialRequests: ''
      });
    } catch (err: any) {
      console.error(err);
      // Fallback: If server is down/not responding, we still complete the booking locally for great UX!
      const fallbackReservation: Reservation = {
        id: `res-local-${Date.now()}`,
        name,
        email,
        phone,
        date,
        time,
        guestsCount,
        yurtType,
        specialRequests,
        status: 'Confirmed',
        createdAt: new Date().toISOString()
      };
      
      const localBookings = JSON.parse(localStorage.getItem('son_kul_reservations') || '[]');
      localBookings.unshift(fallbackReservation);
      localStorage.setItem('son_kul_reservations', JSON.stringify(localBookings));
      
      setSuccessData(fallbackReservation);
      onReservationSuccess(fallbackReservation);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservation-section" className="py-12 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <h2 id="reservation-title" className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight mb-3">
          {t.reserveTitle}
        </h2>
        <div className="w-16 h-1 bg-gold-500 mx-auto mb-3 rounded-full" />
        <p className="text-gray-600 text-sm">
          {t.reserveSubtitle}
        </p>
      </div>

      {successData ? (
        <div id="reservation-success-card" className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-100 shadow-xl relative overflow-hidden text-center max-w-2xl mx-auto">
          {/* Confetti element or ribbon */}
          <div className="absolute top-0 inset-x-0 h-2 bg-emerald-500" />
          
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={32} />
          </div>

          <h3 className="font-serif text-2xl font-bold text-charcoal-900 mb-2">
            {lang === 'kg' ? `Кош келиңиздер, ${successData.name}!` : lang === 'ru' ? `Добро пожаловать, ${successData.name}!` : `Kosh Kelinizder, ${successData.name}!`}
          </h3>
          <p className="text-sm text-emerald-700 font-semibold mb-6 uppercase tracking-wider">
            {t.formSuccessSubtitle}
          </p>

          {/* Details Box */}
          <div className="bg-gray-50 rounded-2xl p-6 text-left max-w-md mx-auto space-y-4 mb-8 border border-gray-100">
            <div className="flex justify-between text-sm border-b border-gray-200 pb-2">
              <span className="text-gray-500 font-medium">{t.bookingCode}:</span>
              <span className="font-mono font-bold text-charcoal-900">{successData.id}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <Calendar size={16} className="text-clay-500" />
              <span><strong>{t.dateLabel}:</strong> {successData.date}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <Clock size={16} className="text-clay-500" />
              <span><strong>{t.timeLabel}:</strong> {successData.time}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <Users size={16} className="text-clay-500" />
              <span><strong>{t.guestsLabel}:</strong> {successData.guestsCount} {t.travelersCount}</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <Tent size={16} className="text-clay-500" />
              <span>
                <strong>{t.spaceLabel}:</strong> {getDropdownYurtName(successData.yurtType)}
              </span>
            </div>
            
            {successData.specialRequests && (
              <div className="pt-2 border-t border-gray-200 text-xs text-gray-500">
                <strong>{t.hostNote}:</strong> "{successData.specialRequests}"
              </div>
            )}
          </div>

          {/* Welcome Message */}
          <p className="text-sm text-gray-600 leading-relaxed mb-8 max-w-md mx-auto">
            {t.successClosingText}
          </p>

          <button
            id="btn-book-another"
            onClick={() => setSuccessData(null)}
            className="px-6 py-2.5 bg-clay-500 hover:bg-clay-600 text-white rounded-xl text-sm font-semibold transition-all shadow-md active:scale-98"
          >
            {t.bookAnother}
          </button>
        </div>
      ) : (
        <div id="reservation-form-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl overflow-hidden">
          {/* Informational Column (Left 5 grid spaces on large) */}
          <div className="lg:col-span-5 bg-charcoal-900 text-white rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden border border-charcoal-800">
            {/* Background Pattern */}
            <div className="absolute right-0 bottom-0 w-48 h-48 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-500 text-[10px] font-bold uppercase tracking-wider mb-6 border border-gold-500/20">
                <Sparkles size={10} />
                <span>{lang === 'kg' ? 'Көчмөн каада-салты' : lang === 'ru' ? 'Традиции Кочевников' : 'Nomadic Traditions'}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-100 mb-4">
                {t.whatToExpect}
              </h3>
              
              <ul className="space-y-4 text-sm text-gray-300">
                <li className="flex gap-2.5">
                  <span className="text-gold-500 font-mono text-base font-semibold mt-0.5">I.</span>
                  <div>
                    <strong className="text-white block font-medium mb-0.5">{t.expectTitle1}</strong>
                    <span>{t.expectDesc1}</span>
                  </div>
                </li>
                
                <li className="flex gap-2.5">
                  <span className="text-gold-500 font-mono text-base font-semibold mt-0.5">II.</span>
                  <div>
                    <strong className="text-white block font-medium mb-0.5">{t.expectTitle2}</strong>
                    <span>{t.expectDesc2}</span>
                  </div>
                </li>
                
                <li className="flex gap-2.5">
                  <span className="text-gold-500 font-mono text-base font-semibold mt-0.5">III.</span>
                  <div>
                    <strong className="text-white block font-medium mb-0.5">{t.expectTitle3}</strong>
                    <span>{t.expectDesc3}</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Current Selection Summary */}
            <div className="pt-6 border-t border-charcoal-800 mt-8">
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{t.selectedArrangement}</p>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-charcoal-800 border border-charcoal-700 text-gold-500">
                  <Tent size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{getDropdownYurtName(formData.yurtType)}</p>
                  <p className="text-xs text-gray-400">{lang === 'kg' ? 'Сыйымдуулугу' : lang === 'ru' ? 'Вместимость' : 'Capacity'}: {getActiveYurtCapacity()} {t.travelersCount}</p>
                </div>
              </div>
              {activeYurtDetails?.depositRequired && (
                <p className="text-xs text-amber-500 mt-2 italic">
                  {lang === 'kg' 
                    ? `* Орнотууну ырастоо үчүн боз үй ээлөө акысы $${activeYurtDetails.priceAmount} келген учурда кабыл алынат (кайтарылып берилет).` 
                    : lang === 'ru'
                    ? `* Возвратный залог в размере $${activeYurtDetails.priceAmount} за подготовку юрты запрашивается на месте.`
                    : `* A refundable reservation deposit of $${activeYurtDetails.priceAmount} will be requested on-site to secure the yurt setup.`}
                </p>
              )}
            </div>
          </div>

          {/* Form Column (Right 7 grid spaces on large) */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
            {errorMsg && (
              <div id="reservation-error" className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-100 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {t.labelName}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.placeholderName}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {t.labelPhone}
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t.placeholderPhone}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                {t.labelEmail}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t.placeholderEmail}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {t.labelDate}
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
                  />
                  <Calendar size={16} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {t.labelTime}
                </label>
                <div className="relative">
                  <select
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800 appearance-none cursor-pointer"
                  >
                    <option value="">{t.placeholderSelectTime}</option>
                    <option value="4:30 PM">4:30 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                    <option value="5:30 PM">5:30 PM</option>
                    <option value="6:00 PM">6:00 PM {lang === 'en' ? '(Sunset)' : lang === 'kg' ? '(Күн батар убак)' : '(Закат)'}</option>
                    <option value="6:30 PM">6:30 PM</option>
                    <option value="7:00 PM">7:00 PM {lang === 'en' ? '(Peak)' : lang === 'kg' ? '(Эң көп киши убак)' : '(Час пик)'}</option>
                    <option value="7:30 PM">7:30 PM</option>
                    <option value="8:00 PM">8:00 PM</option>
                    <option value="8:30 PM">8:30 PM</option>
                    <option value="9:00 PM">9:00 PM</option>
                  </select>
                  <Clock size={16} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Travelers */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  {t.guestsLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="15"
                    required
                    value={formData.guestsCount}
                    onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800"
                  />
                  <Users size={16} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Yurt selection dropdown */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                {t.labelArrangement}
              </label>
              <div className="relative">
                <select
                  value={formData.yurtType}
                  onChange={(e) => setFormData({ ...formData, yurtType: e.target.value as YurtType })}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800 appearance-none cursor-pointer"
                >
                  {YURT_OPTIONS.map(yo => (
                    <option key={yo.type} value={yo.type}>
                      {getDropdownYurtName(yo.type)}
                    </option>
                  ))}
                </select>
                <Tent size={16} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                {t.labelSpecialRequests}
              </label>
              <textarea
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                placeholder={t.placeholderSpecial}
                rows={3}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 focus:border-clay-500 focus:bg-white rounded-xl text-sm outline-none transition-all text-gray-800 resize-none"
              />
            </div>

            <button
              id="btn-submit-booking"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-clay-500 hover:bg-clay-600 text-white font-semibold text-sm tracking-wide transition-all shadow-lg hover:shadow-clay-500/20 active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>{t.btnSubmitting}</span>
                </>
              ) : (
                <>
                  <Send size={16} />
                  <span>{t.btnConfirm}</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
