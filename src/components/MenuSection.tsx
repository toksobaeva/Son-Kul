/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { Sparkles, Soup, Utensils, Award, Info, X, Coffee, ChefHat } from 'lucide-react';
import { Language, TRANSLATIONS } from '../translations';

interface MenuSectionProps {
  onSelectDishForChat: (dishName: string) => void;
  lang: Language;
}

export default function MenuSection({ onSelectDishForChat, lang }: MenuSectionProps) {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<'all' | 'starters' | 'mains' | 'desserts' | 'beverages'>('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: t.entireFeast, icon: <ChefHat size={16} /> },
    { id: 'starters', label: t.startersTab, icon: <Soup size={16} /> },
    { id: 'mains', label: t.mainsTab, icon: <Utensils size={16} /> },
    { id: 'desserts', label: t.sweetsTab, icon: <Award size={16} /> },
    { id: 'beverages', label: t.beveragesTab, icon: <Coffee size={16} /> },
  ];

  // Helper function to dynamically translate menu item attributes on the fly
  const getLocalizedMenuItem = (item: MenuItem) => {
    switch (item.id) {
      case 'boorsok':
        return {
          name: lang === 'kg' ? 'Боорсок' : lang === 'ru' ? 'Боорсоки' : 'Boorsok',
          description: lang === 'kg' 
            ? 'Абадай ачыган камырдан чарчы кесилип, кызып турган майга чакмак бышырылган ысык борсоктор. Бал жана каймак менен берилет.' 
            : lang === 'ru' 
            ? 'Золотистые полые подушечки из дрожжевого теста. Подаются горячими с каймаком (густыми сливками) и диким горным медом.' 
            : 'Golden, hollow-fried yeast dough pillows. Served hot with Kaymak (clotted cream) and wildflower mountain honey. Smells like home.',
          culturalNote: lang === 'kg'
            ? 'Борсок — ар бир кыргыз үй-бүлөсүнүн кубанычынын жана салтанатынын символу. Анын май жыты ата-бабалардын рухуна бата катары жетет.'
            : lang === 'ru'
            ? 'Боорсок — символ любого кыргызского торжества. Считается, что аромат жарящегося теста доносит благословение до духов предков.'
            : 'Boorsok is the universal symbol of Kyrgyz celebration. The aroma of frying dough is believed to carry blessings to the spirits of ancestors.',
          servingSuggestion: lang === 'kg'
            ? 'Ысык кезинде кол менен алып, бал кошулган жаңы каймакка малып жеш керек.'
            : lang === 'ru'
            ? 'Едят горячими руками, обмакивая в свежий каймак и горный мед.'
            : 'Eat hot with your hands, dipped in fresh clotted Kaymak and wildflower honey.',
          ingredients: lang === 'kg'
            ? ['Таза ун', 'Ачыткы', 'Сүт', 'Каймак', 'Тоо балы']
            : lang === 'ru'
            ? ['Органическая мука', 'Дрожжи', 'Молоко', 'Каймак', 'Горный мед']
            : ['Organic Flour', 'Yeast', 'Milk', 'Kaymak', 'Mountain Honey'],
          categoryLabel: lang === 'kg' ? 'Жеңил тамак' : lang === 'ru' ? 'Закуска' : 'Starter'
        };
      case 'kattama':
        return {
          name: lang === 'kg' ? 'Каттама' : lang === 'ru' ? 'Каттама' : 'Kattama',
          description: lang === 'kg' 
            ? 'Кабат-кабат болуп майланып жука жайылып, көмөч казанга бышырылган даамдуу каттама. Чай менен сонун кетет.' 
            : lang === 'ru' 
            ? 'Слоеный масляный хлеб с хрустящей корочкой и нежным мякишем. Идеально сочетается с горячим чаем.' 
            : 'Layered flaky buttery flatbread. Crispy outer layer, soft inside. Best enjoyed with hot tea.',
          culturalNote: lang === 'kg'
            ? 'Каттама — кыргыз дасторконундагы конокту сыйлоонун жана улуу ынтымактын символу.'
            : lang === 'ru'
            ? 'Каттама символизирует прочность семейных связей и слои глубокого уважения в кыргызском доме.'
            : 'Kattama represents unity and layer-upon-layer of familial respect in Kyrgyz hearths.',
          servingSuggestion: lang === 'kg'
            ? 'Кол менен бөлүп, ысык чай менен бирге жеңиз.'
            : lang === 'ru'
            ? 'Разламывают руками на кусочки и едят теплыми с черным чаем.'
            : 'Tear off pieces and enjoy warm alongside samovar black tea.',
          ingredients: lang === 'kg'
            ? ['Ун', 'Сары май', 'Деңиз тузу']
            : lang === 'ru'
            ? ['Пшеничная мука', 'Топленое масло', 'Морская соль']
            : ['Wheat Flour', 'Clarified Butter', 'Sea Salt'],
          categoryLabel: lang === 'kg' ? 'Жеңил тамак' : lang === 'ru' ? 'Закуска' : 'Starter'
        };
      case 'samusa':
        return {
          name: lang === 'kg' ? 'Тандыр Самсы' : lang === 'ru' ? 'Тандырная Самса' : 'Tandoor Samusa',
          description: lang === 'kg' 
            ? 'Тандырга бышырылып, ичине кол менен тууралган кой, уй эти жана пияз салынган, сырты кытырак каттама самсылар.' 
            : lang === 'ru' 
            ? 'Треугольные слоеные пирожки из тандыра с начинкой из рубленой баранины, говядины, лука и специй. Подаются с томатным соусом лазджан.' 
            : 'Flaky puff pastry triangles baked in a hot clay oven, filled with hand-chopped spiced lamb, beef, and onions. Served with mild tomato-herb \'lazjan\' dip.',
          culturalNote: lang === 'kg'
            ? 'Салттуу самсы тандырдын ичиндеги ысык табында гана ширеси сыртка чыкпай, сонун бышат.'
            : lang === 'ru'
            ? 'Традиционная самса требует сильного жара глиняной печи (тандыра), чтобы запечатать мясные соки внутри.'
            : 'Traditional samusas require rapid, intense heat from clay ovens (tandoor) to seal the rich meat juices.',
          servingSuggestion: lang === 'kg'
            ? 'Абайлап тиштеңиз! Ичиндеги ширеси өтө ысык.'
            : lang === 'ru'
            ? 'Осторожно при первом укусе! Внутри находится очень горячий бульон.'
            : 'Careful on the first bite! The broth inside is steaming hot.',
          ingredients: lang === 'kg'
            ? ['Кой эти', 'Уй эти', 'Пияз', 'Атайын татымалдар', 'Камыр']
            : lang === 'ru'
            ? ['Баранина', 'Говядина', 'Лук', 'Специи', 'Слоеное тесто']
            : ['Lamb', 'Beef', 'Onions', 'Spices', 'Flaky Pastry'],
          categoryLabel: lang === 'kg' ? 'Жеңил тамак' : lang === 'ru' ? 'Закуска' : 'Starter'
        };
      case 'shorpo':
        return {
          name: lang === 'kg' ? 'Тоо Шорпосу' : lang === 'ru' ? 'Горное Шорпо' : 'Mountain Shorpo',
          description: lang === 'kg' 
            ? 'Койдун этинен жай кайнатылып, сабиз, бүтүн картошка жана жаңы чөптөр кошулган тоюмдуу, дарылык касиети бар шорпо.' 
            : lang === 'ru' 
            ? 'Наваристый бульон медленного томления на бараньей голени с морковью, цельным картофелем и зеленью. Восстанавливает силы.' 
            : 'Slow-simmered rich lamb shank soup with carrots, whole potatoes, and herbs. Gluten-Free. Deeply restorative.',
          culturalNote: lang === 'kg'
            ? 'Шорпо — алыстан келген конокко күч-кубат берүүчү, суук тийгенде айыктыруучу улуу тоо суусундугу.'
            : lang === 'ru'
            ? 'Шорпо подают дорогим гостям и путникам после долгой дороги для восстановления сил и укрепления здоровья.'
            : 'Shorpo is served to honored elders and travelers to restore warmth, energy, and strength after long journeys.',
          servingSuggestion: lang === 'kg'
            ? 'Алтын түстөгү тунук шорпону чыныдан ууртап, артынан жумшак бышкан этти жеңиз.'
            : lang === 'ru'
            ? 'Золотистый прозрачный бульон пьют прямо из пиалы, закусывая нежным мясом.'
            : 'Sip the golden clear broth directly from the bowl, alternating with tender meat.',
          ingredients: lang === 'kg'
            ? ['Койдун жилиги', 'Картошка', 'Сабиз', 'Укроп', 'Тоо татымалдары']
            : lang === 'ru'
            ? ['Баранья голень', 'Картофель', 'Морковь', 'Свежий укроп', 'Специи кочевников']
            : ['Lamb Shank', 'Potatoes', 'Carrots', 'Fresh Dill', 'Steppe Spices'],
          categoryLabel: lang === 'kg' ? 'Шорпо' : lang === 'ru' ? 'Суп' : 'Soup'
        };
      case 'beshbarmak':
        return {
          name: lang === 'kg' ? 'Беш-Бармак' : lang === 'ru' ? 'Бешбармак' : 'Traditional Besh-Barmak',
          description: lang === 'kg' 
            ? 'Кыргыздын башкы улуттук сый тамагы. Жука кесилген кесмеге кол менен майда тууралган жумшак кой жана уй эти кошулуп, үстүнө ысык чык (пияз кара калемпир кошулган сорпо) куюлат.' 
            : lang === 'ru' 
            ? 'Гордость кыргызского дастархана. Домашняя тонкая лапша с мелко рубленым томленым мясом ягненка и говядины, политая густым соусом чик (лук на мясном бульоне с черным перцем).' 
            : 'The pride of Kyrgyz cuisine. Hand-kneaded flat noodles topped with ultra-tender, slow-simmered beef and lamb, dressed in "Chyk" (savory meat broth reduction with onion and fresh black pepper). Accompanied by "Akkor" broth for sipping. Eaten traditionally with five fingers!',
          culturalNote: lang === 'kg'
            ? 'Беш-Бармак — «беш манжа» дегенди билдирет. Көчмөндөр бул сый тамакты ынтымактын белгиси катары кол менен жешкен.'
            : lang === 'ru'
            ? 'Бешбармак переводится как «пять пальцев», так как кочевники ели его руками, символизируя общую трапезу и доверие.'
            : 'Beshbarmak translates literally to "Five Fingers" because nomads ate this shared dish directly with their hands, showing communal trust.',
          servingSuggestion: lang === 'kg'
            ? 'Улуттук салт боюнча беш колдоп жеп, жанындагы ысык ак сорпону чыныдан ууртаңыз.'
            : lang === 'ru'
            ? 'Едят руками, запивая наваристым бульоном ак-сорпо из отдельной пиалы.'
            : 'Eat traditionally with your hands, and sip the accompanying Akkor meat broth from a separate cup.',
          ingredients: lang === 'kg'
            ? ['Колго кесилген кесме', 'Томтолгон кой жана уй эти', 'Пияз', 'Кара калемпир', 'Даамдуу сорпо']
            : lang === 'ru'
            ? ['Домашняя яичная лапша', 'Томленая баранина', 'Говядина', 'Лук', 'Черный перчик']
            : ['Handmade Egg Noodles', 'Slow-cooked Lamb & Beef', 'Onions', 'Black Pepper', 'Savory Broth'],
          categoryLabel: lang === 'kg' ? 'Башкы тамак' : lang === 'ru' ? 'Основное' : 'Main'
        };
      case 'manty':
        return {
          name: lang === 'kg' ? 'Кыргыз Мантысы' : lang === 'ru' ? 'Кыргызские Манты' : 'Steamed Kyrgyz Manty',
          description: lang === 'kg' 
            ? 'Камыры колго жайылып, ичине майда тууралган уй эти, пияз жана ширелүү ашкабак кошулуп, бууга бышырылган улуттук манты.' 
            : lang === 'ru' 
            ? 'Приготовленные на пару манты ручной лепки с сочной начинкой из говядины, лука и тыквы. Подаются со сметаной, укропом и острым соусом.' 
            : 'Hand-pleated steamed dumplings stuffed with spiced beef/lamb, onions, and sweet pumpkin for juiciness. Served with sour cream, dill, and chili-vinegar.',
          culturalNote: lang === 'kg'
            ? 'Мантынын ичине тууралган ашкабак анын эт ширесин сактап, өзгөчө даам берип турат.'
            : lang === 'ru'
            ? 'Секрет сочности наших мантов — в гармоничном сочетании мясного фарша, лука и кусочков сладкой тыквы.'
            : 'Our Manty recipe balances lamb fat and sweet pumpkin, creating dynamic sweetness and moisture in every bite.',
          servingSuggestion: lang === 'kg'
            ? 'Жаңы каймакка малып, кичине калемпир-сирке кошуп жеңиз.'
            : lang === 'ru'
            ? 'Подавать со свежей сметаной и соусом из уксуса и острого перца.'
            : 'Dip in fresh sour cream and a touch of chili-vinegar before enjoying.',
          ingredients: lang === 'kg'
            ? ['Уй жана кой эти', 'Кол камыр', 'Пияз', 'Ашкабак', 'Каймак']
            : lang === 'ru'
            ? ['Говяжий и бараний фарш', 'Тесто ручной работы', 'Лук', 'Тыква', 'Сметана']
            : ['Minced Beef & Lamb', 'Handmade Dough', 'Onions', 'Sweet Pumpkin', 'Sour Cream'],
          categoryLabel: lang === 'kg' ? 'Башкы тамак' : lang === 'ru' ? 'Основное' : 'Main'
        };
      case 'kuurdak':
        return {
          name: lang === 'kg' ? 'Чоюн Куурдак' : lang === 'ru' ? 'Куурдак из казана' : 'Cast-Iron Kuurdak',
          description: lang === 'kg' 
            ? 'Чоюн казанда, койдун майына пияз менен бирге куурулган жумшак уйдун кабыргасы жана картошкадан жасалган куурдак.' 
            : lang === 'ru' 
            ? 'Жареная говядина рибай и баранина, приготовленные в казане с большим количеством золотистого лука и картофеля.' 
            : 'Beef ribeye and lamb roast pan-seared in rich beef tallow with lots of sweet onions and rustic gold potatoes. Cooked in a cast-iron kazaam.',
          culturalNote: lang === 'kg'
            ? 'Куурдак — кыргыздын эң байыркы тамактарынын бири. Конок келгенде отко тез арада даярдала калган улуу сый.'
            : lang === 'ru'
            ? 'Куурдак — одно из древнейших блюд кочевников, которое готовилось на сильном огне сразу после забоя скота.'
            : 'Kuurdak is one of the oldest nomadic dishes, prepared quickly using hot cast-iron kettles over open campfire flames.',
          servingSuggestion: lang === 'kg'
            ? 'Куурулган ысык борсок жана муздак айран менен ичсеңиз, майын сонун таратып турат.'
            : lang === 'ru'
            ? 'Отлично сочетается с горячими боорсоками и прохладным айраном.'
            : 'Enjoy with hot Boorsok and a cup of chilled Ayran to balance the rich tallows.',
          ingredients: lang === 'kg'
            ? ['Уй кабыргасы', 'Кой эти', 'Картошка', 'Баш пияз', 'Эритилген май']
            : lang === 'ru'
            ? ['Говяжий рибай', 'Баранина', 'Картофель', 'Лук', 'Натуральный жир']
            : ['Beef Ribeye', 'Lamb Meat', 'Gold Potatoes', 'Spanish Onions', 'Beef Tallow'],
          categoryLabel: lang === 'kg' ? 'Башкы тамак' : lang === 'ru' ? 'Основное' : 'Main'
        };
      case 'plov':
        return {
          name: lang === 'kg' ? 'Ала-Тоо Палоосу' : lang === 'ru' ? 'Плов Ала-Тоо' : 'Ala-Too Paloo (Plov)',
          description: lang === 'kg' 
            ? 'Өзгөндүн кызыл күрүчүнөн, сабиз, сарымсак кошулуп, койдун эти менен демделген палоо. Жанында шакарап салаты берилет.' 
            : lang === 'ru' 
            ? 'Ароматный плов из легендарного узгенского красного риса «девзира» с сочным мясом молодого ягненка, желтой морковью и чесноком. Подается с салатом шакарап.' 
            : 'Fragrant Uzgen red-rice steamed with lamb chops, sweet yellow carrots, whole garlic heads, and sour barberries. Served with Shakarap (tomato-cucumber-onion salad).',
          culturalNote: lang === 'kg'
            ? 'Чыныгы палоо үчүн гана колдонулган Өзгөн күрүчү Фергана өрөөнүнүн улуу тоо сууларынан азыктанып бышат.'
            : lang === 'ru'
            ? 'Аутентичный плов готовится только из красного риса Девзира, выращенного на полях Ферганской долины.'
            : 'Authentic plov requires the precious red Devzira rice grown exclusively in the mineral-rich waters of the Fergana valley.',
          servingSuggestion: lang === 'kg'
            ? 'Демделген таттуу сарымсакты күрүчтүн үстүнө сыгып, аралаштырып жеңиз.'
            : lang === 'ru'
            ? 'Выдавите мягкие зубчики запеченного чеснока на рис перед перемешиванием.'
            : 'Squeeze the roasted sweet garlic cloves over the rice before mixing.',
          ingredients: lang === 'kg'
            ? ['Өзгөн кызыл күрүчү', 'Койдун кабыргасы', 'Сары сабиз', 'Сарымсак', 'Зире']
            : lang === 'ru'
            ? ['Красный рис девзира', 'Бараньи ребрышки', 'Желтая морковь', 'Чеснок', 'Барбарис']
            : ['Uzgen Red Rice', 'Lamb Chops', 'Yellow Carrots', 'Garlic', 'Barberries'],
          categoryLabel: lang === 'kg' ? 'Башкы тамак' : lang === 'ru' ? 'Основное' : 'Main'
        };
      case 'shashlyk':
        return {
          name: lang === 'kg' ? 'Шишкебек' : lang === 'ru' ? 'Шашлык на углях' : 'Wood-Charcoal Shashlyk',
          description: lang === 'kg' 
            ? 'Кайыңдын көмүрүнө бышырылган, маринаддалган койдун же уйдун ширелүү эти. Маринаддалган кызыл пияз менен берилет.' 
            : lang === 'ru' 
            ? 'Крупные куски маринованной баранины или говяжьего рибая, приготовленные на углях из березы. Подаются с маринованным луком.' 
            : 'Large grilled skewers of marinated lamb shoulder or beef ribeye, cooked over birch-charcoal, served with pickled red onions and flatbread.',
          culturalNote: lang === 'kg'
            ? 'Көчмөндөр тоодо шишкебекти кургак арча же кайыңдын көмүрүнө гана бышырышып, өзгөчө жагымдуу жыт беришкен.'
            : lang === 'ru'
            ? 'Кочевники использовали сухие ветки можжевельника (арчи) и березу, чтобы придать шашлыку уникальный лесной аромат.'
            : 'Nomads used dry mountain shrub and birch logs to create hot smokeless charcoal, imparting a mild sweet wood aroma to the meats.',
          servingSuggestion: lang === 'kg'
            ? 'Этти темирден нанга сыйрып алып, сирке себилген кызыл пияз менен кошуп жеңиз.'
            : lang === 'ru'
            ? 'Снимите сочные кусочки мяса с шампура на лепешку и добавьте хрустящий маринованный лук.'
            : 'Slide the succulent meat off the metal skewer onto the bread and top with vinegar-sprinkled red onion.',
          ingredients: lang === 'kg'
            ? ['Койдун эти', 'Уй эти', 'Маринад', 'Кызыл пияз', 'Ысык нан']
            : lang === 'ru'
            ? ['Лопатка ягненка', 'Говяжий рибай', 'Кориандр', 'Красный лук', 'Тонкая лепешка']
            : ['Lamb Shoulder', 'Beef Ribeye', 'Coriander Marinade', 'Red Onion', 'Flatbread'],
          categoryLabel: lang === 'kg' ? 'Башкы тамак' : lang === 'ru' ? 'Основное' : 'Main'
        };
      case 'chak_chak':
        return {
          name: lang === 'kg' ? 'Чак-Чак' : lang === 'ru' ? 'Чак-Чак с медом' : 'Golden Chak-Chak',
          description: lang === 'kg' 
            ? 'Жумурткага жуурулуп майга куурулуп, бал жана жаңгак менен бириктирилген салттуу көчмөн таттуусу.' 
            : lang === 'ru' 
            ? 'Сладкое лакомство из обжаренных во фритюре полосок теста, залитых натуральным медовым сиропом и посыпанных грецкими орехами.' 
            : 'Sweet crispy fried dough sticks bound with caramelized mountain honey and toasted walnuts.',
          culturalNote: lang === 'kg'
            ? 'Чак-чак үйлөнүү тоюнда жасалып, үй-бүлөнүн таттуу жашоосун жана бекем ынтымагын билдирет.'
            : lang === 'ru'
            ? 'Чак-чак готовится на свадьбы и праздники, символизируя сладкую жизнь и дружную крепкую семью.'
            : 'Chak-Chak is cooked for weddings and great family assemblies, symbolizing sweet life and closely connected families.',
          servingSuggestion: lang === 'kg'
            ? 'Ысык самоор чайы менен сонун кетет.'
            : lang === 'ru'
            ? 'Подавать к горячему чаю из самовара.'
            : 'Serve alongside a hot cup of samovar black tea.',
          ingredients: lang === 'kg'
            ? ['Куурулган камыр', 'Кайнатылган бал', 'Жаңгак', 'Шекер']
            : lang === 'ru'
            ? ['Хрустящее тесто', 'Натуральный мед', 'Грецкие орехи', 'Сахар']
            : ['Crispy Pastry', 'Caramelized Honey', 'Walnuts', 'Sugar'],
          categoryLabel: lang === 'kg' ? 'Таттуу' : lang === 'ru' ? 'Десерт' : 'Dessert'
        };
      case 'tea_service':
        return {
          name: lang === 'kg' ? 'Самоор Чайы' : lang === 'ru' ? 'Чай из Самовара' : 'Samovar Tea Service',
          description: lang === 'kg' 
            ? 'Куш тилиндей чайнектерге демделген көк же кара чай. Туз, кургатылган өрүк, мейиз жана бадам менен пиалаларда сунушталат.' 
            : lang === 'ru' 
            ? 'Премиальный черный или зеленый чай в керамическом чайнике, подаваемый в небольших пиалах. Сопровождается курагой, изюмом и миндалем.' 
            : 'Premium black or green tea in ceramic teapots, served in small handleless bowls called "Pialas". Accompanied by dried apricots, raisins, and almonds.',
          culturalNote: lang === 'kg'
            ? 'Чайды пиалага чала куюп берүү — мейманга болгон зор сый. Толтура куюп берсе, «тез эле кете бер» деген кыйыр ишарат.'
            : lang === 'ru'
            ? 'В кыргызских домах чай наливают только до половины пиалы. Полная чашка считается намеком на то, что гостю пора уходить.'
            : 'In Kyrgyz culture, tea is poured only halfway into the piala. A full cup is a silent hint that the host wants the guest to leave quickly!',
          servingSuggestion: lang === 'kg'
            ? 'Калган өрүк-мейизди чай менен бирге акырын жеп, узак маек куруңуз.'
            : lang === 'ru'
            ? 'Пьют медленно, ведя долгие теплые беседы.'
            : 'Sip slowly, keeping conversations long and hearts warm.',
          ingredients: lang === 'kg'
            ? ['Кара чай', 'Көк чай', 'Өрүк как', 'Бадам', 'Мейиз']
            : lang === 'ru'
            ? ['Горный черный чай', 'Зеленый чай', 'Курага', 'Миндаль', 'Изюм']
            : ['Mountain Black Tea', 'Green Tea Buds', 'Dried Apricots', 'Almonds', 'Raisins'],
          categoryLabel: lang === 'kg' ? 'Суусундук' : lang === 'ru' ? 'Напиток' : 'Beverage'
        };
      case 'ayran':
      default:
        return {
          name: lang === 'kg' ? 'Көчмөн Айраны' : lang === 'ru' ? 'Домашний Айран' : 'House Ayran',
          description: lang === 'kg' 
            ? 'Коюу жуурулуп, туздалып, жаныбызга серүүн берүү үчүн жалбыз жана укроп кошулган муздак айран.' 
            : lang === 'ru' 
            ? 'Освежающий, слегка кисловатый кисломолочный напиток с добавлением морской соли, свежей мяты и укропа.' 
            : 'Chilled, slightly tart whisked probiotic yogurt drink lightly salted and infused with fresh garden mint and dill.',
          culturalNote: lang === 'kg'
            ? 'Айран чаңкоону кандыруучу жана ашказанды калыбына келтирүүчү көчмөндөрдүн негизги суусундугу.'
            : lang === 'ru'
            ? 'Айран веками использовался в степных походах для улучшения пищеварения после сытного мясного обеда.'
            : 'Ayran has been used by mountain horsemen for thousands of years to ease digestion and quench thirst on dry steppe expeditions.',
          servingSuggestion: lang === 'kg'
            ? 'Ысык тамактан кийин же тамак учурунда сиңирүү үчүн муздак ичиңиз.'
            : lang === 'ru'
            ? 'Пьют охлажденным во время или сразу после сытного мясного ужина.'
            : 'Drink chilled during or immediately after your hearty mains to assist digestion.',
          ingredients: lang === 'kg'
            ? ['Таза айран жуурут', 'Булак суусу', 'Жалбыз', 'Укроп', 'Деңиз тузу']
            : lang === 'ru'
            ? ['Натуральный йогурт', 'Родниковая вода', 'Свежая мята', 'Укроп', 'Морская соль']
            : ['Cultured Yogurt', 'Spring Water', 'Fresh Mint', 'Dill', 'Sea Salt'],
          categoryLabel: lang === 'kg' ? 'Суусундук' : lang === 'ru' ? 'Напиток' : 'Beverage'
        };
    }
  };

  const filteredItems = activeTab === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu-section" className="py-12">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 id="menu-title" className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight mb-4">
          {t.menuTitle} (<span className="text-clay-500 font-semibold italic">{lang === 'kg' ? 'Дасторкон' : lang === 'ru' ? 'Дастархан' : 'Dastorkon'}</span>)
        </h2>
        <div className="w-24 h-1 bg-gold-500 mx-auto mb-4 rounded-full" />
        <p className="text-gray-600 text-sm sm:text-base">
          {t.menuSubtitle}
        </p>
      </div>

      {/* Category Tabs */}
      <div id="menu-tabs" className="flex flex-wrap justify-center gap-2 mb-10 pb-2 border-b border-gray-200">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`tab-${cat.id}`}
            onClick={() => setActiveTab(cat.id as any)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === cat.id
                ? 'bg-clay-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:text-clay-500 hover:bg-clay-50 border border-gray-200'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div id="menu-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => {
          const localItem = getLocalizedMenuItem(item);
          return (
            <div
              key={item.id}
              id={`menu-item-${item.id}`}
              className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all hover:-translate-y-1 group"
            >
              {/* Dish Photo or Visual Strip */}
              {item.image ? (
                <div className="h-48 overflow-hidden relative border-b border-gray-100">
                  <img
                    src={item.image}
                    alt={localItem.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-clay-600 shadow-sm">
                    {lang === 'kg' ? 'АИ Сүрөт' : lang === 'ru' ? 'ИИ Фото' : 'AI Photo'}
                  </div>
                </div>
              ) : (
                <div className={`h-2 w-full ${
                  item.category === 'mains' ? 'bg-clay-500' :
                  item.category === 'starters' ? 'bg-amber-600' :
                  item.category === 'desserts' ? 'bg-gold-500' : 'bg-emerald-600'
                }`} />
              )}

              <div className="p-6 flex flex-col flex-grow">
                {/* Category & Tag Row */}
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className={`px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                    item.category === 'mains' ? 'text-clay-600 bg-clay-50' :
                    item.category === 'starters' ? 'text-amber-700 bg-amber-50' :
                    item.category === 'desserts' ? 'text-gold-700 bg-gold-50' : 'text-emerald-700 bg-emerald-50'
                  }`}>
                    {localItem.categoryLabel}
                  </span>
                  
                  <span className="font-mono text-lg font-bold text-charcoal-900 bg-gray-50 px-2 py-1 rounded-lg">
                    ${item.price}
                  </span>
                </div>

                {/* Dish Titles */}
                <div className="mb-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-clay-500 transition-colors">
                      {localItem.name}
                    </h3>
                    <span className="text-sm font-medium text-clay-500 font-serif" title="Kyrgyz Cyrillic spelling">
                      ({item.kyrgyzName})
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 italic">
                    {lang === 'kg' ? 'Окулушу:' : lang === 'ru' ? 'Произношение:' : 'Pronounced:'} <span className="font-mono text-gray-500">{item.pronunciation}</span>
                  </p>
                </div>

                {/* Short Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
                  {localItem.description}
                </p>

                {/* Tag Badges */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-medium tracking-wide bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Quick Ingredients Summary */}
                <div className="border-t border-gray-100 pt-3 mt-auto flex items-center justify-between">
                  <button
                    id={`btn-learn-more-${item.id}`}
                    onClick={() => {
                      // Construct a localized MenuItem object to open in modal
                      const completeItem: MenuItem = {
                        ...item,
                        name: localItem.name,
                        description: localItem.description,
                        culturalNote: localItem.culturalNote,
                        servingSuggestion: localItem.servingSuggestion,
                        ingredients: localItem.ingredients
                      };
                      setSelectedDish(completeItem);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-clay-500 hover:text-clay-600 hover:underline transition-colors"
                  >
                    <Info size={14} />
                    <span>{t.culturalStory}</span>
                  </button>

                  <button
                    id={`btn-ask-ayana-${item.id}`}
                    onClick={() => onSelectDishForChat(localItem.name)}
                    className="p-1.5 rounded-lg bg-gold-50 hover:bg-gold-100 text-gold-600 hover:text-gold-700 transition-colors"
                    title={`Ask Ayana (AI) about ${localItem.name}`}
                  >
                    <Sparkles size={14} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cultural Detail Modal */}
      {selectedDish && (
        <div id="dish-modal-overlay" className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-opacity">
          <div id="dish-modal-content" className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header Image or Ribbon */}
            {selectedDish.image ? (
              <div className="h-64 sm:h-80 w-full overflow-hidden relative">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full text-clay-600 shadow-md">
                  {lang === 'kg' ? 'АИ Ашкана Сүрөтү' : lang === 'ru' ? 'ИИ Снимок Дастархана' : 'AI Culinary Image'}
                </div>
              </div>
            ) : (
              <div className={`h-3 w-full ${
                selectedDish.category === 'mains' ? 'bg-clay-500' :
                selectedDish.category === 'starters' ? 'bg-amber-600' :
                selectedDish.category === 'desserts' ? 'bg-gold-500' : 'bg-emerald-600'
              }`} />
            )}

            {/* Header */}
            <div className="p-6 sm:p-8 flex items-start justify-between border-b border-gray-100">
              <div>
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                    {selectedDish.name}
                  </h3>
                  <span className="font-serif text-lg text-clay-500 font-semibold">
                    ({selectedDish.kyrgyzName})
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  {lang === 'kg' ? 'Айтылышы:' : lang === 'ru' ? 'Транскрипция:' : 'Phonetic:'} <span className="font-mono bg-gray-50 px-2 py-0.5 rounded text-gray-600">{selectedDish.pronunciation}</span>
                </p>
              </div>
              <button
                id="btn-close-modal"
                onClick={() => setSelectedDish(null)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {lang === 'kg' ? 'Түшүндүрмө' : lang === 'ru' ? 'Описание' : 'Description'}
                </h4>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                  {selectedDish.description}
                </p>
              </div>

              {/* Cultural Legacy (The highlight) */}
              {selectedDish.culturalNote && (
                <div className="p-4 rounded-2xl bg-gold-50 border border-gold-100/50">
                  <div className="flex items-center gap-2 text-gold-600 font-semibold text-xs uppercase tracking-wider mb-2">
                    <Sparkles size={14} />
                    <span>{t.culturalSignificance}</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed italic">
                    "{selectedDish.culturalNote}"
                  </p>
                </div>
              )}

              {/* Details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Ingredients */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{t.keyIngredients}</h4>
                  <ul className="grid grid-cols-2 gap-1.5 text-sm text-gray-700">
                    {selectedDish.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-clay-500" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Serving Suggestions */}
                {selectedDish.servingSuggestion && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{t.traditionalServing}</h4>
                    <p className="text-sm text-gray-600">
                      {selectedDish.servingSuggestion}
                    </p>
                  </div>
                )}
              </div>

              {/* Dietary Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                {selectedDish.isVegetarian && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                    {t.vegetarianBadge}
                  </span>
                )}
                {selectedDish.isGlutenFree && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                    {t.glutenFreeBadge}
                  </span>
                )}
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-clay-50 text-clay-700 border border-clay-100">
                  {t.traditionalRecipe}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="font-mono text-2xl font-bold text-gray-900">${selectedDish.price}</span>
              <div className="flex gap-2">
                <button
                  id="btn-ask-ayana-modal"
                  onClick={() => {
                    onSelectDishForChat(selectedDish.name);
                    setSelectedDish(null);
                  }}
                  className="px-5 py-2 rounded-xl bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold text-sm tracking-wide transition-all flex items-center gap-1.5"
                >
                  <Sparkles size={14} />
                  <span>{t.askAboutThis}</span>
                </button>
                <button
                  id="btn-close-modal-bottom"
                  onClick={() => setSelectedDish(null)}
                  className="px-5 py-2 rounded-xl bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 text-sm font-medium transition-all"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
