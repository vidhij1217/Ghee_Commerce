export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  images: string[];
  category: string;
  categorySlug: string;
  weight: string;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  benefits: string[];
  ingredients: string[];
  nutritionFacts: {
    servingSize: string;
    calories: number;
    totalFat: string;
    saturatedFat: string;
    cholesterol: string;
    sodium: string;
    protein: string;
  };
  featured: boolean;
  bestSeller: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  customerImage: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'A2 Gir Cow Ghee',
    slug: 'a2-gir-cow-ghee-500ml',
    description: 'Our flagship A2 Gir Cow Ghee is made from the milk of indigenous Gir cows, known for producing A2 beta-casein protein. Prepared using the traditional Bilona method, where curd is hand-churned to extract butter, then slow-cooked to perfection over a wood fire. Rich in essential fatty acids and vitamins A, D, E, and K, this ghee supports digestion, boosts immunity, and promotes overall well-being.',
    shortDescription: 'Premium A2 ghee from grass-fed Gir cows, hand-churned the Bilona way',
    price: 899,
    originalPrice: 1099,
    discount: 18,
    image: '/images/products/real/ghee-a2-gir-cow-500ml.png',
    images: ['/images/products/real/ghee-a2-gir-cow-500ml.png'],
    category: 'A2 Gir Cow Ghee',
    categorySlug: 'cow-ghee',
    weight: '500ml',
    inStock: true,
    stockCount: 45,
    rating: 4.9,
    reviewCount: 128,
    tags: ['bestseller', 'a2', 'bilona'],
    benefits: [
      'Rich in A2 beta-casein protein',
      'Supports healthy digestion',
      'Boosts immunity naturally',
      'High smoke point for cooking',
      'Contains essential vitamins',
      'Promotes brain health',
    ],
    ingredients: ['Pure A2 Gir Cow Milk'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: true,
    bestSeller: true,
  },
  {
    id: '2',
    name: 'A2 Gir Cow Ghee - Family Pack',
    slug: 'a2-gir-cow-ghee-1l',
    description: 'The same beloved A2 Gir Cow Ghee in a generous 1 Litre family jar. Made from the milk of indigenous Gir cows raised on open pastures, and prepared using the traditional Bilona method. A pantry staple for households that cook with ghee every day, without compromising on purity or taste.',
    shortDescription: 'Our flagship A2 Gir Cow Ghee in a value-packed 1 Litre family jar',
    price: 1649,
    originalPrice: 1999,
    discount: 17,
    image: '/images/products/real/ghee-a2-gir-cow-1l.png',
    images: ['/images/products/real/ghee-a2-gir-cow-1l.png'],
    category: 'A2 Gir Cow Ghee',
    categorySlug: 'cow-ghee',
    weight: '1 Litre',
    inStock: true,
    stockCount: 30,
    rating: 4.8,
    reviewCount: 94,
    tags: ['a2', 'family-pack', 'bilona'],
    benefits: [
      'Great value for daily cooking',
      'Rich in A2 beta-casein protein',
      'Supports healthy digestion',
      'High smoke point for cooking',
      'Contains essential vitamins',
      'Ideal for large families',
    ],
    ingredients: ['Pure A2 Gir Cow Milk'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: true,
    bestSeller: false,
  },
  {
    id: '3',
    name: 'Pure Desi Ghee',
    slug: 'pure-desi-ghee-500ml',
    description: 'Our Pure Desi Ghee is made from the milk of indigenous cow breeds using the authentic Bilona method — curd is hand-churned into butter, then slow-cooked over a gentle flame until golden and aromatic. A wholesome, everyday ghee with no additives, no preservatives, and nothing but tradition in every spoonful.',
    shortDescription: 'Everyday desi ghee, hand-churned the traditional Bilona way',
    price: 699,
    originalPrice: 849,
    discount: 18,
    image: '/images/products/real/ghee-pure-desi-500ml.png',
    images: ['/images/products/real/ghee-pure-desi-500ml.png'],
    category: 'Pure Desi Ghee',
    categorySlug: 'desi-ghee',
    weight: '500ml',
    inStock: true,
    stockCount: 60,
    rating: 4.8,
    reviewCount: 142,
    tags: ['bestseller', 'bilona', 'everyday'],
    benefits: [
      '100% natural, no additives',
      'Traditional Bilona method',
      'Rich, grainy texture',
      'Perfect for daily cooking',
      'High smoke point',
      'Naturally lactose-free',
    ],
    ingredients: ['Pure Desi Cow Milk'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: true,
    bestSeller: true,
  },
  {
    id: '4',
    name: 'Pure Desi Ghee - Family Pack',
    slug: 'pure-desi-ghee-1l',
    description: 'Our everyday Pure Desi Ghee, now in a 1 Litre jar for households that never want to run out. Hand-churned using the Bilona method from the milk of indigenous cows, slow-cooked in small batches for a rich aroma and authentic taste that reminds you of home.',
    shortDescription: 'Everyday Bilona-method desi ghee in a generous 1 Litre jar',
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    image: '/images/products/real/ghee-pure-desi-1l.png',
    images: ['/images/products/real/ghee-pure-desi-1l.png'],
    category: 'Pure Desi Ghee',
    categorySlug: 'desi-ghee',
    weight: '1 Litre',
    inStock: true,
    stockCount: 38,
    rating: 4.7,
    reviewCount: 76,
    tags: ['bilona', 'family-pack', 'everyday'],
    benefits: [
      'Best value per litre',
      '100% natural, no additives',
      'Traditional Bilona method',
      'Rich, grainy texture',
      'High smoke point',
      'Naturally lactose-free',
    ],
    ingredients: ['Pure Desi Cow Milk'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: false,
    bestSeller: false,
  },
  {
    id: '5',
    name: 'Ghee with Ashwagandha',
    slug: 'ghee-with-ashwagandha',
    description: 'A wellness-forward blend of our pure Bilona ghee infused with premium Ashwagandha root extract. Ashwagandha is a revered adaptogen in Ayurveda, traditionally used to support strength, stamina, and resilience to stress. Stir a spoon into warm milk or your morning meal for a comforting daily ritual.',
    shortDescription: 'Bilona ghee infused with Ashwagandha for strength and vitality',
    price: 949,
    originalPrice: 1149,
    discount: 17,
    image: '/images/products/real/ghee-ashwagandha-500ml.png',
    images: ['/images/products/real/ghee-ashwagandha-500ml.png'],
    category: 'Wellness Ghee',
    categorySlug: 'wellness-ghee',
    weight: '500ml',
    inStock: true,
    stockCount: 25,
    rating: 4.7,
    reviewCount: 52,
    tags: ['wellness', 'ashwagandha', 'functional'],
    benefits: [
      'Supports strength & vitality',
      'Traditional Ayurvedic adaptogen',
      'Made with Bilona method ghee base',
      'Helps the body manage stress',
      'No artificial additives',
      'Great in warm milk or khichdi',
    ],
    ingredients: ['Pure Desi Cow Milk Ghee', 'Ashwagandha Root Extract'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: true,
    bestSeller: false,
  },
  {
    id: '6',
    name: 'Ghee with Haldi',
    slug: 'ghee-with-haldi',
    description: 'Our pure Bilona ghee infused with premium Haldi (turmeric), a golden spice cherished in Indian kitchens and Ayurveda alike for its immunity-supporting properties. This ghee brings warmth, colour, and everyday wellness to dals, rotis, and rice.',
    shortDescription: 'Bilona ghee infused with turmeric for daily immunity support',
    price: 929,
    originalPrice: 1099,
    discount: 15,
    image: '/images/products/real/ghee-haldi-500ml.png',
    images: ['/images/products/real/ghee-haldi-500ml.png'],
    category: 'Wellness Ghee',
    categorySlug: 'wellness-ghee',
    weight: '500ml',
    inStock: true,
    stockCount: 28,
    rating: 4.8,
    reviewCount: 61,
    tags: ['wellness', 'haldi', 'immunity'],
    benefits: [
      'Immunity-boosting turmeric',
      'Traditional Bilona ghee base',
      'Anti-inflammatory properties',
      'Adds golden colour & flavour',
      'No artificial additives',
      'Great on rotis and dal',
    ],
    ingredients: ['Pure Desi Cow Milk Ghee', 'Haldi (Turmeric)'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: true,
    bestSeller: false,
  },
  {
    id: '7',
    name: 'Ghee with Jaggery',
    slug: 'ghee-with-jaggery',
    description: 'A comforting blend of our pure Bilona ghee and natural jaggery, offering a gentle, wholesome sweetness and a quick source of natural energy. A favourite stirred into warm milk, parathas, or eaten by the spoon on a cold morning.',
    shortDescription: 'Bilona ghee blended with natural jaggery for an energy boost',
    price: 899,
    originalPrice: 1049,
    discount: 14,
    image: '/images/products/real/ghee-jaggery-500ml.png',
    images: ['/images/products/real/ghee-jaggery-500ml.png'],
    category: 'Flavoured Ghee',
    categorySlug: 'flavoured-ghee',
    weight: '500ml',
    inStock: true,
    stockCount: 32,
    rating: 4.6,
    reviewCount: 44,
    tags: ['flavoured', 'jaggery', 'energy'],
    benefits: [
      'Natural energy booster',
      'Made with unrefined jaggery',
      'Traditional Bilona ghee base',
      'No refined sugar',
      'Comforting, mild sweetness',
      'Great with warm milk or parathas',
    ],
    ingredients: ['Pure Desi Cow Milk Ghee', 'Natural Jaggery'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: false,
    bestSeller: false,
  },
  {
    id: '8',
    name: 'Vanilla Flavoured Ghee',
    slug: 'vanilla-flavoured-ghee',
    description: 'A premium, dessert-friendly twist on our pure Bilona ghee, gently infused with real vanilla. Perfect for baking, drizzling over warm desserts, or stirring into your morning coffee for a fragrant, indulgent touch.',
    shortDescription: 'Pure Bilona ghee gently infused with real vanilla',
    price: 799,
    originalPrice: 949,
    discount: 16,
    image: '/images/products/real/ghee-vanilla-250ml.png',
    images: ['/images/products/real/ghee-vanilla-250ml.png'],
    category: 'Flavoured Ghee',
    categorySlug: 'flavoured-ghee',
    weight: '250ml',
    inStock: true,
    stockCount: 20,
    rating: 4.7,
    reviewCount: 29,
    tags: ['flavoured', 'vanilla', 'premium'],
    benefits: [
      'Real vanilla infusion',
      'Perfect for baking & desserts',
      'Traditional Bilona ghee base',
      'Fragrant, indulgent aroma',
      'No artificial flavouring',
      'Great in coffee or on toast',
    ],
    ingredients: ['Pure Desi Cow Milk Ghee', 'Natural Vanilla'],
    nutritionFacts: {
      servingSize: '14g (1 tbsp)',
      calories: 120,
      totalFat: '14g',
      saturatedFat: '9g',
      cholesterol: '35mg',
      sodium: '0mg',
      protein: '0g',
    },
    featured: false,
    bestSeller: false,
  },
];

export const categories: Category[] = [
  {
    id: '1',
    name: 'A2 Gir Cow Ghee',
    slug: 'cow-ghee',
    description: 'Premium A2 ghee from indigenous Gir cows',
    image: '/images/products/real/ghee-a2-gir-cow-500ml.png',
    productCount: 2,
  },
  {
    id: '2',
    name: 'Pure Desi Ghee',
    slug: 'desi-ghee',
    description: 'Everyday Bilona-method ghee for the whole family',
    image: '/images/products/real/ghee-pure-desi-500ml.png',
    productCount: 2,
  },
  {
    id: '3',
    name: 'Wellness Ghee',
    slug: 'wellness-ghee',
    description: 'Ghee infused with Ashwagandha and Haldi',
    image: '/images/products/real/ghee-ashwagandha-500ml.png',
    productCount: 2,
  },
  {
    id: '4',
    name: 'Flavoured Ghee',
    slug: 'flavoured-ghee',
    description: 'Jaggery and vanilla infused ghee for everyday indulgence',
    image: '/images/products/real/ghee-vanilla-250ml.png',
    productCount: 2,
  },
];


export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    customerName: 'Nalini Sisodia',
    customerImage: '',
    rating: 5,
    comment: 'Amazing product! The aroma and taste remind me of my grandmother\'s homemade ghee. Highly recommended for authentic taste.',
    date: '2024-01-15',
    helpful: 24,
    verified: true,
  },
  {
    id: '2',
    productId: '1',
    customerName: 'Tarun Panwar',
    customerImage: '',
    rating: 5,
    comment: 'I ordered this jar of A2 Gir ghee a few days ago. The packaging was good and the ghee is bright golden. Best quality I have found online.',
    date: '2024-01-10',
    helpful: 18,
    verified: true,
  },
  {
    id: '3',
    productId: '1',
    customerName: 'Shauri Sharma',
    customerImage: '',
    rating: 5,
    comment: 'Great Quality! Pure and authentic. My family loves it. Will definitely order again.',
    date: '2024-01-08',
    helpful: 12,
    verified: true,
  },
  {
    id: '4',
    productId: '3',
    customerName: 'Priya Mehta',
    customerImage: '',
    rating: 4,
    comment: 'The Pure Desi Ghee has an amazing grainy texture from the Bilona process. Perfect for making sweets and parathas.',
    date: '2024-01-05',
    helpful: 8,
    verified: true,
  },
  {
    id: '5',
    productId: '7',
    customerName: 'Rajesh Kumar',
    customerImage: '',
    rating: 5,
    comment: 'The jaggery ghee has such a comforting, mild sweetness. Perfect in warm milk before bed. Great value for money.',
    date: '2024-01-03',
    helpful: 15,
    verified: true,
  },
];

export const faqs = [
  {
    question: 'What is A2 Cow Ghee?',
    answer: 'A2 Cow Ghee is made from the milk of indigenous cow breeds like Gir, Sahiwal, and Red Sindhi that produce milk containing A2 beta-casein protein. This type of ghee is considered easier to digest and more nutritious compared to regular ghee made from A1 milk.',
  },
  {
    question: 'What is the Bilona method?',
    answer: 'The Bilona method is an ancient Vedic process of making ghee. In this method, milk is first converted to curd, then the curd is hand-churned using a wooden churner (bilona) to extract butter. This butter is then slow-cooked on a low flame to produce pure ghee. This process preserves maximum nutrients.',
  },
  {
    question: 'How should I store the ghee?',
    answer: 'Our ghee can be stored at room temperature in a cool, dry place away from direct sunlight. There is no need for refrigeration. Always use a clean, dry spoon to scoop out ghee to prevent moisture contamination. Properly stored, it can last up to 12 months.',
  },
  {
    question: 'Is your ghee suitable for lactose-intolerant people?',
    answer: 'Yes! Pure ghee is naturally lactose-free as the milk solids (which contain lactose) are removed during the clarification process. Most lactose-intolerant individuals can safely consume pure ghee.',
  },
  {
    question: 'What makes your ghee different from market brands?',
    answer: 'Our ghee is made using traditional methods from the milk of grass-fed indigenous cows. We don\'t use any chemicals, preservatives, or artificial additives. Each batch is prepared in small quantities to ensure quality, and we follow the authentic Bilona process that has been used for generations.',
  },
  {
    question: 'Do you offer Cash on Delivery?',
    answer: 'Yes, we offer Cash on Delivery (COD) across India. You can select the COD option during checkout. A nominal COD charge may apply depending on your location.',
  },
];
