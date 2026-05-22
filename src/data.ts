import { Shoe } from './types';

export const SHOES_DATA: Shoe[] = [
  {
    id: 'm-run-1',
    name: 'HOKA Bondi 9 Skyward',
    gender: 'men',
    category: 'sneakers',
    price: 12900,
    originalPrice: 15900,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Червоний', hex: '#dc2626' },
      { name: 'Чорний', hex: '#0f172a' },
      { name: 'Синій', hex: '#2563eb' }
    ],
    description: 'М’які бігові кросівки для щоденних пробіжок і довгих прогулянок. Добре поглинають ударне навантаження та підходять для спокійного темпу.',
    rating: 4.8,
    reviewsCount: 142,
    isNew: true,
    inStock: true
  },
  {
    id: 'm-classic-1',
    name: 'Classic Derby Matte',
    gender: 'men',
    category: 'classic',
    price: 15500,
    image: 'https://images.prom.ua/3653812171_w640_h640_kozhanye-oksfordy-.jpg',
    sizes: [41, 42, 43, 44],
    colors: [
      { name: 'Каштановий', hex: '#7c2d12' },
      { name: 'Чорний', hex: '#18181b' }
    ],
    description: 'Стримані дербі для офісу, подій і smart casual образів. Матова поверхня, класична шнурівка і зручна посадка на кожен день.',
    rating: 4.9,
    reviewsCount: 88,
    inStock: true
  },
  {
    id: 'm-boot-1',
    name: 'Salomon Alphaglide Trail',
    gender: 'men',
    category: 'boots',
    price: 16500,
    originalPrice: 18000,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/1/9/198720367906_20-jpg/krosivki-dlja-bigu-cholovichi-salomon-s-lab-ultra-glide-1-5-white-fiery-red-black-1857444.jpg',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Пісочний', hex: '#d97706' },
      { name: 'Хакі', hex: '#166534' }
    ],
    description: 'Трейлова модель для лісових маршрутів, подорожей і активної ходьби. Підошва тримає зчеплення на нерівній поверхні, верх добре фіксує стопу.',
    rating: 4.7,
    reviewsCount: 114,
    inStock: true
  },
  {
    id: 'w-classic-1',
    name: 'Sergio Serrano Loafer',
    gender: 'women',
    category: 'classic',
    price: 14900,
    image: 'https://cdn.kasta.ua/image/1035/s3/supplier_provided_link/feed/eb5/122/053/475/af6/7c7/9bb/f65/d7b.jpeg',
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: 'Синій', hex: '#1d4ed8' },
      { name: 'Пудровий', hex: '#fed7aa' },
      { name: 'Чорний', hex: '#111827' }
    ],
    description: 'Акуратні лофери для роботи й повсякденних образів. Легко поєднуються з джинсами, брюками та сукнями.',
    rating: 4.9,
    reviewsCount: 95,
    isNew: true,
    inStock: true
  },
  {
    id: 'w-sneaker-1',
    name: 'Nike Court Vision Low',
    gender: 'women',
    category: 'sneakers',
    price: 11200,
    originalPrice: 13500,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
    sizes: [36, 37, 38, 39],
    colors: [
      { name: 'Лавандовий', hex: '#a78bfa' },
      { name: 'Рожевий', hex: '#fbcfe8' },
      { name: 'Білий', hex: '#f8fafc' }
    ],
    description: 'Повсякденні кросівки у баскетбольному стилі. Підходять для міста, навчання, прогулянок і простих образів на кожен день.',
    rating: 4.6,
    reviewsCount: 233,
    inStock: true
  },
  {
    id: 'w-boot-1',
    name: 'CMP Auryl Mid WP',
    gender: 'women',
    category: 'boots',
    price: 14200,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/8/0/8050243791014_20-jpg/chereviki-trekingovi-cholovichi-cmp-auryl-mid-wp-nero-piombo-1804635.jpg',
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: 'Темно-сірий', hex: '#374151' },
      { name: 'Коричневий', hex: '#b45309' }
    ],
    description: 'Трекінгові черевики з водозахисною мембраною. Підійдуть для прохолодної погоди, поїздок і довгих прогулянок.',
    rating: 4.8,
    reviewsCount: 62,
    inStock: true
  },
  {
    id: 'w-sandal-1',
    name: 'Skechers Prewitt Rigdon',
    gender: 'women',
    category: 'sandals',
    price: 4900,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/1/9/197627733807_20-jpg/sandali-cholovichi-skechers-prewitt-rigdon-brown-1482496.jpg',
    sizes: [35, 36, 37, 38, 39],
    colors: [
      { name: 'Рудий', hex: '#b45309' },
      { name: 'Чорний', hex: '#111827' }
    ],
    description: 'Легкі сандалі для літа, прогулянок і подорожей. М’яка устілка зменшує втому під час тривалого носіння.',
    rating: 4.5,
    reviewsCount: 47,
    inStock: true
  },
  {
    id: 'm-casual-1',
    name: 'Cognac StepLite Loafer',
    gender: 'men',
    category: 'classic',
    price: 13400,
    image: 'https://img.modivo.cloud/product(a/3/c/3/a3c3c816784fd58796cbc6a114634cdf6535048d_20_5906751618110.jpg,webp)/gino-rossi-tufli-eo-martino-03-126am-korichnevii-5906751618110.webp',
    sizes: [40, 41, 42, 43, 44],
    colors: [
      { name: 'Коньячний', hex: '#92400e' },
      { name: 'Темно-синій', hex: '#1e3a8a' }
    ],
    description: 'Шкіряні лофери для офісу, прогулянок і неформальних зустрічей. Без шнурівки, з м’якою підошвою та стильним видом.',
    rating: 4.7,
    reviewsCount: 76,
    inStock: true
  }
];
