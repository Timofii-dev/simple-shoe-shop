import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeftRight, Check, Minus, Plus, Star, Truck, X } from 'lucide-react';
import { ColorOption, Shoe } from '../types';

interface ShoeDetailModalProps {
  shoe: Shoe | null;
  onClose: () => void;
  onAddToCart: (shoe: Shoe, size: number, color: ColorOption, quantity: number) => void;
}

type ShoeSpecs = {
  brand: string;
  season: string;
  material: string;
  lining: string;
  cushioning: string;
  factory: string;
};

const SHOE_SPECS: Record<string, ShoeSpecs> = {
  'm-run-1': {
    brand: 'HOKA',
    season: 'Весна / літо',
    material: 'Дихаючий сітчастий текстиль',
    lining: "М'який спортивний текстиль",
    cushioning: 'Максимальна піна EVA',
    factory: "В'єтнам"
  },
  'm-classic-1': {
    brand: 'Classic Derby',
    season: 'Демісезон',
    material: 'Матова натуральна шкіра',
    lining: 'Шкіряна підкладка',
    cushioning: 'Класична устілка з підтримкою',
    factory: 'Португалія'
  },
  'm-boot-1': {
    brand: 'Salomon',
    season: 'Літо',
    material: 'Зносостійкий технічний текстиль',
    lining: 'Утеплений трейловий текстиль',
    cushioning: 'Trail EVA + стабілізатор стопи',
    factory: 'Китай'
  },
  'w-classic-1': {
    brand: 'Sergio Serrano',
    season: 'Демісезон',
    material: 'Натуральна шкіра з рельєфом',
    lining: "Класична устілка з підтримкою",
    cushioning: 'Wave Plate + EVA',
    factory: "В'єтнам"
  },
  'w-sneaker-1': {
    brand: 'Nike',
    season: 'Цілорічний',
    material: 'Штучна шкіра та текстиль',
    lining: "М'який текстиль",
    cushioning: 'Пінна устілка',
    factory: 'Індонезія'
  },
  'w-boot-1': {
    brand: 'CMP Auryl',
    season: 'Осінь / зима',
    material: 'Вологостійка замша',
    lining: 'Тепла текстильна підкладка',
    cushioning: "М'яка устілка + гумова підошва",
    factory: 'Італія'
  },
  'w-sandal-1': {
    brand: 'SKECHERS Prewitt',
    season: 'Літо',
    material: 'Натуральна рельєфна шкіра',
    lining: 'Шкіряна устілка',
    cushioning: 'Гнучка плоска підошва',
    factory: 'Іспанія'
  },
  'm-casual-1': {
    brand: 'Cognac StepLite',
    season: 'Весна / осінь',
    material: 'Натуральна шкіра',
    lining: "М'яка шкіряна підкладка",
    cushioning: 'Легка амортизуюча підошва',
    factory: 'Португалія'
  }
};

const FALLBACK_SPECS: ShoeSpecs = {
  brand: 'Studio Boutique',
  season: 'Цілорічний',
  material: 'Натуральна шкіра',
  lining: "М'який текстиль",
  cushioning: 'EVA',
  factory: 'Італія / Португалія'
};

