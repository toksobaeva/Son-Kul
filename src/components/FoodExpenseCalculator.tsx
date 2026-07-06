/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Users, 
  Tent, 
  Utensils, 
  Receipt, 
  Sparkles, 
  RotateCcw, 
  Plus, 
  Minus, 
  Check, 
  HelpCircle, 
  ArrowRight, 
  Info,
  DollarSign
} from 'lucide-react';
import { MENU_ITEMS, YURT_OPTIONS } from '../data';
import { Language } from '../translations';

interface FoodExpenseCalculatorProps {
  lang: Language;
  onNavigateToTab: (tab: string, initialPrompt?: string, yurtType?: string, guestCount?: number) => void;
}

// Localized strings
const LOCAL_TEXTS = {
  en: {
    title: "Nomadic Feast Calculator",
    subtitle: "Estimate the expenses for your custom banquet, family celebration, or immersive yurt dining at Son-Kul Charlotte.",
    guestsTitle: "1. Guest Attendance",
    guestsDesc: "How many guests are attending your gathering?",
    yurtTitle: "2. Dining Space Selection",
    yurtDesc: "Choose the perfect yurt setting for your feast atmosphere.",
    menuTitle: "3. Curate Your Feast Menu",
    menuDesc: "Select authentic dishes and beverages. Adjust quantities for your group.",
    serviceTitle: "4. Service & Tax Settings",
    serviceDesc: "Set service gratuity and local sales tax rates.",
    summaryTitle: "Feast Bill Summary",
    subtotal: "Subtotal (Food & Space)",
    yurtCost: "Yurt Booking Fee",
    foodCost: "Food & Beverages",
    serviceCharge: "Service Charge / Tip",
    salesTax: "Charlotte Sales Tax (8.25%)",
    grandTotal: "Grand Total",
    perGuest: "Cost Per Guest",
    presetTitle: "Chef's Banquet Presets",
    presetDesc: "Instantly load a curated arrangement of nomadic specialties:",
    presetWelcome: "Traditional Welcome",
    presetWelcomeDesc: "Perfect for tea-time and light grazing. Features Boorsoks, Kattama, and warm Samovar Tea.",
    presetFeast: "Nomadic Steppe Feast",
    presetFeastDesc: "A hearty traditional feast showcasing our famous Beshbarmak, Kuurdak, and Samusas.",
    presetKhan: "Grand Khan's Jubilee",
    presetKhanDesc: "Our ultimate, ultra-premium feast featuring all national mains, starters, soups, and desserts.",
    customTip: "Custom Tip",
    resetBtn: "Reset Calculator",
    sendToAi: "Ask Ayana (AI) about this Menu",
    sendToAiDesc: "Consult our AI host about catering tips, traditional serving etiquette, or allergy concerns.",
    bookNow: "Proceed to Booking with this Plan",
    bookNowDesc: "Secure your yurt and table with your guest count pre-selected.",
    selected: "Selected",
    activeGroup: "Guests",
    standardTable: "Standard Table (Free)",
    emptyCart: "Select dishes above to build your feast menu",
    noDishesInBill: "No dishes selected yet",
    totalItems: "items",
    itemsCount: "items selected",
    categoryStarters: "Starters & Soups",
    categoryMains: "Traditional Mains",
    categoryDesserts: "Sweet Desserts",
    categoryBeverages: "Nomadic Beverages",
  },
  kg: {
    title: "Улуттук Той-Маараке Эсептегичи",
    subtitle: "«Соң-Көл» ресторанындагы үй-бүлөлүк салтанаттарыңыздын же боз үйдөгү улуттук аштарыңыздын болжолдуу чыгымын эсептеңиз.",
    guestsTitle: "1. Коноктордун саны",
    guestsDesc: "Салтанатыңызга канча конок чакырып жатасыз?",
    yurtTitle: "2. Боз үй же орун тандоо",
    yurtDesc: "Мааракеңиздин кутуна жана атмосферасына жараша орун тандаңыз.",
    menuTitle: "3. Тасмал Менюсун Түзүү",
    menuDesc: "Улуттук даамдарды жана суусундуктарды тандаңыз. Санын топко жараша өзгөртүңүз.",
    serviceTitle: "4. Тейлөө акысы жана салык",
    serviceDesc: "Ыраазычылык тейлөө пайызын жана жергиликтүү салыктарды орнотуңуз.",
    summaryTitle: "Маараке чыгымдарынын эсеби",
    subtotal: "Сумма (Тамак-аш жана Боз үй)",
    yurtCost: "Боз үй акысы / Депозит",
    foodCost: "Тамак-аш & Суусундуктар",
    serviceCharge: "Тейлөө акысы (Официант)",
    salesTax: "Шарлотт сатуу салыгы (8.25%)",
    grandTotal: "Жалпы сумма",
    perGuest: "Бир конокко туура келген чыгым",
    presetTitle: "Атайын даяр той менюлары",
    presetDesc: "Төмөнкү даяр топтомдордун бирин тандап, дароо жүктөңүз:",
    presetWelcome: "«Кыргыз меймандостугу»",
    presetWelcomeDesc: "Конок тосуудагы чай-салтанаты. Борсок, каттама жана самоор чай камтылган.",
    presetFeast: "«Көчмөн сыйы»",
    presetFeastDesc: "Бешбармак, куурдак жана ысык самсыларыбыз менен чыныгы кыргыз дасторкону.",
    presetKhan: "«Хан Дасторкону»",
    presetKhanDesc: "Бардык негизги тамактарды, сорпо, таттуулар жана суусундуктарды камтыган падышалык топтом.",
    customTip: "Өз каалооңуз",
    resetBtn: "Калькуляторду тазалоо",
    sendToAi: "Бул меню боюнча Аяна АИден суроо",
    sendToAiDesc: "Кыргыз каада-салты, тамактардын тарыхы же аллергендер тууралуу Аяна менен кеңешиңиз.",
    bookNow: "Ушул планда калтырып ээлөөгө өтүү",
    bookNowDesc: "Коноктордун саны жана боз үй автоматтык түрдө тандалып, ээлөө баракчасы ачылат.",
    selected: "Тандалды",
    activeGroup: "Конок",
    standardTable: "Стандарттык орун (Акысыз)",
    emptyCart: "Дасторконго даамдарды кошуу үчүн жогорудан тандаңыз",
    noDishesInBill: "Эч бир тамак тандала элек",
    totalItems: "даана",
    itemsCount: "тамак тандалды",
    categoryStarters: "Шорполор & Татымалдар",
    categoryMains: "Улуттук негизги тамактар",
    categoryDesserts: "Шириндиктер",
    categoryBeverages: "Суусундуктар",
  },
  ru: {
    title: "Калькулятор Банкета и Застолья",
    subtitle: "Рассчитайте стоимость вашего семейного торжества, банкета или аутентичного застолья в юртах «Сон-Куль» в Шарлотте.",
    guestsTitle: "1. Количество приглашенных",
    guestsDesc: "Сколько гостей будет на вашем празднике?",
    yurtTitle: "2. Выбор зала или юрты",
    yurtDesc: "Выберите наилучшее размещение для создания незабываемой атмосферы кочевья.",
    menuTitle: "3. Составление праздничного меню",
    menuDesc: "Выберите традиционные блюда и напитки. Настройте количество порций под ваш бюджет.",
    serviceTitle: "4. Настройки обслуживания и налога",
    serviceDesc: "Задайте процент чаевых официантам и местный налог.",
    summaryTitle: "Детализированный Чек",
    subtotal: "Промежуточный итог",
    yurtCost: "Депозит за юрту",
    foodCost: "Блюда и Напитки",
    serviceCharge: "Обслуживание / Чаевые",
    salesTax: "Налог с продаж Шарлотт (8.25%)",
    grandTotal: "Итого к оплате",
    perGuest: "На одного гостя",
    presetTitle: "Праздничные сеты от Шеф-повара",
    presetDesc: "Загрузите один из готовых вариантов меню для быстрой калькуляции:",
    presetWelcome: "«Традиционное гостеприимство»",
    presetWelcomeDesc: "Отлично подходит для чаепития. Включает горячие боорсоки, каттаму и ароматный чай из самовара.",
    presetFeast: "«Сытный пир кочевника»",
    presetFeastDesc: "Плотный праздничный стол с нашим фирменным бешбармаком, куурдаком и сочными самсами.",
    presetKhan: "«Ханское застолье»",
    presetKhanDesc: "Премиальное пиршество со всеми национальными горячими блюдами, супами, десертами и напитками.",
    customTip: "Свои чаевые",
    resetBtn: "Очистить калькулятор",
    sendToAi: "Обсудить это меню с ИИ Аяной",
    sendToAiDesc: "Спросите Аяну о традициях подачи, совместимости блюд или диетических ограничениях.",
    bookNow: "Перейти к бронированию с этим планом",
    bookNowDesc: "Ваш выбранный тип юрты и количество гостей будут автоматически перенесены в форму бронирования.",
    selected: "Выбрано",
    activeGroup: "Гостей",
    standardTable: "Стандартный стол (Бесплатно)",
    emptyCart: "Выберите блюда выше, чтобы наполнить праздничный дастархан",
    noDishesInBill: "Блюда пока не добавлены",
    totalItems: "шт",
    itemsCount: "блюд выбрано",
    categoryStarters: "Закуски и Супы",
    categoryMains: "Национальные горячие блюда",
    categoryDesserts: "Сладкие десерты",
    categoryBeverages: "Азиатские напитки",
  }
};

