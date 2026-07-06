/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'kg' | 'ru';

export interface Translations {
  appName: string;
  appSubtitle: string;
  charlotteNc: string;
  home: string;
  menu: string;
  yurts: string;
  reservations: string;
  askAi: string;
  myBookings: string;
  
  // Hero
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  exploreMenu: string;
  reserveYurt: string;
  askAyana: string;
  ourSanctuary: string;
  nomadicHours: string;
  callSteppe: string;
  hoursVal: string;
  
  // Cultural teaser
  spiritTitle: string;
  spiritSubtitle: string;
  spiritText1: string;
  spiritText2: string;
  learnStories: string;
  trueFeltsTitle: string;
  trueFeltsDesc: string;
  handRolledTitle: string;
  handRolledDesc: string;
  nationalBeshTitle: string;
  nationalBeshDesc: string;
  
  // Menu Section
  menuTitle: string;
  menuSubtitle: string;
  entireFeast: string;
  startersTab: string;
  mainsTab: string;
  sweetsTab: string;
  beveragesTab: string;
  culturalStory: string;
  culturalSignificance: string;
  keyIngredients: string;
  traditionalServing: string;
  vegetarianBadge: string;
  glutenFreeBadge: string;
  traditionalRecipe: string;
  close: string;
  askAboutThis: string;
  
  // Yurts Section
  yurtTitle: string;
  yurtSubtitle: string;
  yurtTitleBold: string;
  includedTitle: string;
  depositLabel: string;
  free: string;
  bookStandard: string;
  bookBooth: string;
  bookRoyal: string;
  
  // Reservations Form
  reserveTitle: string;
  reserveSubtitle: string;
  formSuccessTitle: string;
  formSuccessSubtitle: string;
  bookingCode: string;
  dateLabel: string;
  timeLabel: string;
  guestsLabel: string;
  spaceLabel: string;
  hostNote: string;
  successClosingText: string;
  bookAnother: string;
  whatToExpect: string;
  expectTitle1: string;
  expectDesc1: string;
  expectTitle2: string;
  expectDesc2: string;
  expectTitle3: string;
  expectDesc3: string;
  selectedArrangement: string;
  depositDisclaimer: string;
  labelName: string;
  labelPhone: string;
  labelEmail: string;
  labelDate: string;
  labelTime: string;
  labelGuests: string;
  labelArrangement: string;
  labelSpecialRequests: string;
  placeholderName: string;
  placeholderPhone: string;
  placeholderEmail: string;
  placeholderSelectTime: string;
  placeholderSpecial: string;
  btnConfirm: string;
  btnSubmitting: string;
  travelersCount: string;
  
  // Chat / AI Guide
  chatWelcome: string;
  hostTitle: string;
  activeStatus: string;
  chatPlaceholder: string;
  resetChat: string;
  aiHostTitle: string;
  aiModelName: string;
  aiTeaLoading: string;
  prompt1: string;
  prompt2: string;
  prompt3: string;
  prompt4: string;
  prompt5: string;
  
  // Modal bookings
  steppeRes: string;
  noRes: string;
  noResDesc: string;
  releaseBtn: string;
  doneBtn: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: "Son-Kul Cuisine",
    appSubtitle: "Kyrgyz nomadic kitchen",
    charlotteNc: "Charlotte, NC",
    home: "Home",
    menu: "Menu",
    yurts: "Yurt Pavilions",
    reservations: "Reservations",
    askAi: "Ask Ayana (AI)",
    myBookings: "My Yurt Bookings",
    
    heroBadge: "The Carolinas' First Authentic Kyrgyz Culinary Experience",
    heroTitle: "Son-Kul Kyrgyz Cuisine",
    heroSubtitle: "Embark on a culinary expedition to the alpine valleys of the Ala-Too mountains. Savor the legendary richness of slow-simmered Besh-Barmak, hand-pleated Manty, and fresh hot Boorsok inside our traditional felt yurt pavilions.",
    exploreMenu: "Explore Nomadic Menu",
    reserveYurt: "Reserve a Yurt Experience",
    askAyana: "Ask Ayana (AI Guide)",
    ourSanctuary: "Our Sanctuary",
    nomadicHours: "Nomadic Hours",
    callSteppe: "Call the Steppe",
    hoursVal: "Tue – Sun: 4:30 PM – 10:00 PM",
    
