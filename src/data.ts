/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, YurtDetails } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 'boorsok',
    name: 'Boorsok',
    kyrgyzName: 'Борсок',
    pronunciation: 'Boor-SOK',
    description: 'Puffy, golden hollow-fried yeast dough pillows. The quintessential symbol of Kyrgyz welcoming hospitality.',
    price: 9,
    category: 'starters',
    ingredients: ['Flour', 'Yeast', 'Milk', 'Butter', 'Love'],
    tags: ['Traditional', 'Popular', 'Vegetarian'],
    culturalNote: 'Boorsoks are made in large quantities for celebrations. The pleasant aroma of frying dough is believed to honor the spirits of ancestors.',
    servingSuggestion: 'Served hot with house-made Kaymak (rich clotted cream) and wildflower mountain honey.',
    image: '/src/assets/images/boorsok_dish_1783052863478.jpg'
  },
  {
    id: 'kattama',
    name: 'Kattama',
    kyrgyzName: 'Каттама',
    pronunciation: 'Kat-TAH-mah',
    description: 'A traditional multi-layered flaky flatbread, brushed with melted butter and griddled until golden-crisp on the outside and tender within.',
    price: 8,
    category: 'starters',
    ingredients: ['Wheat flour', 'Melted butter', 'Green onions (optional)'],
    tags: ['Traditional', 'Vegetarian'],
    culturalNote: 'Nomadic baking at its finest—cooked on simple cast-iron pans over open fires with simple ingredients carried across pastures.',
    servingSuggestion: 'Best enjoyed warm alongside our traditional milk tea.'
  },
  {
    id: 'samusa',
    name: 'Tandoor Samusa',
    kyrgyzName: 'Самсы',
    pronunciation: 'SAM-sy',
    description: 'Crispy, flaky puff pastry triangles baked in our high-heat oven, generously stuffed with minced spiced lamb, beef, and caramelized onions.',
    price: 11,
    category: 'starters',
    ingredients: ['Flaky pastry', 'Grass-fed lamb', 'Onions', 'Black pepper', 'Cumin'],
    tags: ['Savory', 'Popular'],
    culturalNote: 'Street food found in every bazaar of Bishkek and Osh. Traditional samusas are baked directly on the clay walls of a tandoor oven.',
    servingSuggestion: 'Served with a side of house-made mild tomato-herb lazjan dip.'
  },
  // MAINS
  {
    id: 'beshbarmak',
    name: 'Traditional Besh-Barmak',
    kyrgyzName: 'Бешбармак',
    pronunciation: 'Besh-bar-MAK',
    description: 'The national dish of Kyrgyzstan. Flat, hand-kneaded noodles topped with incredibly tender, slow-simmered hand-shredded beef and lamb. Drenched in "Chyk"—a warm reduction of rich meat broth, caramelized onions, and freshly ground black pepper.',
    price: 26,
    category: 'mains',
    ingredients: ['House noodles', 'Grass-fed beef', 'Simmered lamb shoulder', 'Onions', 'Rich bone broth'],
    tags: ['National Dish', 'Nomadic Feast', 'Must Try'],
    culturalNote: '"Beshbarmak" translates literally to "Five Fingers" because nomads traditionally ate this highly esteemed communal meal with their hands.',
    servingSuggestion: 'Served in a wide ceramic platter, accompanied by separate bowls of hot, pure "Akkor" meat broth for sipping.',
    image: '/src/assets/images/beshbarmak_dish_1783052875007.jpg'
  },
  {
    id: 'manty',
    name: 'Steamed Kyrgyz Manty',
    kyrgyzName: 'Манты',
    pronunciation: 'Man-TY',
    description: 'Large, masterfully hand-pleated steamed dumplings. Stuffed with hand-chopped spiced beef and lamb, yellow onions, and sweet mountain pumpkin for maximum tenderness and juiciness.',
    price: 22,
    category: 'mains',
    ingredients: ['Thin dough', 'Minced beef', 'Onions', 'Pumpkin', 'Spices'],
    tags: ['Hand-pleated', 'Popular', 'Comfort Food'],
    culturalNote: 'Each family has its secret recipe. The addition of pumpkin is a secret Osh tradition that absorbs the savory meat juices and balances the rich flavor.',
    servingSuggestion: 'Served with sour cream, fresh dill, and hot chili-infused vinegar.'
  },
  {
    id: 'kuurdak',
    name: 'Cast-Iron Kuurdak',
    kyrgyzName: 'Куурдак',
    pronunciation: 'Koor-DAK',
    description: 'One of the oldest recorded nomadic dishes. Tender chunks of beef ribeye and lamb roast pan-seared in beef tallow with sweet onions and rustic gold potatoes, cooked in a heavy cast-iron kazaam with aromatic spices.',
    price: 24,
    category: 'mains',
    ingredients: ['Beef ribeye', 'Lamb chunks', 'Onions', 'Potatoes', 'Cumin', 'Garlic'],
    tags: ['Ancient Recipe', 'Hearty'],
    culturalNote: 'Nomads cooked this immediately after a harvest or feast, as it is quick to prepare over an open fire and highly filling.',
    servingSuggestion: 'Best enjoyed with fresh herbs and sliced raw red onions soaked in vinegar.',
    image: '/src/assets/images/kuurdak_dish_1783052885921.jpg'
  },
  {
    id: 'paloo',
    name: 'Ala-Too Paloo (Plov)',
    kyrgyzName: 'Палоо',
    pronunciation: 'Pah-LOO',
    description: 'Fragrant Uzgen red-rice steamed in a layered cast-iron pot with caramelized garlic, yellow julienned carrots, tender lamb chops, and wild barberries.',
    price: 23,
    category: 'mains',
    ingredients: ['Devzira rice', 'Lamb chops', 'Yellow carrots', 'Barberries', 'Whole garlic heads'],
    tags: ['Fragrant', 'Festive'],
    culturalNote: 'A celebratory dish cooked in giant kazaans during family gatherings, weddings, and holidays.',
    servingSuggestion: 'Served with a refreshing side of "Shakarap" (finely sliced tomato, cucumber, onion, and basil salad).'
  },
  {
    id: 'shashlyk',
    name: 'Wood-Charcoal Shashlyk',
    kyrgyzName: 'Шашлык',
    pronunciation: 'Shash-LYK',
    description: 'Generous skewers of marinated grass-fed lamb shoulder or premium beef ribeye cubes, grilled over natural oak and birch charcoal.',
    price: 25,
    category: 'mains',
    ingredients: ['Marinated beef or lamb', 'Onion juice marinade', 'Coriander', 'Paprika'],
    tags: ['Grilled', 'Smoky'],
    culturalNote: 'The aroma of skewers grilling over wood smoke is synonymous with outdoor gatherings in Kyrgyz mountain valleys.',
    servingSuggestion: 'Served over thin flatbread, topped with vinegar-pickled ruby onions and a side of traditional tomato glaze.'
  },
  // SOUPS / SHORPO (classified under starters/soups)
  {
    id: 'shorpo',
    name: 'Mountain Shorpo',
    kyrgyzName: 'Шорпо',
    pronunciation: 'Shor-PO',
    description: 'A crystal-clear, slow-simmered rich lamb shank soup cooked with large sweet carrots, whole potatoes, sweet onions, and fresh mountain herbs.',
    price: 14,
    category: 'starters',
    ingredients: ['Lamb bone broth', 'Lamb shank', 'Potatoes', 'Carrots', 'Dill', 'Parsley'],
    tags: ['Soup', 'Comfort Food', 'Gluten-Free'],
    culturalNote: 'Often served to travelers arriving from cold mountain passes to instantly warm the body and restore energy.',
    servingSuggestion: 'Served piping hot in a deep ceramic bowl with the tender meat still on the bone.'
  },
  // DESSERTS
  {
    id: 'chakchak',
    name: 'Golden Chak-Chak',
    kyrgyzName: 'Чак-чак',
    pronunciation: 'Chuk-CHUK',
    description: 'Crispy fried sweet egg-dough threads bound together with warm, caramelized mountain honey and toasted walnuts, shaped into a festive mound.',
    price: 10,
    category: 'desserts',
    ingredients: ['Egg-dough', 'Wildflower honey', 'Walnuts', 'Sesame seeds'],
    tags: ['Sweet', 'Traditional', 'Vegetarian'],
    culturalNote: 'A traditional wedding dessert. The sweet honey-bound grains represent a sweet, tightly-knit, and prosperous future together.',
    servingSuggestion: 'Served sliced, accompanied by our aromatic black tea.'
  },
  // BEVERAGES
  {
    id: 'nomadic-tea',
    name: 'Traditional Samovar Tea Service',
    kyrgyzName: 'Чай куюу',
    pronunciation: 'Chai',
    description: 'Brewed premium black or green tea leaves, served in an authentic ceramic teapot. Served with dried apricots, sweet raisins, and roasted almonds.',
    price: 6,
    category: 'beverages',
    ingredients: ['Loose-leaf tea', 'Boiling water', 'Dried fruits & nuts'],
    tags: ['Nomadic Tradition', 'Hot', 'Vegetarian'],
    culturalNote: 'In Kyrgyz culture, tea is poured in small amounts (never a full bowl) by the host to ensure the guest always drinks it hot and enjoys frequent, warm interactions.',
    servingSuggestion: 'Sipped slowly from handleless ceramic bowls called "Pialas".'
  },
  {
    id: 'ayran',
    name: 'Chilled House Ayran',
    kyrgyzName: 'Айран',
    pronunciation: 'Ay-RAN',
    description: 'A refreshing, slightly tart whisked probiotic yogurt drink made in-house, lightly salted and infused with fresh garden mint and dill.',
    price: 5,
    category: 'beverages',
    ingredients: ['Fermented milk', 'Salt', 'Mint', 'Dill'],
    tags: ['Probiotic', 'Chilled', 'Gluten-Free', 'Vegetarian'],
    culturalNote: 'Ayran is the ultimate natural refreshment used by nomadic shepherds to stay hydrated and support digestion during long horse rides.',
    servingSuggestion: 'Served ice-cold in a clay cup.'
  }
];

