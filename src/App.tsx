import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, RotateCcw, Search, Shirt, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';

import { SHOES_DATA } from './data';
import { CartItem, CategoryFilter, ColorOption, Shoe, SortOption } from './types';
import CartDrawer from './components/CartDrawer';
import PromoBanner from './components/PromoBanner';
import ShoeCard from './components/ShoeCard';
import ShoeDetailModal from './components/ShoeDetailModal';

const categoryOptions: Array<{ value: CategoryFilter; label: string }> = [
  { value: 'all', label: 'Усі товари' },
  { value: 'sneakers', label: 'Кеди та кросівки' },
  { value: 'classic', label: 'Туфлі та лофери' },
  { value: 'boots', label: 'Черевики' },
  { value: 'sandals', label: 'Сандалі' }
];

const categoryLabel: Record<Exclude<CategoryFilter, 'all'>, string> = {
  sneakers: 'Кросівки',
  classic: 'Класика',
  boots: 'Черевики',
  sandals: 'Сандалі'
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('step_shoe_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);
  const [activeShoeDetail, setActiveShoeDetail] = useState<Shoe | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartAnimateTrigger, setCartAnimateTrigger] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('step_shoe_cart', JSON.stringify(cart));
    setCartAnimateTrigger(true);
    const timer = setTimeout(() => setCartAnimateTrigger(false), 450);
    return () => clearTimeout(timer);
  }, [cart]);

  const filteredShoes = SHOES_DATA.filter((shoe) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = shoe.name.toLowerCase().includes(query) || shoe.description.toLowerCase().includes(query);
    const matchesGender = selectedGender === 'all' || shoe.gender === selectedGender;
    const matchesCategory = selectedCategory === 'all' || shoe.category === selectedCategory;
    const matchesPrice = shoe.price <= maxPrice;

    return matchesSearch && matchesGender && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return b.reviewsCount - a.reviewsCount;
  });

  const handleAddToCartDirect = (shoe: Shoe) => {
    const defaultSize = shoe.sizes[0];
    const defaultColor = shoe.colors[0];

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.shoe.id === shoe.id &&
          item.selectedSize === defaultSize &&
          item.selectedColor.hex === defaultColor.hex
      );

      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx].quantity += 1;
        return nextCart;
      }

      return [...prevCart, { shoe, selectedSize: defaultSize, selectedColor: defaultColor, quantity: 1 }];
    });
  };

  const handleAddToCartDetailed = (shoe: Shoe, size: number, color: ColorOption, quantity: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.shoe.id === shoe.id && item.selectedSize === size && item.selectedColor.hex === color.hex
      );

      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      }

      return [...prevCart, { shoe, selectedSize: size, selectedColor: color, quantity }];
    });
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }

    setCart((prevCart) => {
      const nextCart = [...prevCart];
      nextCart[index].quantity = newQty;
      return nextCart;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prevCart) => prevCart.filter((_, idx) => idx !== index));
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedGender('all');
    setSelectedCategory('all');
    setMaxPrice(25000);
    setSortBy('popular');
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const hasActiveFilters = selectedCategory !== 'all' || maxPrice < 25000 || searchQuery !== '';

  return (
    <div className="min-h-screen bg-[#fafaf9]" id="app-root-container">
      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex cursor-pointer items-center gap-1.5" onClick={handleResetAllFilters} id="brand-logo">
              <span className="font-display text-xl font-light uppercase tracking-[0.3em] text-stone-950">
                S T E P
              </span>
            </div>

            <div className="flex flex-1 items-center justify-end gap-3.5 md:flex-none">
              <div className="relative w-full max-w-[160px] sm:max-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Пошук..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="header-search-bar"
                  className="w-full border border-stone-200 bg-stone-50/50 py-1.5 pl-8 pr-4 text-xs tracking-wide text-stone-850 outline-none transition-all placeholder:text-stone-450 focus:border-stone-450 focus:bg-white"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              <motion.button
                animate={cartAnimateTrigger ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.35 }}
                onClick={() => setIsCartOpen(true)}
                id="btn-cart-trigger"
                className="relative flex h-9 w-9 items-center justify-center border border-stone-200 bg-white text-stone-850 transition-colors hover:bg-stone-50"
              >
                <ShoppingBag className="h-4 w-4" />
                {cartItemsCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center bg-stone-950 text-[9px] font-semibold text-white">
                    {cartItemsCount}
                  </span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8" id="main-content-wrapper">
        <PromoBanner />

        <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-4 md:hidden">
          <div className="flex gap-2">
            {[
              { value: 'all', label: 'Усі' },
              { value: 'men', label: 'Чоловіче' },
              { value: 'women', label: 'Жіноче' }
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setSelectedGender(item.value as 'all' | 'men' | 'women')}
                className={`px-3 py-1 text-xs uppercase tracking-wider ${
                  selectedGender === item.value ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="flex items-center gap-1.5 border border-stone-250 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-900"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Фільтри
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className={`self-start border border-stone-200 bg-white p-5 lg:sticky lg:top-24 lg:block lg:border-0 lg:bg-transparent lg:p-0 ${showFiltersMobile ? 'block' : 'hidden'}`}>
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <h3 className="flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-950">
                  <SlidersHorizontal className="h-4 w-4 text-stone-700" />
                  Фільтри
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetAllFilters}
                    className="flex cursor-pointer items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-stone-400 transition-colors hover:text-stone-900"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Скинути
                  </button>
                )}
              </div>

              <div className="space-y-3.5">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400">Категорії</h4>
                <div className="space-y-1">
                  {categoryOptions.map((cat) => {
                    const isCatSelected = selectedCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`flex w-full items-center justify-between border-b border-transparent py-2 text-xs font-light tracking-wide transition-all ${
                          isCatSelected ? 'border-stone-900/40 font-medium text-stone-950' : 'text-stone-500 hover:text-stone-900'
                        }`}
                      >
                        <span>{cat.label}</span>
                        {isCatSelected && <Check className="h-3.5 w-3.5 text-stone-950" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400">Ціна до</h4>
                  <span className="border border-stone-200 bg-stone-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-stone-900">
                    {maxPrice.toLocaleString('uk-UA')} грн
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="25000"
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  id="filter-price-range"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-none bg-stone-200 accent-stone-900"
                />
                <div className="flex justify-between text-[10px] font-light text-stone-450">
                  <span>від 5 000 грн</span>
                  <span>до 25 000 грн</span>
                </div>
              </div>

              <div className="space-y-2 border border-stone-200 bg-stone-50 p-4">
                <h5 className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-stone-900">
                  <Shirt className="h-3.5 w-3.5 text-stone-800" /> Примірка вдома
                </h5>
                <p className="text-[11.5px] font-light leading-relaxed text-stone-500">
                  Кур'єр зачекає до 15 хвилин, щоб ви могли перевірити розмір і посадку.
                </p>
              </div>
            </div>
          </aside>

          <section className="space-y-6 lg:col-span-3">
            <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-400">Каталог</span>
                <h2 className="mt-1 font-display text-lg font-light tracking-wide text-stone-950">
                  {selectedGender === 'all' ? 'Усі моделі' : selectedGender === 'men' ? 'Чоловіче взуття' : 'Жіноче взуття'}
                  <span className="ml-2 font-sans text-xs font-normal text-stone-400">
                    ({filteredShoes.length})
                  </span>
                </h2>
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <label htmlFor="catalog-sort" className="whitespace-nowrap text-xs font-light text-stone-450">Сортувати:</label>
                <div className="relative">
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="cursor-pointer appearance-none border border-stone-250 bg-white py-1.5 pl-3.5 pr-8 font-display text-xs font-medium text-stone-700 outline-none hover:border-stone-400"
                  >
                    <option value="popular">Популярні</option>
                    <option value="rating">За рейтингом</option>
                    <option value="price-asc">Дешевші спочатку</option>
                    <option value="price-desc">Дорожчі спочатку</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-light text-stone-450">Обрано:</span>
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1 border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs text-stone-750">
                    {categoryLabel[selectedCategory]}
                    <button onClick={() => setSelectedCategory('all')} className="ml-1 cursor-pointer hover:text-stone-950"><X className="h-3 w-3" /></button>
                  </span>
                )}
                {maxPrice < 25000 && (
                  <span className="inline-flex items-center gap-1 border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs text-stone-750">
                    до {maxPrice.toLocaleString('uk-UA')} грн
                    <button onClick={() => setMaxPrice(25000)} className="ml-1 cursor-pointer hover:text-stone-950"><X className="h-3 w-3" /></button>
                  </span>
                )}
                {searchQuery !== '' && (
                  <span className="inline-flex items-center gap-1 border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs text-stone-750">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="ml-1 cursor-pointer hover:text-stone-950"><X className="h-3 w-3" /></button>
                  </span>
                )}
              </div>
            )}

            <AnimatePresence>
              {filteredShoes.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-dashed border-stone-300 bg-white px-4 py-16 text-center"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-stone-200 text-stone-400">
                    <X className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-900">Нічого не знайдено</h4>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-stone-450">
                    Спробуйте прибрати частину фільтрів або змінити запит у пошуку.
                  </p>
                  <button
                    onClick={handleResetAllFilters}
                    className="mt-6 border border-stone-900 bg-stone-900 px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-widest text-white hover:bg-stone-800"
                  >
                    Скинути фільтри
                  </button>
                </motion.div>
              ) : (
                <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                  {filteredShoes.map((shoe) => (
                    <ShoeCard
                      key={shoe.id}
                      shoe={shoe}
                      onOpenDetails={(s) => setActiveShoeDetail(s)}
                      onAddToCartDirect={handleAddToCartDirect}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>

      <footer className="mt-20 border-t border-stone-250 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 sm:text-left lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="space-y-4">
              <span className="font-display text-lg font-light uppercase tracking-[0.3em] text-stone-950">S T E P</span>
              <p className="text-xs font-light leading-relaxed text-stone-500">
                Інтернет-магазин взуття для щоденного носіння. Підбираємо прості, зручні моделі без зайвого декору.
              </p>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Каталог</h5>
              <ul className="mt-4 space-y-2 text-xs font-light text-stone-500">
                <li className="cursor-pointer hover:text-stone-950" onClick={() => { setSelectedCategory('sneakers'); setSelectedGender('all'); }}>Кеди та кросівки</li>
                <li className="cursor-pointer hover:text-stone-950" onClick={() => { setSelectedCategory('classic'); setSelectedGender('all'); }}>Туфлі та лофери</li>
                <li className="cursor-pointer hover:text-stone-950" onClick={() => { setSelectedCategory('boots'); setSelectedGender('all'); }}>Черевики</li>
                <li className="cursor-pointer hover:text-stone-950" onClick={() => { setSelectedCategory('sandals'); setSelectedGender('all'); }}>Сандалі</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Покупцям</h5>
              <ul className="mt-4 space-y-2 text-xs font-light text-stone-500">
                <li className="cursor-pointer hover:text-stone-950">Оплата і доставка</li>
                <li className="cursor-pointer hover:text-stone-950">Догляд за взуттям</li>
                <li className="cursor-pointer hover:text-stone-950">Повернення та обмін</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Контакти</h5>
              <div className="mt-4 space-y-2 text-xs font-light text-stone-500">
                <p>Щодня з 09:00 до 22:00</p>
                <p className="pt-1 font-mono text-sm font-semibold leading-none text-stone-900">+380 (800) 555-35-35</p>
                <p className="cursor-pointer hover:underline">support@step-footwear.ua</p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-100 pt-6 text-[10px] font-light uppercase tracking-wider text-stone-400 sm:flex-row">
            <p>© {new Date().getFullYear()} STEP Footwear.</p>
            <div className="flex gap-4">
              <span className="cursor-pointer hover:text-stone-850">Умови покупки</span>
              <span className="cursor-pointer hover:text-stone-850">Політика конфіденційності</span>
            </div>
          </div>
        </div>
      </footer>

      <ShoeDetailModal
        shoe={activeShoeDetail}
        onClose={() => setActiveShoeDetail(null)}
        onAddToCart={handleAddToCartDetailed}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