    spiritTitle: "The Spirit of Nomads",
    spiritSubtitle: "With a guest comes blessing.",
    spiritText1: "For centuries, the herders of the Central Asian steppe navigated high mountain passes, herding sheep and horses across seasonal pastures (jailoos). To survive the brutal alpine elements, hospitality was elevated from a polite custom into a sacred law.",
    spiritText2: "At Son-Kul, we carry this sacred spark of welcoming right here to Charlotte, NC. Taste authentic handmade Beshbarmak and pillowy steamed Manty, crafted by native hearth keepers, served with hot samovar tea under the authentic felt ribs of a real yurt.",
    learnStories: "Learn our stories from Ayana (AI Guide)",
    trueFeltsTitle: "True Felts",
    trueFeltsDesc: "Insulated with authentic sheep wool felt from Kyrgyzstan.",
    handRolledTitle: "Hand-rolled",
    handRolledDesc: "Noodles and dumpling dough rolled daily by hand.",
    nationalBeshTitle: "National Beshbarmak",
    nationalBeshDesc: "Charlotte's first time offering the authentic legendary five-finger feast.",
    
    menuTitle: "The Nomadic Table",
    menuSubtitle: "Our culinary selections honor thousands of years of Central Asian herding traditions. Each dish is hand-prepared with fresh, high-quality local meats, organic vegetables, and imported mountain spices.",
    entireFeast: "Entire Feast",
    startersTab: "Nomadic Starters & Soups",
    mainsTab: "Hearty Mains",
    sweetsTab: "Nomadic Sweets",
    beveragesTab: "Traditional Drinks",
    culturalStory: "Cultural Story & Ingredients",
    culturalSignificance: "Nomadic Cultural Significance",
    keyIngredients: "Key Ingredients",
    traditionalServing: "Traditional Serving",
    vegetarianBadge: "Vegetarian Friendly",
    glutenFreeBadge: "Gluten-Free Option Available",
    traditionalRecipe: "Traditional Recipe",
    close: "Close",
    askAboutThis: "Ask Ayana About This",
    
    yurtTitle: "Nomadic Architecture",
    yurtSubtitle: "The Yurt Pavilions",
    yurtTitleBold: "Боз Үй",
    includedTitle: "What is Included:",
    depositLabel: "Reservation Deposit",
    free: "Free",
    bookStandard: "Book Standard Table",
    bookBooth: "Book Yurt Booth",
    bookRoyal: "Book Royal Yurt",
    