export const YURT_OPTIONS: YurtDetails[] = [
  {
    type: 'standard-table',
    name: 'Standard Dining Hall Table',
    description: 'Beautiful, heavy solid-wood dining tables styled with handmade felt seat cushions. Ideal for a classic Kyrgyz dinner in our main salon.',
    capacity: '1 to 8 Guests',
    features: ['Comfortable wood seating', 'Close to open kitchen', 'Handcrafted felt table runners', 'No extra booking fee'],
    depositRequired: false
  },
  {
    type: 'yurt-booth',
    name: 'Semi-Private Yurt Booth',
    description: 'Cozy, semi-private dining pods designed to look like the interior of a traditional Kyrgyz yurt. Lined with authentic handcrafted felt hangings and soft wool textures.',
    capacity: '2 to 6 Guests',
    features: ['Beautiful circular wooden framing', 'Lined with real felt wall-hangings', 'Semi-private acoustic layout', 'Plush, comfortable seat cushions'],
    depositRequired: true,
    priceAmount: 20
  },
  {
    type: 'royal-khan-yurt',
    name: 'The Royal Khan Yurt (VIP Experience)',
    description: 'A fully immersive, authentic, full-size Kyrgyz yurt located in our central pavilion. Features traditional low floor seating over thick Shyrdak felt carpets, soft wool pillows, and hand-carved low tables. Absolute privacy.',
    capacity: '6 to 12 Guests',
    features: ['Traditional floor seating with luxurious silk & wool pillows', 'Surrounded by hand-embroidered Kyrgyz felt rugs (Shyrdaks)', 'Authentic nomadic musical instruments and artifacts display', 'Complete privacy with personal server bell', 'Ideal for special family toasts and celebratory feasts'],
    depositRequired: true,
    priceAmount: 50,
    image: '/src/assets/images/yurt_location_banner_1783052851377.jpg'
  }
];