export default function ShoeDetailModal({ shoe, onClose, onAddToCart }: ShoeDetailModalProps) {
  if (!shoe) return null;

  const specs = SHOE_SPECS[shoe.id] ?? FALLBACK_SPECS;
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'delivery'>('desc');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isAddedSuccess, setIsAddedSuccess] = useState<boolean>(false);

  useEffect(() => {
    setSelectedSize(null);
    setQuantity(1);
    setActiveTab('desc');
    setValidationError(null);
    setIsAddedSuccess(false);
  }, [shoe]);

  const handleAddToCartSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedSize === null) {
      setValidationError('Будь ласка, виберіть розмір взуття');
      return;
    }

    setValidationError(null);
    onAddToCart(shoe, selectedSize, shoe.colors[0], quantity);
    setIsAddedSuccess(true);
    setTimeout(() => setIsAddedSuccess(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-stone-900/40 p-4 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          transition={{ duration: 0.25 }}
          id="shoe-detail-modal-container"
          className="relative z-10 w-full max-w-4xl overflow-hidden rounded-xs border border-stone-200 bg-white shadow-2xl"
        >
          <button
            onClick={onClose}
            id="btn-close-details-modal"
            className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center border border-stone-200 bg-white text-stone-400 hover:text-stone-850 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative bg-stone-50 p-8 flex items-center justify-center min-h-[350px] md:min-h-[500px] border-r border-stone-100">
              <motion.img
                key={shoe.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={shoe.image}
                alt={shoe.name}
                referrerPolicy="no-referrer"
                className="max-h-[380px] w-full object-contain filter drop-shadow-lg"
              />
            </div>

            <div className="p-8 md:p-10 flex flex-col justify-between max-h-[85vh] overflow-y-auto bg-white">
              <div>
                <div className="flex items-center justify-start text-[11px] font-medium text-stone-500">
                  <div className="flex items-center gap-1.5 whitespace-nowrap bg-stone-50 text-stone-700 px-2.5 py-1 border border-stone-200">
                    <Star className="h-3.5 w-3.5 shrink-0 fill-stone-700 text-transparent" />
                    <span>{shoe.rating} ({shoe.reviewsCount} відгуків)</span>
                  </div>
                </div>

                <h2 className="mt-4 font-display text-xl font-light text-stone-950 tracking-wide leading-tight">
                  {shoe.name}
                </h2>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-2xl font-semibold text-stone-950">
                    {shoe.price.toLocaleString('ru-RU')} грн
                  </span>
                  {shoe.originalPrice && (
                    <span className="text-sm text-stone-400 line-through font-light">
                      {shoe.originalPrice.toLocaleString('ru-RU')} грн
                    </span>
                  )}
                </div>

                <div className="mt-6 border-b border-stone-100 flex gap-6 text-xs tracking-wider uppercase">
                  <button
                    onClick={() => setActiveTab('desc')}
                    className={`pb-2.5 font-semibold transition-all ${
                      activeTab === 'desc'
                        ? 'text-stone-950 border-b border-stone-950'
                        : 'text-stone-400 hover:text-stone-800'
                    }`}
                  >
                    Опис
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2.5 font-semibold transition-all ${
                      activeTab === 'specs'
                        ? 'text-stone-950 border-b border-stone-950'
                        : 'text-stone-400 hover:text-stone-800'
                    }`}
                  >
                    Характеристики
                  </button>
                  <button
                    onClick={() => setActiveTab('delivery')}
                    className={`pb-2.5 font-semibold transition-all ${
                      activeTab === 'delivery'
                        ? 'text-stone-950 border-b border-stone-950'
                        : 'text-stone-400 hover:text-stone-800'
                    }`}
                  >
                    Доставка
                  </button>
                </div>

                <div className="mt-4 min-h-[96px]">
                  {activeTab === 'desc' && (
                    <p className="text-xs leading-relaxed text-stone-500 font-light">
                      {shoe.description}
                    </p>
                  )}

                  {activeTab === 'specs' && (
                    <ul className="grid grid-cols-1 gap-2 border border-stone-150 bg-stone-50 p-4 text-[11px] font-mono sm:grid-cols-2">
                      <li><span className="text-stone-400">Бренд:</span> <strong className="text-stone-700 font-medium">{specs.brand}</strong></li>
                      <li><span className="text-stone-400">Сезон:</span> <strong className="text-stone-700 font-medium">{specs.season}</strong></li>
                      <li><span className="text-stone-400">Матеріал:</span> <strong className="text-stone-700 font-medium">{specs.material}</strong></li>
                      <li><span className="text-slate-400">Всередині:</span> <strong className="text-stone-700 font-medium">{specs.lining}</strong></li>
                      <li><span className="text-stone-400">Амортизація:</span> <strong className="text-stone-700 font-medium">{specs.cushioning}</strong></li>
                      <li><span className="text-stone-400">Фабрика:</span> <strong className="text-stone-700 font-medium">{specs.factory}</strong></li>
                    </ul>
                  )}

                  {activeTab === 'delivery' && (
                    <div className="space-y-3 text-xs text-stone-500 font-light">
                      <div className="flex items-start gap-2">
                        <Truck className="h-4 w-4 text-stone-700 shrink-0 mt-0.5" />
                        <span><strong>Безкоштовна експрес-доставка</strong> від 15 000 грн.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <ArrowLeftRight className="h-4 w-4 text-stone-700 shrink-0 mt-0.5" />
                        <span><strong>Спрощений обмін / повернення</strong> до 14 календарних днів.</span>
                      </div>
                    </div>
                  )}
                </div>

                <form onSubmit={handleAddToCartSubmit} className="mt-6 space-y-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-stone-800">Розмір</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {shoe.sizes.map((size) => {
                        const isSizeSelected = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => {
                              setSelectedSize(size);
                              setValidationError(null);
                            }}
                            id={`btn-size-select-${size}`}
                            className={`flex h-10 min-w-[44px] items-center justify-center rounded-none border font-display text-xs font-medium transition-all ${
                              isSizeSelected
                                ? 'bg-stone-900 border-stone-900 text-white'
                                : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400 hover:bg-stone-50'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {shoe.inStock && (
                    <div className="flex items-center gap-4 border-t border-stone-100 pt-5">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-stone-800">Кількість:</span>
                        <div className="mt-1.5 flex h-10 items-center border border-stone-250 bg-stone-50 p-1">
                          <button
                            type="button"
                            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                            id="btn-qty-minus"
                            className="flex h-8 w-8 items-center justify-center text-stone-500 hover:bg-white transition-all animate-none"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-display text-xs text-stone-800 font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity((current) => current + 1)}
                            id="btn-qty-plus"
                            className="flex h-8 w-8 items-center justify-center text-stone-500 hover:bg-white transition-all animate-none"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col justify-end pt-5">
                        <AnimatePresence>
                          {validationError && (
                            <motion.div
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="text-[11px] font-medium text-red-650 mb-1.5"
                            >
                              {validationError}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <button
                          type="submit"
                          id="submit-to-cart-drawer"
                          className={`w-full h-11 rounded-none font-display text-xs font-semibold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                            isAddedSuccess
                              ? 'bg-stone-800 text-white'
                              : 'bg-stone-900 hover:bg-stone-800 text-white active:scale-98'
                          }`}
                        >
                          {isAddedSuccess ? (
                            <>
                              <Check className="h-4 w-4" /> Додано до кошика
                            </>
                          ) : (
                            <>До кошика - {(shoe.price * quantity).toLocaleString('ru-RU')} грн</>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {!shoe.inStock && (
                    <div className="border border-stone-200 bg-stone-50 p-4 text-center">
                      <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">
                        Цього товару немає в наявності
                      </p>
                      <button
                        type="button"
                        id="btn-back-notify"
                        className="mt-2 text-xs text-stone-800 underline hover:text-stone-950"
                      >
                        Повідомити про надходження
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
