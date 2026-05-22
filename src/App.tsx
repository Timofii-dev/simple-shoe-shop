import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ShoppingBag, 
  SlidersHorizontal, 
  X, 
  ChevronDown, 
  Check, 
  RotateCcw,
  Sparkles,
  Shirt,
  MapPin
} from 'lucide-react';

import { SHOES_DATA } from './data';
import { Shoe, CartItem, CategoryFilter, SortOption, ColorOption } from './types';
import ShoeCard from './components/ShoeCard';
import ShoeDetailModal from './components/ShoeDetailModal';
import CartDrawer from './components/CartDrawer';
import PromoBanner from './components/PromoBanner';

export default function App() {
  // --- STATE ENGINES ---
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
  
  // Modal states
  const [activeShoeDetail, setActiveShoeDetail] = useState<Shoe | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cartAnimateTrigger, setCartAnimateTrigger] = useState<boolean>(false);

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('step_shoe_cart', JSON.stringify(cart));
    // Trigger bounce animation indicator
    setCartAnimateTrigger(true);
    const timer = setTimeout(() => setCartAnimateTrigger(false), 450);
    return () => clearTimeout(timer);
  }, [cart]);

  // --- FILTERS & SORTING LOGIC ---
  const filteredShoes = SHOES_DATA.filter((shoe) => {
    const matchesSearch = shoe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          shoe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGender = selectedGender === 'all' || shoe.gender === selectedGender;
    const matchesCategory = selectedCategory === 'all' || shoe.category === selectedCategory;
    const matchesPrice = shoe.price <= maxPrice;
    
    return matchesSearch && matchesGender && matchesCategory && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    // 'popular'
    return b.reviewsCount - a.reviewsCount;
  });

  // --- CART OPERATIONS ---
  const handleAddToCartDirect = (shoe: Shoe) => {
    const defaultSize = shoe.sizes[0];
    const defaultColor = shoe.colors[0];

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.shoe.id === shoe.id && 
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
        (item) => item.shoe.id === shoe.id && 
                  item.selectedSize === size && 
                  item.selectedColor.hex === color.hex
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

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedGender('all');
    setSelectedCategory('all');
    setMaxPrice(25000);
    setSortBy('popular');
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fafaf9]" id="app-root-container">
      
      {/* --- TOP BRANDING MINI BANNER --- */}


      {/* --- SITE NAVIGATION HEADER --- */}
      <header className="sticky top-0 z-40 border-b border-stone-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            
            {/* Logo */}
            <div className="flex items-center gap-1.5 cursor-pointer" onClick={handleResetAllFilters} id="brand-logo">
              <span className="font-display text-xl font-light tracking-[0.3em] text-stone-950 uppercase">
                S T E P
              </span>
            </div>

            {/* Gender Filters in Header */}

            {/* Right Header: Search Bar & Cart triggering */}
            <div className="flex flex-1 md:flex-none items-center justify-end gap-3.5">
              
              {/* Responsive Header Search Box */}
              <div className="relative w-full max-w-[160px] sm:max-w-[200px]">
                <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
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
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-stone-400 hover:text-stone-800"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Shopping Cart Trigger */}
              <motion.button
                animate={cartAnimateTrigger ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.35 }}
                onClick={() => setIsCartOpen(true)}
                id="btn-cart-trigger"
                className="relative flex h-9 w-9 items-center justify-center border border-stone-200 bg-white text-stone-850 transition-colors hover:bg-stone-50"
              >
                <ShoppingBag className="h-4 w-4" />
                
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center bg-stone-950 text-[9px] font-semibold text-white">
                    {cartItemsCount}
                  </span>
                )}
              </motion.button>
            </div>

          </div>
        </div>
      </header>

      {/* --- MAIN PAGE LAYOUT WRAPPER --- */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8" id="main-content-wrapper">
        
        {/* Hero Interactive Promotion Section */}
        <PromoBanner />

        {/* Dynamic Navigation Mobile Filter triggers */}
        <div className="flex md:hidden items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedGender('all')}
              className={`px-3 py-1 text-xs uppercase tracking-wider ${
                selectedGender === 'all' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'
              }`}
            >
              Усі
            </button>
            <button
              onClick={() => setSelectedGender('men')}
              className={`px-3 py-1 text-xs uppercase tracking-wider ${
                selectedGender === 'men' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'
              }`}
            >
              Чоловіче
            </button>
            <button
              onClick={() => setSelectedGender('women')}
              className={`px-3 py-1 text-xs uppercase tracking-wider ${
                selectedGender === 'women' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600'
              }`}
            >
              Жіноче
            </button>
          </div>

          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="flex items-center gap-1.5 border border-stone-250 bg-white px-3 py-1 text-xs font-semibold text-stone-900 uppercase tracking-wider"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Фільтри
          </button>
        </div>

        {/* --- GRID SYSTEM: SIDEBAR & PRODUCT LISTS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* --- LEFT COL: SIDEBAR FILTERS (DESKTOP) --- */}
          <aside className={`lg:block ${showFiltersMobile ? 'block' : 'hidden'} lg:sticky lg:top-24 self-start space-y-6 z-10 bg-white lg:bg-transparent p-5 lg:p-0 border border-stone-200 lg:border-0`}>
            
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h3 className="font-display text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-950 flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-stone-700" />
                Фільтри
              </h3>
              {(selectedCategory !== 'all' || maxPrice < 25000 || searchQuery !== '') && (
                <button
                  onClick={handleResetAllFilters}
                  className="text-[10px] uppercase font-semibold tracking-wider text-stone-400 hover:text-stone-900 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Скинути
                </button>
              )}
            </div>

            {/* Category selection */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400">Категорії</h4>
              <div className="space-y-1">
                {[
                  { value: 'all', label: 'Уся лінійка MODEL' },
                  { value: 'sneakers', label: 'Кеди та Кросівки' },
                  { value: 'classic', label: 'Класичні туфлі' },
                  { value: 'boots', label: 'Стильні Черевики' },
                  { value: 'sandals', label: 'Літні босоніжки' }
                ].map((cat) => {
                  const isCatSelected = selectedCategory === cat.value;
                  return (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value as CategoryFilter)}
                      className={`flex w-full items-center justify-between py-2 text-xs font-light tracking-wide transition-all border-b border-transparent ${
                        isCatSelected
                          ? 'text-stone-950 font-medium border-stone-900/40'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {isCatSelected && <Check className="h-3.5 w-3.5 text-stone-950" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Slider Range Selection */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-400">Вартість до</h4>
                <span className="font-mono text-xs font-semibold text-stone-900 bg-stone-100 px-2.5 py-0.5 border border-stone-200">
                  {maxPrice.toLocaleString('ru-RU')} грн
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
                className="w-full accent-stone-900 cursor-pointer h-1.5 bg-stone-200 rounded-none appearance-none"
              />
              <div className="flex justify-between text-[10px] text-stone-450 font-light">
                <span>від 5k грн</span>
                <span>до 25k грн</span>
              </div>
            </div>

            {/* Mini Informational support card */}
            <div className="border border-stone-200 bg-stone-50 p-4 space-y-2">
              <h5 className="text-[10px] font-bold text-stone-900 uppercase tracking-widest flex items-center gap-1.5">
                <Shirt className="h-3.5 w-3.5 text-stone-800" /> Домашня примірка
              </h5>
              <p className="text-[11.5px] text-stone-500 leading-relaxed font-light">
                Наш кур&#39;єр привезе коробку та зачекає до 15 хвилин у затишку вашого дому. Залишайте собі лише ідеально підходящі силуети.
              </p>
            </div>

          </aside>

          {/* --- RIGHT COL: PRODUCT CATALOG LISTS --- */}
          <section className="lg:col-span-3 space-y-6">
            
            {/* Utility Ribbon: Results count & Sort menu */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-200 pb-5">
              <div>
                <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-[0.15em]">Колекційна лінія</span>
                <h2 className="font-display text-lg font-light text-stone-950 tracking-wide mt-1">
                  {selectedGender === 'all' ? 'Вся колекція' : selectedGender === 'men' ? 'Чоловічий каталог' : 'Жіночий каталог'}
                  <span className="ml-2 font-sans text-xs font-normal text-stone-400">
                    ({filteredShoes.length} позицій)
                  </span>
                </h2>
              </div>

              {/* Sorting menu select */}
              <div className="flex items-center justify-end gap-2.5">
                <label htmlFor="catalog-sort" className="text-xs text-stone-450 font-light whitespace-nowrap">Сортувати за:</label>
                <div className="relative">
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none font-display text-xs font-medium text-stone-700 bg-white border border-stone-250 py-1.5 pl-3.5 pr-8 outline-none cursor-pointer hover:border-stone-400"
                  >
                    <option value="popular">Популярністю</option>
                    <option value="rating">Високим рейтингом</option>
                    <option value="price-asc">Спочатку дешевші</option>
                    <option value="price-desc">Спочатку преміальні</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 pointer-events-none text-stone-400" />
                </div>
              </div>
            </div>

            {/* Active filtering Badges */}
            {(selectedCategory !== 'all' || maxPrice < 25000 || searchQuery !== '') && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs text-stone-450 font-light">Активні фільтри:</span>
                
                {selectedCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-0.5 text-xs text-stone-750">
                    Категорія: {selectedCategory === 'sneakers' ? 'Кросівки' : selectedCategory === 'classic' ? 'Класика' : selectedCategory === 'boots' ? 'Черевики' : 'Сандалі'}
                    <button onClick={() => setSelectedCategory('all')} className="hover:text-stone-950 cursor-pointer ml-1"><X className="h-3 w-3" /></button>
                  </span>
                )}

                {maxPrice < 25000 && (
                  <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-0.5 text-xs text-stone-750">
                    До {maxPrice.toLocaleString('ru-RU')} грн
                    <button onClick={() => setMaxPrice(25000)} className="hover:text-stone-950 cursor-pointer ml-1"><X className="h-3 w-3" /></button>
                  </span>
                )}

                {searchQuery !== '' && (
                  <span className="inline-flex items-center gap-1 bg-stone-100 border border-stone-200 px-2.5 py-0.5 text-xs text-stone-750">
                    Пошук: &quot;{searchQuery}&quot;
                    <button onClick={() => setSearchQuery('')} className="hover:text-stone-950 cursor-pointer ml-1"><X className="h-3 w-3" /></button>
                  </span>
                )}
              </div>
            )}

            {/* Empty Showcase display */}
            <AnimatePresence>
              {filteredShoes.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-dashed border-stone-300 bg-white py-16 px-4 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center border border-stone-200 text-stone-400 mb-4">
                    <X className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-stone-900">Не знайдено моделей</h4>
                  <p className="mt-2 text-xs text-stone-450 max-w-sm mx-auto leading-relaxed">
                    Заданим параметрам пошуку не відповідає жоден товар. Будь ласка, спростіть вимоги фільтрації.
                  </p>
                  <button
                    onClick={handleResetAllFilters}
                    className="mt-6 border border-stone-900 bg-stone-900 px-5 py-2.5 font-display text-[11px] font-semibold text-white uppercase tracking-widest hover:bg-stone-850"
                  >
                    Скинути налаштування фільтрів
                  </button>
                </motion.div>
              ) : (
                /* Primary Products dynamic Grid list representation */
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                >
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

      {/* --- FOOTER RETAIL SIGNATURES --- */}
      <footer className="mt-20 border-t border-stone-250 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <span className="font-display text-lg font-light tracking-[0.3em] text-stone-950 uppercase">S T E P</span>
              <p className="text-xs text-stone-500 leading-relaxed font-light">
                Концептуальний бутик взуттєвої естетики. Тільки справжні колекції світових брендів із сервісом примірки в будь-якому куточку вашого дому.
              </p>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Каталог моделей</h5>
              <ul className="mt-4 space-y-2 text-xs text-stone-500 font-light">
                <li className="hover:text-stone-950 cursor-pointer" onClick={() => { setSelectedCategory('sneakers'); setSelectedGender('all'); }}>Спортивне взуття</li>
                <li className="hover:text-stone-950 cursor-pointer" onClick={() => { setSelectedCategory('classic'); setSelectedGender('all'); }}>Ділове взуття та лофери</li>
                <li className="hover:text-stone-950 cursor-pointer" onClick={() => { setSelectedCategory('boots'); setSelectedGender('all'); }}>Зимовий каталог черевиків</li>
                <li className="hover:text-stone-950 cursor-pointer" onClick={() => { setSelectedCategory('sandals'); setSelectedGender('all'); }}>Літні босоніжки та сандалі</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Інформаційний розділ</h5>
              <ul className="mt-4 space-y-2 text-xs text-stone-500 font-light">
                <li className="hover:text-stone-950 cursor-pointer">Гарантія справжності</li>
                <li className="hover:text-stone-950 cursor-pointer">Догляд за взуттям</li>
                <li className="hover:text-stone-950 cursor-pointer">Повернення та обмін</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-stone-900">Зв'яжіться з нами</h5>
              <div className="mt-4 space-y-2 text-xs text-stone-500 font-light">
                <p>Щодня з 09:00 до 22:00</p>
                <p className="font-semibold text-stone-900 font-mono text-sm leading-none pt-1">+380 (800) 555-35-35</p>
                <p className="hover:underline cursor-pointer">support@step-footwear.ua</p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-stone-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-stone-400 uppercase tracking-wider font-light">
            <p>© {new Date().getFullYear()} STEP Premium Footwear.</p>
            <div className="flex gap-4">
              <span className="hover:text-stone-850 cursor-pointer">Умови оферти</span>
              <span className="hover:text-stone-850 cursor-pointer">Конфіденційність</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- FLOATING DETAILS DRAWER AND MODAL OVERLAYS --- */}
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
        onClearCart={handleClearCart}
      />

    </div>
  );
}