    reserveTitle: "Secure Your Table or Yurt",
    reserveSubtitle: "Join us under the canvas for a dining experience like no other. Due to limited yurt counts, we highly recommend booking 2–3 days in advance.",
    formSuccessTitle: "Kosh Kelinizder!",
    formSuccessSubtitle: "Your Reservation is Securely Confirmed!",
    bookingCode: "Reservation Code",
    dateLabel: "Date",
    timeLabel: "Time",
    guestsLabel: "Guests Count",
    spaceLabel: "Space Reserved",
    hostNote: "Host note",
    successClosingText: "Ayana and our hearth keepers are preparing the charcoal, rolling the Boorsok dough, and slow-braising the mutton broth. We look forward to receiving you in our pavilion!",
    bookAnother: "Book Another Reservation",
    whatToExpect: "What to Expect at Son-Kul",
    expectTitle1: "Traditional Tea Ceremony",
    expectDesc1: "We start each sitting with hot samovar tea poured into traditional handleless cups (pialas). It keeps the spirit warm and conversational.",
    expectTitle2: "The Five Fingers",
    expectDesc2: "Nomads traditionally eat Beshbarmak directly with their hands. Feel free to follow custom, though modern utensils are always available!",
    expectTitle3: "Felt Insulation",
    expectDesc3: "Our private yurts are lined with real pressed wool and mountain felt, keeping you perfectly insulated in Charlotte’s weather.",
    selectedArrangement: "Selected Arrangement:",
    depositDisclaimer: "* A refundable reservation deposit will be requested on-site to secure the yurt setup.",
    labelName: "Your Name",
    labelPhone: "Phone Number",
    labelEmail: "Email Address",
    labelDate: "Preferred Date",
    labelTime: "Seating Time",
    labelGuests: "Guests Count",
    labelArrangement: "Arrangement Selection",
    labelSpecialRequests: "Special Dietary or Seating Notes (Optional)",
    placeholderName: "e.g. Ulan Toksobaev",
    placeholderPhone: "e.g. (704) 555-0199",
    placeholderEmail: "e.g. ulan@steppe.com",
    placeholderSelectTime: "Select Time",
    placeholderSpecial: "e.g. Vegetarian/pumpkin preference for Manty, celebrates a birthday...",
    btnConfirm: "Confirm Reservation Now",
    btnSubmitting: "Preparing Nomadic Welcome...",
    travelersCount: "travelers",
    
    chatWelcome: "Salamat syzby! (Hello and peace be with you!) 🌸 I am Ayana, your host and storyteller here at Son-Kul Kyrgyz Cuisine. Step inside our warm yurt and let the aroma of hot tea and fresh griddled Kattama welcome you. How can I guide your journey across the nomadic pastures of Kyrgyz food today?",
    hostTitle: "Ayana (Аяна)",
    activeStatus: "At the Pavilion Hearth",
    chatPlaceholder: "Ask Ayana about Beshbarmak ingredients, stories...",
    resetChat: "Reset Host Conversation",
    aiHostTitle: "AI Host Companion",
    aiModelName: "Powered by Gemini 3.5",
    aiTeaLoading: "Ayana is pouring fresh tea...",
    prompt1: "Tell me about Besh-Barmak",
    prompt2: "What is Boorsok & Kaymak?",
    prompt3: "How do you steam traditional Manty?",
    prompt4: "What are your gluten-free options?",
    prompt5: "Tell me about the Royal Khan Yurt",
    