export default function FoodExpenseCalculator({ lang, onNavigateToTab }: FoodExpenseCalculatorProps) {
  const [guests, setGuests] = useState<number>(6);
  const [selectedYurtType, setSelectedYurtType] = useState<string>('standard-table');
  const [selectedDishes, setSelectedDishes] = useState<Record<string, number>>({});
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [customTipActive, setCustomTipActive] = useState<boolean>(false);
  const [customTipValue, setCustomTipValue] = useState<number>(18);
  const [activeMenuCategory, setActiveMenuCategory] = useState<string>('mains');

  const texts = LOCAL_TEXTS[lang] || LOCAL_TEXTS.en;

  // Selected yurt object
  const selectedYurtObj = useMemo(() => {
    return YURT_OPTIONS.find(y => y.type === selectedYurtType) || YURT_OPTIONS[0];
  }, [selectedYurtType]);

  // Handle preset applications
  const applyPreset = (presetType: 'welcome' | 'feast' | 'khan') => {
    const dishes: Record<string, number> = {};
    if (presetType === 'welcome') {
      dishes['boorsok'] = Math.max(2, Math.ceil(guests / 3));
      dishes['kattama'] = Math.max(2, Math.ceil(guests / 3));
      dishes['nomadic-tea'] = Math.max(1, Math.ceil(guests / 4));
      dishes['ayran'] = Math.max(2, Math.ceil(guests / 2));
      setSelectedYurtType('standard-table');
    } else if (presetType === 'feast') {
      dishes['boorsok'] = Math.max(3, Math.ceil(guests / 2));
      dishes['samusa'] = guests;
      dishes['beshbarmak'] = guests;
      dishes['kuurdak'] = Math.max(1, Math.ceil(guests / 3));
      dishes['chakchak'] = Math.max(1, Math.ceil(guests / 4));
      dishes['nomadic-tea'] = Math.max(2, Math.ceil(guests / 3));
      setSelectedYurtType('yurt-booth');
    } else if (presetType === 'khan') {
      dishes['boorsok'] = Math.max(5, guests);
      dishes['kattama'] = Math.max(3, Math.ceil(guests / 2));
      dishes['samusa'] = guests;
      dishes['shorpo'] = guests;
      dishes['beshbarmak'] = Math.max(1, Math.ceil(guests * 0.8));
      dishes['manty'] = Math.max(1, Math.ceil(guests * 0.8));
      dishes['kuurdak'] = Math.max(1, Math.ceil(guests / 2));
      dishes['paloo'] = Math.max(1, Math.ceil(guests / 2));
      dishes['shashlyk'] = guests;
      dishes['chakchak'] = Math.max(2, Math.ceil(guests / 3));
      dishes['nomadic-tea'] = Math.max(3, Math.ceil(guests / 2));
      dishes['ayran'] = guests;
      setSelectedYurtType('royal-khan-yurt');
    }
    setSelectedDishes(dishes);
  };

  // Adjust dish quantities
  const handleUpdateDishQty = (id: string, change: number) => {
    setSelectedDishes(prev => {
      const current = prev[id] || 0;
      const next = current + change;
      const updated = { ...prev };
      if (next <= 0) {
        delete updated[id];
      } else {
        updated[id] = next;
      }
      return updated;
    });
  };

  // Reset all values
  const handleReset = () => {
    setGuests(6);
    setSelectedYurtType('standard-table');
    setSelectedDishes({});
    setTipPercent(15);
    setCustomTipActive(false);
  };

  // Compute Bill calculations
  const billDetails = useMemo(() => {
    // 1. Food & Beverage Cost
    let foodTotal = 0;
    const itemsList = Object.entries(selectedDishes).map(([id, qty]) => {
      const item = MENU_ITEMS.find(m => m.id === id);
      const numericQty = Number(qty) || 0;
      const itemTotal = item ? Number(item.price) * numericQty : 0;
      foodTotal += itemTotal;
      return {
        id,
        name: lang === 'kg' && item?.kyrgyzName ? item.kyrgyzName : lang === 'ru' ? item?.name : item?.name, // Use fallback
        originalName: item?.name || '',
        qty: numericQty,
        price: item?.price || 0,
        total: itemTotal
      };
    });

    // 2. Yurt Cost
    const yurtFee = selectedYurtObj.priceAmount || 0;

    // 3. Subtotal
    const subtotal = foodTotal + yurtFee;

    // 4. Service charge (Tip)
    const activeTipPercent = customTipActive ? customTipValue : tipPercent;
    const serviceFee = Math.round((subtotal * (activeTipPercent / 100)) * 100) / 100;

    // 5. Sales Tax (8.25%)
    const taxRate = 8.25;
    const salesTax = Math.round((subtotal * (taxRate / 100)) * 100) / 100;

    // 6. Grand Total
    const grandTotal = Math.round((subtotal + serviceFee + salesTax) * 100) / 100;

    // 7. Cost Per Person
    const perPerson = Math.round((grandTotal / guests) * 100) / 100;

    return {
      foodTotal,
      itemsList,
      yurtFee,
      subtotal,
      activeTipPercent,
      serviceFee,
      salesTax,
      grandTotal,
      perPerson
    };
  }, [selectedDishes, selectedYurtObj, tipPercent, customTipActive, customTipValue, guests, lang]);

  // Handle quick dish add from category browse
  const dishesInSelectedCategory = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      if (activeMenuCategory === 'starters') {
        return item.category === 'starters';
      }
      if (activeMenuCategory === 'mains') {
        return item.category === 'mains';
      }
      if (activeMenuCategory === 'desserts') {
        return item.category === 'desserts';
      }
      if (activeMenuCategory === 'beverages') {
        return item.category === 'beverages';
      }
      return true;
    });
  }, [activeMenuCategory]);

  // Send calculated menu to Ayana (AI)
  const handleConsultAyana = () => {
    let dishListStr = billDetails.itemsList
      .map(item => `- ${item.qty}x ${item.originalName} ($${item.price} each)`)
      .join('\n');
    
    if (dishListStr.length === 0) {
      dishListStr = "No specific food selected yet (I want to plan based on your recommendations!)";
    }

    const aiPrompt = `Hi Ayana! I am planning a traditional celebration at Son-Kul restaurant for ${guests} guests, and I have selected the "${selectedYurtObj.name}" dining space. 

My estimated feast menu is:
${dishListStr}

Could you tell me:
1. Is this a well-balanced menu for our group size of ${guests}?
2. What are the cultural significance and nomadic hosting etiquette for these dishes?
3. How should we pace the tea service and mains according to traditional Kyrgyz custom?
4. Do you have any recommendations for extra items or changes to make this feast truly spectacular?`;

    onNavigateToTab('guide', aiPrompt);
  };

  // Book with these parameters
  const handleProceedToBooking = () => {
    onNavigateToTab('reservations', undefined, selectedYurtType, guests);
  };

  return (
    <div id="food-expense-calc-root" className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
      {/* Visual top banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-clay-50 text-clay-700 text-xs font-bold uppercase tracking-wider">
            <Calculator size={13} className="stroke-[2.5]" />
            <span>{lang === 'kg' ? 'Курал' : lang === 'ru' ? 'Калькулятор' : 'Planner Tool'}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
            {texts.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-light max-w-2xl leading-relaxed">
            {texts.subtitle}
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start md:self-end px-4 py-2 text-gray-500 hover:text-clay-600 hover:bg-gray-50 rounded-xl text-xs font-bold border border-gray-200 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>{texts.resetBtn}</span>
        </button>
      </div>

      {/* Preset fast banquet buttons bento row */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 space-y-4">
        <div>
          <h4 className="text-xs font-bold text-charcoal-900 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles size={13} className="text-gold-500 fill-gold-500/20" />
            <span>{texts.presetTitle}</span>
          </h4>
          <p className="text-xs text-gray-500 font-light mt-0.5">{texts.presetDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Welcome Preset Card */}
          <div 
            onClick={() => applyPreset('welcome')}
            className="p-4 rounded-xl bg-white border border-gray-150 hover:border-clay-500/30 hover:shadow-sm cursor-pointer transition-all active:scale-95 flex flex-col justify-between space-y-2 group"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-extrabold text-charcoal-900 group-hover:text-clay-600 transition-colors">
                  {texts.presetWelcome}
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 font-bold uppercase tracking-wider">
                  {lang === 'kg' ? 'Чай' : lang === 'ru' ? 'Чайный' : 'Light'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-light leading-snug mt-1">
                {texts.presetWelcomeDesc}
              </p>
            </div>
            <span className="text-[10px] text-clay-500 font-semibold group-hover:underline inline-flex items-center gap-1 self-start">
              <span>{lang === 'kg' ? 'Тандоо' : lang === 'ru' ? 'Применить сет' : 'Apply Menu'}</span>
              <ArrowRight size={10} />
            </span>
          </div>

          {/* Steppe Feast Preset Card */}
          <div 
            onClick={() => applyPreset('feast')}
            className="p-4 rounded-xl bg-white border border-gray-150 hover:border-clay-500/30 hover:shadow-sm cursor-pointer transition-all active:scale-95 flex flex-col justify-between space-y-2 group"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-extrabold text-charcoal-900 group-hover:text-clay-600 transition-colors">
                  {texts.presetFeast}
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-clay-50 text-clay-600 font-bold uppercase tracking-wider">
                  {lang === 'kg' ? 'Той' : lang === 'ru' ? 'Сытный' : 'Popular'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-light leading-snug mt-1">
                {texts.presetFeastDesc}
              </p>
            </div>
            <span className="text-[10px] text-clay-500 font-semibold group-hover:underline inline-flex items-center gap-1 self-start">
              <span>{lang === 'kg' ? 'Тандоо' : lang === 'ru' ? 'Применить сет' : 'Apply Menu'}</span>
              <ArrowRight size={10} />
            </span>
          </div>

          {/* Khan's Jubilee Preset Card */}
          <div 
            onClick={() => applyPreset('khan')}
            className="p-4 rounded-xl bg-white border border-gray-150 hover:border-clay-500/30 hover:shadow-sm cursor-pointer transition-all active:scale-95 flex flex-col justify-between space-y-2 group"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-extrabold text-charcoal-900 group-hover:text-clay-600 transition-colors">
                  {texts.presetKhan}
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-gold-50 text-gold-700 font-bold uppercase tracking-wider border border-gold-150">
                  {lang === 'kg' ? 'Хан' : lang === 'ru' ? 'Ханский' : 'Premium'}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-light leading-snug mt-1">
                {texts.presetKhanDesc}
              </p>
            </div>
            <span className="text-[10px] text-clay-500 font-semibold group-hover:underline inline-flex items-center gap-1 self-start">
              <span>{lang === 'kg' ? 'Тандоо' : lang === 'ru' ? 'Применить сет' : 'Apply Menu'}</span>
              <ArrowRight size={10} />
            </span>
          </div>
        </div>
      </div>

      {/* Main Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive Panel: Inputs (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* STEP 1: Guest count */}
          <div className="bg-white border border-gray-150 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-charcoal-900 font-serif flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[10px] font-mono font-bold">1</span>
                  <span>{texts.guestsTitle}</span>
                </h4>
                <p className="text-xs text-gray-500 font-light">{texts.guestsDesc}</p>
              </div>
              {/* Numeric indicator */}
              <div className="px-3 py-1.5 bg-clay-50 border border-clay-100 rounded-xl text-center">
                <span className="text-base font-black font-serif text-clay-600">{guests}</span>
                <span className="text-[10px] font-bold text-gray-400 block uppercase leading-none mt-0.5">{texts.activeGroup}</span>
              </div>
            </div>

            {/* Slider and Adjust Buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-gray-600 transition-all active:scale-90 cursor-pointer"
                title="Decrease Guests"
              >
                <Minus size={15} />
              </button>
              
              <input
                type="range"
                min="1"
                max="50"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                className="flex-grow h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-clay-500"
              />

              <button
                onClick={() => setGuests(prev => Math.min(50, prev + 1))}
                className="w-10 h-10 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center text-gray-600 transition-all active:scale-90 cursor-pointer"
                title="Increase Guests"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          {/* STEP 2: Yurt / Table space selection */}
          <div className="bg-white border border-gray-150 rounded-2xl p-5 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-charcoal-900 font-serif flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[10px] font-mono font-bold">2</span>
                <span>{texts.yurtTitle}</span>
              </h4>
              <p className="text-xs text-gray-500 font-light">{texts.yurtDesc}</p>
            </div>

            {/* Yurt Option Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {YURT_OPTIONS.map((yurt) => {
                const isSelected = selectedYurtType === yurt.type;
                const priceLabel = yurt.priceAmount ? `$${yurt.priceAmount}` : 'Free';
                
                return (
                  <div
                    key={yurt.type}
                    onClick={() => setSelectedYurtType(yurt.type)}
                    className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all flex flex-col justify-between space-y-3 relative overflow-hidden select-none ${
                      isSelected 
                        ? 'border-clay-500 bg-clay-50/20 shadow-sm ring-1 ring-clay-500/20' 
                        : 'border-gray-150 bg-white hover:border-gray-300 hover:bg-gray-50/50'
                    }`}
                  >
                    {/* Tick for selected */}
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-4.5 h-4.5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[8px] font-bold shadow-sm">
                        <Check size={10} className="stroke-[3]" />
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="text-[11px] font-extrabold text-charcoal-900 leading-tight">
                        {lang === 'kg' && yurt.type === 'standard-table' ? 'Жөнөкөй үстөл' :
                         lang === 'kg' && yurt.type === 'yurt-booth' ? 'Кабинка боз үй' :
                         lang === 'kg' && yurt.type === 'royal-khan-yurt' ? 'Хан боз үй' :
                         lang === 'ru' && yurt.type === 'standard-table' ? 'Общий стол' :
                         lang === 'ru' && yurt.type === 'yurt-booth' ? 'Боз үй кабинка' :
                         lang === 'ru' && yurt.type === 'royal-khan-yurt' ? 'Ханская юрта' :
                         yurt.name}
                      </div>
                      <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Users size={10} />
                        <span>{yurt.capacity}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1 border-t border-gray-100">
                      <span className="text-[10px] text-gray-400 font-light">{lang === 'kg' ? 'Баасы' : lang === 'ru' ? 'Плата' : 'Booking Fee'}</span>
                      <span className={`text-xs font-black ${yurt.priceAmount ? 'text-clay-600' : 'text-emerald-600'}`}>
                        {priceLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: Curate Feast Menu */}
          <div className="bg-white border border-gray-150 rounded-2xl p-5 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-charcoal-900 font-serif flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[10px] font-mono font-bold">3</span>
                  <span>{texts.menuTitle}</span>
                </h4>
                <p className="text-xs text-gray-500 font-light">{texts.menuDesc}</p>
              </div>

              {/* Category Toggles */}
              <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-xl p-0.5 self-start overflow-x-auto max-w-full">
                {(['starters', 'mains', 'desserts', 'beverages'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveMenuCategory(cat)}
                    className={`px-2.5 py-1 text-[10px] font-extrabold rounded-lg capitalize whitespace-nowrap transition-all ${
                      activeMenuCategory === cat
                        ? 'bg-clay-500 text-white shadow-sm'
                        : 'text-gray-500 hover:text-charcoal-900'
                    }`}
                  >
                    {cat === 'starters' ? texts.categoryStarters :
                     cat === 'mains' ? texts.categoryMains :
                     cat === 'desserts' ? texts.categoryDesserts :
                     texts.categoryBeverages}
                  </button>
                ))}
              </div>
            </div>

            {/* Dishes list for active category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
              {dishesInSelectedCategory.map((dish) => {
                const qty = selectedDishes[dish.id] || 0;
                const displayName = lang === 'kg' ? dish.kyrgyzName : lang === 'ru' ? dish.name : dish.name;
                const rawName = dish.name;

                return (
                  <div
                    key={dish.id}
                    className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      qty > 0 
                        ? 'border-clay-500 bg-clay-50/5' 
                        : 'border-gray-150 bg-white hover:border-gray-200'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-charcoal-900 leading-tight">
                        {displayName}
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono font-bold flex items-center gap-1">
                        <span>${dish.price}</span>
                        <span>•</span>
                        <span className="capitalize">{dish.category}</span>
                      </div>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center bg-gray-100 border border-gray-200 rounded-lg p-0.5 shrink-0">
                      {qty > 0 ? (
                        <>
                          <button
                            onClick={() => handleUpdateDishQty(dish.id, -1)}
                            className="w-6 h-6 rounded-md bg-white hover:bg-gray-50 text-gray-600 flex items-center justify-center font-bold active:scale-90 transition-all"
                            title="Remove one"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-8 text-center text-xs font-black text-clay-600">{qty}</span>
                          <button
                            onClick={() => handleUpdateDishQty(dish.id, 1)}
                            className="w-6 h-6 rounded-md bg-white hover:bg-gray-50 text-gray-600 flex items-center justify-center font-bold active:scale-90 transition-all"
                            title="Add one"
                          >
                            <Plus size={10} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleUpdateDishQty(dish.id, 1)}
                          className="px-3 py-1 bg-white hover:bg-gray-50 text-[10px] font-black text-clay-500 hover:text-clay-600 rounded-md transition-all flex items-center gap-1 active:scale-95"
                        >
                          <Plus size={10} className="stroke-[3]" />
                          <span>{lang === 'kg' ? 'Кошуу' : lang === 'ru' ? 'Добавить' : 'Add'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 4: Service tip settings */}
          <div className="bg-white border border-gray-150 rounded-2xl p-5 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-charcoal-900 font-serif flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-clay-500 text-white flex items-center justify-center text-[10px] font-mono font-bold">4</span>
                <span>{texts.serviceTitle}</span>
              </h4>
              <p className="text-xs text-gray-500 font-light">{texts.serviceDesc}</p>
            </div>

            {/* Tip Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {([10, 15, 18, 20] as number[]).map((p) => {
                const isActive = !customTipActive && tipPercent === p;
                return (
                  <button
                    key={p}
                    onClick={() => {
                      setCustomTipActive(false);
                      setTipPercent(p);
                    }}
                    className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-clay-500 border-clay-500 text-white shadow-sm'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {p}%
                  </button>
                );
              })}

              {/* Custom Tip Input */}
              <button
                onClick={() => setCustomTipActive(true)}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition-all cursor-pointer ${
                  customTipActive
                    ? 'bg-clay-500 border-clay-500 text-white shadow-sm'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {texts.customTip}
              </button>

              {customTipActive && (
                <div className="flex items-center gap-1 border border-gray-200 bg-gray-50 p-1 rounded-xl animate-in slide-in-from-left-2 duration-150">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={customTipValue}
                    onChange={(e) => setCustomTipValue(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))}
                    className="w-12 text-center text-xs font-extrabold bg-transparent focus:outline-none border-b border-gray-300 py-0.5 text-charcoal-900"
                  />
                  <span className="text-xs font-bold text-gray-500 mr-1">%</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Bill Summary Receipt (5 columns) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-4">
          <div className="bg-charcoal-900 text-white rounded-3xl p-6 sm:p-8 border border-charcoal-850 shadow-xl space-y-6 relative overflow-hidden">
            {/* Visual traditional frame background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-clay-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="border-b border-white/10 pb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-clay-500/20 text-clay-400 flex items-center justify-center">
                  <Receipt size={16} />
                </div>
                <h4 className="font-serif font-black text-lg tracking-tight">
                  {texts.summaryTitle}
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded">
                8K ESTIMATE
              </span>
            </div>

            {/* Guest Summary Pill */}
            <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 text-xs">
              <span className="text-gray-400 font-light">{lang === 'kg' ? 'Орун бошотуу' : lang === 'ru' ? 'Планируется гостей' : 'Guests Attending'}</span>
              <span className="font-bold text-gold-400 flex items-center gap-1 font-serif">
                <Users size={12} />
                <span>{guests} {lang === 'kg' ? 'киши' : lang === 'ru' ? 'чел' : 'guests'}</span>
              </span>
            </div>

            {/* Dishes list items */}
            <div className="space-y-3.5 max-h-[180px] overflow-y-auto pr-1">
              {billDetails.itemsList.length > 0 ? (
                billDetails.itemsList.map((item) => (
                  <div key={item.id} className="flex justify-between items-start text-xs text-gray-300">
                    <div className="space-y-0.5 pr-4">
                      <span className="font-medium text-white block leading-tight">{item.name}</span>
                      <span className="text-[10px] font-mono text-gray-400 block">
                        {item.qty} × ${item.price}
                      </span>
                    </div>
                    <span className="font-mono text-gray-200 font-bold">${item.total}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 border border-dashed border-white/10 rounded-xl bg-white/[0.01]">
                  <Utensils size={20} className="text-gray-600 mx-auto mb-2" />
                  <p className="text-[11px] text-gray-400 font-light">{texts.emptyCart}</p>
                </div>
              )}
            </div>

            {/* Fee Breakdown */}
            <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
              {/* Food Subtotal */}
              <div className="flex justify-between text-gray-400">
                <span className="font-light">{texts.foodCost}</span>
                <span className="font-mono text-gray-200">${billDetails.foodTotal}</span>
              </div>

              {/* Yurt Reservation Fee */}
              <div className="flex justify-between text-gray-400">
                <span className="font-light">{texts.yurtCost}</span>
                <span className="font-mono text-gray-200">
                  {billDetails.yurtFee > 0 ? `$${billDetails.yurtFee}` : `$0`}
                </span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between text-gray-300 font-medium">
                <span className="font-light">{texts.subtotal}</span>
                <span className="font-mono text-white font-bold">${billDetails.subtotal}</span>
              </div>

              {/* Service/Tip */}
              <div className="flex justify-between text-gray-400">
                <span className="font-light">
                  {texts.serviceCharge} ({billDetails.activeTipPercent}%)
                </span>
                <span className="font-mono text-gray-200">${billDetails.serviceFee}</span>
              </div>

              {/* Taxes */}
              <div className="flex justify-between text-gray-400">
                <span className="font-light">{texts.salesTax}</span>
                <span className="font-mono text-gray-200">${billDetails.salesTax}</span>
              </div>
            </div>

            {/* Grand Total Counter (Animated feel) */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block leading-none">
                    {texts.grandTotal}
                  </span>
                  <span className="font-serif text-3xl font-black text-gold-400 mt-1 block tracking-tight font-black">
                    ${billDetails.grandTotal}
                  </span>
                </div>

                {/* Per person cost */}
                <div className="text-right border-l border-white/10 pl-5">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block leading-none">
                    {texts.perGuest}
                  </span>
                  <span className="font-serif text-xl font-black text-emerald-400 mt-1 block tracking-tight">
                    ${billDetails.perPerson}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Grid */}
            <div className="space-y-3 pt-2">
              {/* Consult Ayana (AI) about this custom plan */}
              <button
                onClick={handleConsultAyana}
                className="w-full py-3 px-4 bg-clay-500 hover:bg-clay-600 active:scale-98 rounded-xl text-xs font-black text-white flex items-center justify-center gap-2 border border-clay-400/20 transition-all cursor-pointer shadow-lg shadow-clay-900/10"
              >
                <Sparkles size={14} className="text-gold-300 fill-gold-300/10 animate-pulse" />
                <span>{texts.sendToAi}</span>
              </button>
              <p className="text-[10px] text-center text-gray-400 font-light italic">
                {texts.sendToAiDesc}
              </p>

              {/* Proceed to real booking form with these variables */}
              <button
                onClick={handleProceedToBooking}
                className="w-full py-3 px-4 bg-white hover:bg-gray-100 active:scale-98 rounded-xl text-xs font-black text-charcoal-900 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <Tent size={14} className="text-clay-500" />
                <span>{texts.bookNow}</span>
              </button>
              <p className="text-[10px] text-center text-gray-400 font-light italic">
                {texts.bookNowDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
