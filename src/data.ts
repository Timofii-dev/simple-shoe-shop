import { Shoe } from './types';

export const SHOES_DATA: Shoe[] = [
  {
    id: 'm-run-1',
    name: 'Кросівки для бігу чоловічі HOKA Bondi 9 skyward',
    gender: 'men',
    category: 'sneakers',
    price: 12900,
    originalPrice: 15900,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Вибуховий Червоний', hex: '#dc2626' },
      { name: 'Опівнічний Чорний', hex: '#0f172a' },
      { name: 'Неоновий Синій', hex: '#2563eb' }
    ],
    description: 'Чоловічі кросівки HOKA Bondi 9 Skyward — максимально амортизована бігова модель для довгих дистанцій і щоденних пробіжок. Вони забезпечують дуже м’яку посадку, високий рівень комфорту та зниження ударного навантаження на суглоби. Підходять для повільного та стабільного бігу, відновлювальних тренувань і тривалого носіння протягом дня.',
    rating: 4.8,
    reviewsCount: 142,
    isNew: true,
    inStock: true
  },
  {
    id: 'm-classic-1',
    name: 'Матові Оксфорди Classic Derby',
    gender: 'men',
    category: 'classic',
    price: 15500,
    image: 'https://images.prom.ua/3653812171_w640_h640_kozhanye-oksfordy-.jpg',
    sizes: [41, 42, 43, 44],
    colors: [
      { name: 'Шляхетний Каштан', hex: '#7c2d12' },
      { name: 'Глибокий Чорний', hex: '#18181b' }
    ],
    description: 'Чоловічі Classic Derby — це класичні туфлі для формального та напівформального стилю. Вони мають стриманий дизайн із матовою поверхнею, акуратною шнурівкою та універсальним силуетом. Забезпечують комфортну посадку стопи та підходять для офісу, ділових зустрічей, святкових подій або повсякденного елегантного стилю, поєднуючи стиль і зручність.',
    rating: 4.9,
    reviewsCount: 88,
    inStock: true
  },
  {
    id: 'm-boot-1',
    name: 'Черевики для трейлу Salomon Alphaglide ',
    gender: 'men',
    category: 'boots',
    price: 16500,
    originalPrice: 18000,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/1/9/198720367906_20-jpg/krosivki-dlja-bigu-cholovichi-salomon-s-lab-ultra-glide-1-5-white-fiery-red-black-1857444.jpg',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: 'Пустельний Пісочний', hex: '#d97706' },
      { name: 'Армійський Хакі', hex: '#166534' }
    ],
    description: 'Чоловічі черевики для трейлу Salomon Alphaglide — це універсальна модель для бігу та ходьби по пересіченій місцевості. Вони забезпечують надійне зчеплення з поверхнею, стабільність стопи та захист від каміння й нерівностей. Підходять для трейлових пробіжок, лісових маршрутів і активного відпочинку на складному рельєфі, поєднуючи комфорт і зносостійкість.',
    rating: 4.7,
    reviewsCount: 114,
    inStock: true
  },
  {
    id: 'w-classic-1',
    name: 'Туфлі чоловічі Sergio Serrano',
    gender: 'women',
    category: 'classic',
    price: 14900,
    image: 'https://cdn.kasta.ua/image/1035/s3/supplier_provided_link/feed/eb5/122/053/475/af6/7c7/9bb/f65/d7b.jpeg',
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: 'Королівський Синій', hex: '#1d4ed8' },
      { name: 'Ніжна Пудра', hex: '#fed7aa' },
      { name: 'Класичний Чорний', hex: '#111827' }
    ],
    description: 'Кросівки чоловічі Mizuno Wave Exceed Light 2 — легка та зручна модель для спорту й активного руху. Вони забезпечують хорошу амортизацію, підтримку стопи та комфорт під час гри чи тренувань. Підходять для швидких переміщень і тривалого використання без зайвого навантаження на ноги.',
    rating: 4.9,
    reviewsCount: 95,
    isNew: true,
    inStock: true
  },
  {
    id: 'w-sneaker-1',
    name: 'Чоловічі кросівки Nike Court Vision Low Next Nature',
    gender: 'women',
    category: 'sneakers',
    price: 11200,
    originalPrice: 13500,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
    sizes: [36, 37, 38, 39],
    colors: [
      { name: 'Ніжна Лаванда', hex: '#a78bfa' },
      { name: 'Зефірний Рожевий', hex: '#fbcfe8' },
      { name: 'Чистий Білий', hex: '#f8fafc' }
    ],
    description: 'Чоловічі кросівки Nike Court Vision Low Next Nature — стильна повсякденна модель у баскетбольному дизайні. Вони забезпечують базовий комфорт, міцну фіксацію стопи та зносостійкість для щоденного використання. Підходять для міста, школи або прогулянок, але не розраховані на інтенсивні спортивні навантаження чи тренування.',
    rating: 4.6,
    reviewsCount: 233,
    inStock: true
  },
  {
    id: 'w-boot-1',
    name: 'Черевики трекінгові чоловічі CMP Auryl Mid Wp',
    gender: 'women',
    category: 'boots',
    price: 14200,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/8/0/8050243791014_20-jpg/chereviki-trekingovi-cholovichi-cmp-auryl-mid-wp-nero-piombo-1804635.jpg',
    sizes: [36, 37, 38, 39, 40],
    colors: [
      { name: 'Вугільний Темний', hex: '#374151' },
      { name: 'Медовий Коричневий', hex: '#b45309' }
    ],
    description: 'Чоловічі трекингові черевики CMP Auryl Mid WP — це водонепроникна модель для походів і активного відпочинку. Вони забезпечують надійну фіксацію стопи, хороше зчеплення з різними типами поверхонь і захист від вологи завдяки мембрані WP. Підходять для трекінгу, гірських маршрутів і довгих прогулянок по складному рельєфу, поєднуючи міцність, комфорт і стабільність.',
    rating: 4.8,
    reviewsCount: 62,
    inStock: true
  },
  {
    id: 'w-sandal-1',
    name: 'Сандалі чоловічі SKECHERS Prewitt Rigdon',
    gender: 'women',
    category: 'sandals',
    price: 4900,
    image: 'https://sportano.ua/img/986c30c27a3d26a3ee16c136f92f4ff5/1/9/197627733807_20-jpg/sandali-cholovichi-skechers-prewitt-rigdon-brown-1482496.jpg',
    sizes: [35, 36, 37, 38, 39],
    colors: [
      { name: 'Руда Засмага', hex: '#b45309' },
      { name: 'Темний Ебен', hex: '#111827' }
    ],
    description: 'Чоловічі сандалі Skechers Prewitt Rigdon — це легка повсякденна модель для теплої погоди та активного відпочинку. Вони забезпечують комфортну посадку стопи, хорошу вентиляцію та м’яку амортизацію під час ходьби. Підходять для прогулянок, подорожей і щоденного використання влітку, поєднуючи зручність, практичність і легкість.',
    rating: 4.5,
    reviewsCount: 47,
    inStock: true
  },
  {
    id: 'm-casual-1',
    name: 'Шкіряні Лофери Cognac StepLite',
    gender: 'men',
    category: 'classic',
    price: 13400,
    image: 'https://img.modivo.cloud/product(a/3/c/3/a3c3c816784fd58796cbc6a114634cdf6535048d_20_5906751618110.jpg,webp)/gino-rossi-tufli-eo-martino-03-126am-korichnevii-5906751618110.webp',
    sizes: [40, 41, 42, 43, 44],
    colors: [
      { name: 'Теплий Коньячний', hex: '#92400e' },
      { name: 'Опівнічний Синій', hex: '#1e3a8a' }
    ],
    description: 'Чоловічі шкіряні лофери Cognac StepLite — це класичне взуття у повсякденному та smart-casual стилі. Вони виготовлені з натуральної шкіри, мають зручну конструкцію без шнурівки та м’яку підошву для комфортного носіння. Підходять для офісу, прогулянок і неформальних подій, поєднуючи елегантний вигляд, практичність і комфорт протягом усього дня.',
    rating: 4.7,
    reviewsCount: 76,
    inStock: true
  }
];