    steppeRes: "Your Steppe Reservations",
    noRes: "No active yurt reservations found.",
    noResDesc: "Secure a standard table or a VIP Royal Khan Yurt in the reservations panel to get started!",
    releaseBtn: "Release",
    doneBtn: "Done"
  },
  kg: {
    appName: "Соң-Көл Ашканасы",
    appSubtitle: "Кыргыз көчмөн ашканасы",
    charlotteNc: "Шарлотт шаары, Түндүк Каролина",
    home: "Башкы бет",
    menu: "Меню",
    yurts: "Боз Үйлөр",
    reservations: "Орундарды ээлөө",
    askAi: "Аянадан суроо (AI)",
    myBookings: "Менин боз үйлөрүм",
    
    heroBadge: "Каролина аймагындагы эң алгачкы чыныгы кыргыз улуттук ашканасы",
    heroTitle: "Соң-Көл Кыргыз Ашканасы",
    heroSubtitle: "Ала-Тоонун бийик тоолуу өрөөндөрүнө кулинардык саякатка аттаныңыз. Биздин салттуу кийиз боз үйлөрүбүздүн ичинде жай отуруп, колго кесилген улуттук Беш-Бармактын, бууга бышкан даамдуу Мантынын жана ысык Борсоктун даамын татыңыз.",
    exploreMenu: "Көчмөн менюсун көрүү",
    reserveYurt: "Боз үйгө орун ээлөө",
    askAyana: "Аянадан сураңыз (AI жол көрсөтүүчү)",
    ourSanctuary: "Биздин дарек",
    nomadicHours: "Иштөө убактысы",
    callSteppe: "Бизге чалыңыз",
    hoursVal: "Шейшемби – Жекшемби: 16:30 - 22:00",
    
    spiritTitle: "Көчмөндөрдүн руху",
    spiritSubtitle: "Конок келсе кут келет.",
    spiritText1: "Кылымдар бою Борбордук Азиянын көчмөн эли бийик тоо ашууларын ашып, жайлоолордо мал багып келишкен. Катаал тоо климатында аман калуу үчүн меймандостук жөн гана сый-урмат эмес, ыйык мыйзамга айланган.",
    spiritText2: "«Соң-Көл» ашканасында биз бул улуу меймандостуктун отун Шарлотт шаарына алып келдик. Сиздерди чыныгы кыргыз боз үйүнүн ичинде, ысык самоор чайы жана кыргыздын улуттук кол өнөрчүлөрү даярдаган Беш-Бармак жана Манты менен тосуп алууга кубанычтабыз.",
    learnStories: "Аянадан көчмөн каада-салттары жөнүндө сураңыз (AI жол көрсөтүүчү)",
    trueFeltsTitle: "Чыныгы кийиз",
    trueFeltsDesc: "Кыргызстандан атайын алынып келинген таза кой жүндөн жасалган кийиз.",
    handRolledTitle: "Колдон жасалган",
    handRolledDesc: "Беш-бармактын кесмеси жана мантынын камыры күн сайын кол менен жуурулуп жайылат.",
    nationalBeshTitle: "Улуттук Беш-Бармак",
    nationalBeshDesc: "Шарлотт шаарындагы эң алгачкы чыныгы беш манжа менен жеген улуттук сый тамак.",
    
    menuTitle: "Көчмөн дасторкону",
    menuSubtitle: "Биздин меню миңдеген жылдык Борбордук Азия мал чарбачылык жана көчмөн каада-салттарын чагылдырат. Ар бир тамак таза жергиликтүү эттен, органикалык жашылчалардан жана тоо чөптөрүнөн даярдалат.",
    entireFeast: "Баардык тамактар",
    startersTab: "Жеңил тамактар жана Шорполор",
    mainsTab: "Ысык тамактар",
    sweetsTab: "Таттуулар",
    beveragesTab: "Суусундуктар",
    culturalStory: "Салттуу тарыхы жана Курамы",
    culturalSignificance: "Көчмөн маданиятындагы мааниси",
    keyIngredients: "Негизги курамы",
    traditionalServing: "Салттуу сунушталышы",
    vegetarianBadge: "Вегетариандарга ылайыктуу",
    glutenFreeBadge: "Глютенсиз даярдоо мүмкүнчүлүгү бар",
    traditionalRecipe: "Улуттук Рецепт",
    close: "Жабуу",
    askAboutThis: "Аянадан ушул тамак жөнүндө суроо",
    
    yurtTitle: "Көчмөн архитектурасы",
    yurtSubtitle: "Салттуу Боз Үйлөр",
    yurtTitleBold: "Боз Үй",
    includedTitle: "Ичине эмнелер кирет:",
    depositLabel: "Орун ээлөө акысы",
    free: "Акысыз",
    bookStandard: "Кадимки үстөлгө ээлөө",
    bookBooth: "Чакан боз үйгө ээлөө",
    bookRoyal: "Хан боз үйүн ээлөө",
    
    reserveTitle: "Дасторкон же Боз үй тандаңыз",
    reserveSubtitle: "Боз үйдүн ичинде эстен кеткис кечти өткөрүңүз. Боз үйлөрдүн саны чектелүү болгондуктан, орундарды 2-3 күн алдын ала ээлөөнү сунуштайбыз.",
    formSuccessTitle: "Кош келиңиздер!",
    formSuccessSubtitle: "Сиздин орунуңуз ийгиликтүү ээленди!",
    bookingCode: "Ээлөө коду",
    dateLabel: "Күнү",
    timeLabel: "Убактысы",
    guestsLabel: "Коноктордун саны",
    spaceLabel: "Тандалган орун",
    hostNote: "Коноктун эскертүүсү",
    successClosingText: "Аяна жана биздин ашпозчулар көмүрдү жагып, борсоктун камырын жууруп, этти асып жатышат. Сизди кубаныч менен күтөбүз!",
    bookAnother: "Дагы орун ээлөө",
    whatToExpect: "Соң-Көлдөн эмнелерди күтүүгө болот",
    expectTitle1: "Салттуу Чай Куюу усулу",
    expectDesc1: "Ар бир мейманды пиалаларга чала куюлган самоор чайы менен тосуп алабыз. Бул чайдын муздап калбоосу жана жылуу маектин уланышы үчүн жасалат.",
    expectTitle2: "Беш Колдоп Жеген Сый Тамак",
    expectDesc2: "Беш-Бармакты коноктор салт боюнча кол менен жешет. Кааласаңыз вилка сунушталат, бирок кол менен жеп көрүү — өзүнчө бир керемет кубулуш!",
    expectTitle3: "Кийиздин Жылуулугу",
    expectDesc3: "Биздин боз үйлөр Шарлоттун аба ырайына карабай, ичинде сырткы сууктан коргоп, коопсуз жылуулукту сактап турган таза кой жүнүнөн жасалган.",
    selectedArrangement: "Тандалган орун курамы:",
    depositDisclaimer: "* Боз үйдү даярдоо үчүн орун ээлөө кепилдик акысы кабыл алынат.",
    labelName: "Сиздин Атыңыз",
    labelPhone: "Телефон Номериңиз",
    labelEmail: "Электрондук почтаңыз",
    labelDate: "Тандалган Күнү",
    labelTime: "Тандалган Сааты",
    labelGuests: "Коноктордун Саны",
    labelArrangement: "Орундун түрүн тандоо",
    labelSpecialRequests: "Диеталык же атайын эскертүүлөр (Милдеттүү эмес)",
    placeholderName: "Мисалы: Улан Токсобаев",
    placeholderPhone: "Мисалы: (704) 555-0199",
    placeholderEmail: "Мисалы: ulan@steppe.com",
    placeholderSelectTime: "Убакытты тандаңыз",
    placeholderSpecial: "Мисалы: Мантынын ичине ашкабак кошууну каалайбыз, же туулган күн белгилейбиз...",
    btnConfirm: "Азыр орун ээлөө",
    btnSubmitting: "Мейман тосууга даярдык...",
    travelersCount: "адам",
    
    chatWelcome: "Саламатсызбы! 🌸 Мен Аяна, сиздин жол көрсөтүүчүңүз жана маектешиңиз болом. Жылуу боз үйүбүзгө кириңиз, ысык чайдан ичип, борсоктун даамын татыңыз. Көчмөн кыргыз ашканасы тууралуу сизге эмне айтып берейин?",
    hostTitle: "Аяна",
    activeStatus: "Боз үйдүн очогунда",
    chatPlaceholder: "Беш-бармактын курамы, боз үйдүн тарыхы жөнүндө сураңыз...",
    resetChat: "Маекти жаңылоо",
    aiHostTitle: "AI Жол көрсөтүүчү",
    aiModelName: "Gemini 3.5 негизинде иштейт",
    aiTeaLoading: "Аяна самоордон чай куюп жатат...",
    prompt1: "Мага Беш-Бармак жөнүндө айтып бериңизчи",
    prompt2: "Борсок менен Каймак деген эмне?",
    prompt3: "Салттуу Манты кандай бышырылат?",
    prompt4: "Вегетариандык же глютенсиз тамактар барбы?",
    prompt5: "Хан Боз Үйү жөнүндө кененирээк айтып бериңиз",
    
    steppeRes: "Сиздин Ээлеген Орундарыңыз",
    noRes: "Учурда ээленген орундар табылган жок.",
    noResDesc: "Баштоо үчүн кадимки үстөл же Хан Боз Үйүнө орун ээлеп көрүңүз!",
    releaseBtn: "Бошотуу",
    doneBtn: "Даяр"
  },
  ru: {
    appName: "Кухня Сон-Куль",
    appSubtitle: "Кыргызская кочевая кухня",
    charlotteNc: "Шарлотт, Северная Каролина",
    home: "Главная",
    menu: "Меню",
    yurts: "Юрты-Павильоны",
    reservations: "Бронь столов",
    askAi: "Спросить Аяну (AI)",
    myBookings: "Мои бронирования",
    
    heroBadge: "Первый ресторан аутентичной кыргызской кухни в Каролине",
    heroTitle: "Кыргызская Кухня Сон-Куль",
    heroSubtitle: "Отправьтесь в гастрономическую экспедицию к высокогорным долинам гор Ала-Too. Отведайте легендарный домашний Беш-Бармак, сочные манты на пару и горячие боорсоки в наших традиционных войлочных юртах.",
    exploreMenu: "Посмотреть Меню Кочевников",
    reserveYurt: "Забронировать Юрту",
    askAyana: "Спросить Аяну (AI-гид)",
    ourSanctuary: "Наш адрес",
    nomadicHours: "Время работы",
    callSteppe: "Связаться со степью",
    hoursVal: "Вт – Вс: 16:30 - 22:00",
    
    spiritTitle: "Дух Кочевников",
    spiritSubtitle: "С гостем приходит благодать.",
    spiritText1: "Веками пастухи среднеазиатских степей перегоняли стада через высокие горные перевалы на летние пастбища (джайлоо). В суровых условиях гор гостеприимство превратилось из вежливости в священный закон.",
    spiritText2: "В ресторане «Сон-Куль» мы принесли этот теплый очаг гостеприимства в Шарлотт, Северная Каролина. Попробуйте настоящий ручной Бешбармак и нежные манты, приготовленные нашими мастерами, со свежим чаем из самовара под войлочным куполом настоящей юрты.",
    learnStories: "Узнать наши легенды у Аяны (AI-гид)",
    trueFeltsTitle: "Настоящий войлок",
    trueFeltsDesc: "Юрты утеплены натуральным овечьим войлоком, привезенным из Кыргызстана.",
    handRolledTitle: "Ручная работа",
    handRolledDesc: "Тесто для лапши и мантов раскатывается вручную нашими мастерами каждое утро.",
    nationalBeshTitle: "Национальный Беш-Бармак",
    nationalBeshDesc: "Впервые в Шарлотт — легендарное традиционное блюдо, которое принято есть руками.",
    
    menuTitle: "Стол Кочевника",
    menuSubtitle: "Наше меню отражает тысячелетнее наследие кочевой культуры Центральной Азии. Каждое блюдо готовится из отборного местного мяса, органических овощей и ароматных горных специй.",
    entireFeast: "Весь Дастархан",
    startersTab: "Закуски и Супы кочевников",
    mainsTab: "Горячие Блюда",
    sweetsTab: "Сладости кочевников",
    beveragesTab: "Традиционные напитки",
    culturalStory: "История блюда и Состав",
    culturalSignificance: "Значение в культуре кочевников",
    keyIngredients: "Основные ингредиенты",
    traditionalServing: "Традиционная подача",
    vegetarianBadge: "Подходит для вегетарианцев",
    glutenFreeBadge: "Возможно приготовить без глютена",
    traditionalRecipe: "Традиционный Рецепт",
    close: "Закрыть",
    askAboutThis: "Спросить Аяну об этом блюде",
    
    yurtTitle: "Архитектура кочевников",
    yurtSubtitle: "Наши Юрты-Павильоны",
    yurtTitleBold: "Боз Үй",
    includedTitle: "Что включено:",
    depositLabel: "Залог бронирования",
    free: "Бесплатно",
    bookStandard: "Забронировать обычный стол",
    bookBooth: "Забронировать юрту-кабинку",
    bookRoyal: "Забронировать Ханскую юрту",
    
    reserveTitle: "Забронировать стол или юрту",
    reserveSubtitle: "Проведите незабываемый вечер под куполом юрты. В связи с ограниченным количеством юрт, мы рекомендуем бронировать за 2–3 дня.",
    formSuccessTitle: "Кош Келиниздер!",
    formSuccessSubtitle: "Ваше бронирование успешно подтверждено!",
    bookingCode: "Код бронирования",
    dateLabel: "Дата",
    timeLabel: "Время",
    guestsLabel: "Количество гостей",
    spaceLabel: "Забронировано",
    hostNote: "Заметка для хозяев",
    successClosingText: "Аяна и хранители нашего очага уже разводят березовые угли, катают тесто для боорсоков и томят наваристый бульон. С нетерпением ждем вас в гости!",
    bookAnother: "Забронировать еще раз",
    whatToExpect: "Чего ожидать в Сон-Куле",
    expectTitle1: "Традиционное чаепитие",
    expectDesc1: "Каждое застолье мы начинаем с горячего чая из самовара, наливаемого в небольшие пиалы без ручек. Это позволяет чаю оставаться горячим и располагает к беседе.",
    expectTitle2: "Традиция пяти пальцев",
    expectDesc2: "Беш-Бармак кочевники традиционно едят руками (буквально переводится как «пять пальцев»). Попробуйте этот обычай, хотя приборы всегда наготове!",
    expectTitle3: "Тепло натурального войлока",
    expectDesc3: "Наши юрты покрыты натуральным прессованным войлоком из Кыргызстана, который отлично удерживает тепло и создает уютную атмосферу в любую погоду.",
    selectedArrangement: "Выбранный вариант:",
    depositDisclaimer: "* Для гарантии подготовки юрты на месте взимается возвратный залог бронирования.",
    labelName: "Ваше Имя",
    labelPhone: "Номер Телефона",
    labelEmail: "Адрес Электронной Почты",
    labelDate: "Предпочитаемая Дата",
    labelTime: "Время ужина",
    labelGuests: "Количество гостей",
    labelArrangement: "Выбор павильона",
    labelSpecialRequests: "Диетические предпочтения или пожелания (Необязательно)",
    placeholderName: "Например: Улан Токсобаев",
    placeholderPhone: "Например: (704) 555-0199",
    placeholderEmail: "Например: ulan@steppe.com",
    placeholderSelectTime: "Выберите время",
    placeholderSpecial: "Например: Вегетарианские манты с ашкабаком (тыквой), детский стульчик, празднуем день рождения...",
    btnConfirm: "Подтвердить бронирование",
    btnSubmitting: "Готовим кочевой прием...",
    travelersCount: "чел.",
    
    chatWelcome: "Саламатсызбы! (Здравствуйте!) 🌸 Меня зовут Аяна, я хозяйка и хранительница историй в «Сон-Куль». Проходите в нашу теплую юрту, угощайтесь горячим чаем с ароматной каттамой. Какую историю о кыргызской кочевой кухне вам рассказать сегодня?",
    hostTitle: "Аяна",
    activeStatus: "У теплого очага",
    chatPlaceholder: "Спросите Аяну о секретах Беш-Бармака, войлочных юрт...",
    resetChat: "Сбросить историю беседы",
    aiHostTitle: "ИИ-помощник Аяна",
    aiModelName: "На базе Gemini 3.5",
    aiTeaLoading: "Аяна наливает свежий чай...",
    prompt1: "Расскажите про Беш-Бармак",
    prompt2: "Что такое боорсоки и каймак?",
    prompt3: "Как готовятся традиционные манты?",
    prompt4: "Какие есть вегетарианские блюда?",
    prompt5: "Расскажите про Королевскую Ханскую юрту",
    
    steppeRes: "Ваши бронирования в Сон-Куле",
    noRes: "У вас пока нет активных бронирований.",
    noResDesc: "Забронируйте обычный столик или Ханскую юрту в форме бронирования, чтобы начать!",
    releaseBtn: "Отменить",
    doneBtn: "Готово"
  }
};
