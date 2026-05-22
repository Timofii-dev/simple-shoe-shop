import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, Gift, Check, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [orderId, setOrderId] = useState<string>('');
  const [receiptCode, setReceiptCode] = useState<string>('');

  const subTotal = cartItems.reduce((acc, item) => acc + item.shoe.price * item.quantity, 0);
  const FREE_SHIPPING_LIMIT = 15000;
  const deliveryCost = subTotal >= FREE_SHIPPING_LIMIT || subTotal === 0 ? 0 : 500;
  const totalCost = subTotal + deliveryCost;

  const progressPercent = Math.min((subTotal / FREE_SHIPPING_LIMIT) * 100, 100);
  const remainingForFreeShipping = FREE_SHIPPING_LIMIT - subTotal;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      alert("Будь ласка, заповніть ім'я та телефон для отримання замовлення");
      return;
    }

    // Generate random order numbers for aesthetic honesty
    const idNum = Math.floor(Math.random() * 900000) + 100000;
    const code = Math.random().toString(36).substring(3, 8).toUpperCase();
    setOrderId(`STEP-${idNum}`);
    setReceiptCode(`RC-${code}`);
    setIsCheckoutSuccess(true);
  };

  const handleResetCheckout = () => {
    setIsCheckoutSuccess(false);
    onClearCart();
    setCustomerName('');
    setCustomerPhone('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-xs">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Drawer content card */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 220 }}
        id="cart-drawer-container"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-white border-l border-stone-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 p-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-stone-950" />
            <h3 className="font-display text-base font-light tracking-[0.1em] text-stone-950 uppercase">Кошик</h3>
            <span className="bg-stone-100 border border-stone-200 px-2 py-0.5 text-[10px] font-bold text-stone-700">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-transparent hover:border-stone-200 text-stone-400 hover:text-stone-850 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content body switcher */}
        <div className="flex flex-1 flex-col overflow-y-auto p-6">
          {isCheckoutSuccess ? (
            /* Checkout success state with dynamic detailed receipt sheet */
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-4 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-850 mb-4 border border-stone-250">
                <Check className="h-5 w-5" />
              </div>

              <h4 className="font-display text-lg font-light tracking-tight text-stone-950">Заказ успешно оформлен</h4>
              <p className="mt-2 text-xs text-stone-550 leading-relaxed">
                Спасибо за ваш выбор, {customerName}. Наш менеджер свяжется с вами по номеру <strong className="font-medium text-stone-950">{customerPhone}</strong> в ближайшие 10 минут.
              </p>

              {/* Receipt Visual Sheet */}
              <div className="mt-6 w-full border border-stone-200 bg-stone-50 p-5 text-left font-mono text-[11px] text-stone-600 relative overflow-hidden">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-3 rounded-r-full bg-white border border-stone-200" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-3 rounded-l-full bg-white border border-stone-200" />
                
                <div className="flex justify-between font-display text-xs font-semibold text-stone-900 border-b border-dashed border-stone-200 pb-3 mb-3">
                  <span className="tracking-wider">ДЕТАЛІ ЗАМОВЛЕННЯ STEP</span>
                  <span>{orderId}</span>
                </div>

                <div className="space-y-1.5 border-b border-dashed border-stone-200 pb-3 mb-3 text-stone-500">
                  <div>ДАТА: {new Date().toLocaleDateString('uk-UA')}</div>
                  <div>КОД ОТРИМАННЯ: <span className="text-stone-950 font-bold">{receiptCode}</span></div>
                  <div>СПОСІБ: Експрес-кур'єр STEP</div>
                </div>

                <div className="space-y-2 border-b border-dashed border-stone-200 pb-3 mb-3 max-h-[140px] overflow-y-auto">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start gap-2">
                      <div className="line-clamp-1">
                        {item.shoe.name} ({item.selectedSize})
                        <div className="text-stone-400 font-sans">{item.quantity} шт × {item.shoe.price.toLocaleString('ru-RU')} грн</div>
                      </div>
                      <span className="shrink-0 text-stone-900 font-medium">{(item.shoe.price * item.quantity).toLocaleString('ru-RU')} грн</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-stone-500">
                    <span>Підсумок:</span>
                    <span>{subTotal.toLocaleString('ru-RU')} грн</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Кур'єр:</span>
                    <span>{deliveryCost === 0 ? 'Безкоштовно' : `${deliveryCost} грн`}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold text-stone-950 border-t border-dashed border-stone-200 pt-2.5 mt-2.5">
                    <span>{totalCost.toLocaleString('ru-RU')} грн</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetCheckout}
                id="btn-confirm-receipt-close"
                className="mt-8 w-full border border-stone-900 bg-stone-900 h-11 text-xs font-semibold font-display tracking-[0.15em] text-white uppercase transition-colors hover:bg-stone-850"
              >
                Повернутися до покупок
              </button>
            </motion.div>
          ) : cartItems.length === 0 ? (
            /* Empty cart state */
            <div className="flex flex-1 flex-col items-center justify-center text-center py-10">
              <div className="flex h-12 w-12 items-center justify-center border border-stone-200 text-stone-450 mb-4">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-medium text-stone-850 uppercase tracking-wide">
                Ваш кошик порожній
              </h4>
              <p className="mt-2 text-xs text-stone-400 max-w-[240px] leading-relaxed">
                Додайте вподобаний товар з нової колекції, щоб оформити замовлення за лічені секунди.
              </p>
              <button
                onClick={onClose}
                className="mt-6 border border-stone-900 bg-stone-900 px-6 py-3 font-display text-[10px] font-semibold text-white uppercase tracking-widest hover:bg-stone-800 transition-colors"
              >
                Почати покупки
              </button>
            </div>
          ) : (
            /* Interactive items list */
            <div className="flex flex-1 flex-col justify-between">
              <div className="space-y-4">
                
                {/* Shipping progression threshold meter */}
                <div className="border border-stone-200 bg-stone-50 p-4">
                  <div className="flex items-center gap-2">
                    {subTotal >= FREE_SHIPPING_LIMIT ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-white">
                        <Gift className="h-3 w-3" />
                      </div>
                    ) : (
                      <Truck className="h-4 w-4 text-stone-700" />
                    )}
                    <span className="text-xs font-medium text-stone-700">
                      {subTotal >= FREE_SHIPPING_LIMIT ? (
                        <span className="text-stone-950 flex items-center gap-1">
                          Вітаємо! Безкоштовна доставка за наш рахунок <Sparkles className="h-3 w-3 inline" />
                        </span>
                      ) : (
                        <span>
                          Додайте ще <strong className="font-semibold text-stone-950">{remainingForFreeShipping.toLocaleString('ru-RU')} грн</strong> для безкоштовної доставки
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="mt-2.5 h-1 w-full bg-stone-200 overflow-hidden">
                    <div
                      className="h-full bg-stone-900 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Items loop */}
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {cartItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-3 border border-stone-200/60 bg-white p-3 transition-all hover:border-stone-300/80"
                    >
                      <img
                        src={item.shoe.image}
                        alt={item.shoe.name}
                        referrerPolicy="no-referrer"
                        className="h-16 w-16 object-cover object-center bg-stone-50 border border-stone-200/60 shrink-0"
                      />
                      
                      <div className="flex flex-1 flex-col justify-between overflow-hidden">
                        <div>
                          <div className="flex items-start justify-between">
                            <h5 className="font-display text-xs font-semibold text-stone-900 line-clamp-1">
                              {item.shoe.name}
                            </h5>
                            <button
                              onClick={() => onRemoveItem(index)}
                              id={`remove-cart-item-${index}`}
                              className="text-stone-400 hover:text-stone-850 transition-colors p-0.5"
                              title="Видалити товар"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-stone-450">
                            <span>Розмір: <strong className="font-medium text-stone-850">{item.selectedSize}</strong></span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          {/* Inner incrementors */}
                          <div className="flex items-center border border-stone-200 p-0.5 bg-stone-50">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              id={`qty-minus-item-${index}`}
                              className="flex h-5 w-5 items-center justify-center hover:bg-white text-stone-500 transition-colors"
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="w-5 text-center text-xs text-stone-800 font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              id={`qty-plus-item-${index}`}
                              className="flex h-5 w-5 items-center justify-center hover:bg-white text-stone-500 transition-colors"
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                          </div>
                          
                          <span className="font-display text-xs font-medium text-stone-900">
                            {(item.shoe.price * item.quantity).toLocaleString('ru-RU')} грн
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Order total placement and inputs */}
              <div className="mt-6 border-t border-stone-200 pt-5 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-500">
                    <span>Підсумок:</span>
                    <span>{subTotal.toLocaleString('ru-RU')} грн</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Кур'єрська доставка:</span>
                    <span>{deliveryCost === 0 ? 'Безкоштовно' : `${deliveryCost} грн`}</span>
                  </div>
                  <div className="flex justify-between font-display text-sm font-medium text-stone-950 pt-2 border-t border-stone-200">
                    <span>Загальна сума:</span>
                    <span>{totalCost.toLocaleString('ru-RU')} грн</span>
                  </div>
                </div>

                {/* Secure Simple Checkout Form */}
                <form onSubmit={handleCheckoutSubmit} className="space-y-2.5">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Ваше ім'я"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      id="input-cart-customer-name"
                      className="w-full border border-stone-200 px-3.5 py-2.5 text-xs outline-none transition-all focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Номер телефону (+380...)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      id="input-cart-customer-phone"
                      className="w-full rounded-none border border-stone-200 px-3.5 py-2.5 text-xs outline-none transition-all focus:border-stone-900"
                    />
                  </div>

                  <button
                    type="submit"
                    id="btn-cart-finalize"
                    className="w-full border border-stone-900 bg-stone-900 h-11 text-xs font-semibold font-display tracking-[0.15em] text-white uppercase hover:bg-stone-850 transition-colors flex items-center justify-center gap-2"
                  >
                    Оформити Замовлення • {totalCost.toLocaleString('ru-RU')} грн
                  </button>
                </form>

                <p className="text-[10px] text-center text-stone-400">
                  🔒 Безпечне оформлення замовлень
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
