import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Gift, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck, X } from 'lucide-react';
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
      alert("Будь ласка, вкажіть ім'я та номер телефону");
      return;
    }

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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0"
        onClick={onClose}
      />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 220 }}
        id="cart-drawer-container"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-white"
      >
        <div className="flex items-center justify-between border-b border-stone-100 p-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-stone-950" />
            <h3 className="font-display text-base font-light uppercase tracking-[0.1em] text-stone-950">Кошик</h3>
            <span className="border border-stone-200 bg-stone-100 px-2 py-0.5 text-[10px] font-bold text-stone-700">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-transparent text-stone-400 transition-colors hover:border-stone-200 hover:text-stone-850"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6">
          {isCheckoutSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-4 text-center"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-stone-200 bg-stone-100 text-stone-850">
                <Check className="h-5 w-5" />
              </div>

              <h4 className="font-display text-lg font-light tracking-tight text-stone-950">Замовлення прийнято</h4>
              <p className="mt-2 text-xs leading-relaxed text-stone-500">
                Дякуємо, {customerName}. Ми зателефонуємо на номер <strong className="font-medium text-stone-950">{customerPhone}</strong>, щоб підтвердити деталі.
              </p>

              <div className="relative mt-6 w-full overflow-hidden border border-stone-200 bg-stone-50 p-5 text-left font-mono text-[11px] text-stone-600">
                <div className="absolute -left-3 top-1/2 h-6 w-3 -translate-y-1/2 rounded-r-full border border-stone-200 bg-white" />
                <div className="absolute -right-3 top-1/2 h-6 w-3 -translate-y-1/2 rounded-l-full border border-stone-200 bg-white" />

                <div className="mb-3 flex justify-between border-b border-dashed border-stone-200 pb-3 font-display text-xs font-semibold text-stone-900">
                  <span className="tracking-wider">ДЕТАЛІ ЗАМОВЛЕННЯ</span>
                  <span>{orderId}</span>
                </div>

                <div className="mb-3 space-y-1.5 border-b border-dashed border-stone-200 pb-3 text-stone-500">
                  <div>Дата: {new Date().toLocaleDateString('uk-UA')}</div>
                  <div>Код отримання: <span className="font-bold text-stone-950">{receiptCode}</span></div>
                  <div>Доставка: кур'єр STEP</div>
                </div>

                <div className="mb-3 max-h-[140px] space-y-2 overflow-y-auto border-b border-dashed border-stone-200 pb-3">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-2">
                      <div className="line-clamp-1">
                        {item.shoe.name} ({item.selectedSize})
                        <div className="font-sans text-stone-400">{item.quantity} шт x {item.shoe.price.toLocaleString('uk-UA')} грн</div>
                      </div>
                      <span className="shrink-0 font-medium text-stone-900">{(item.shoe.price * item.quantity).toLocaleString('uk-UA')} грн</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-stone-500">
                    <span>Товари:</span>
                    <span>{subTotal.toLocaleString('uk-UA')} грн</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Доставка:</span>
                    <span>{deliveryCost === 0 ? 'Безкоштовно' : `${deliveryCost} грн`}</span>
                  </div>
                  <div className="mt-2.5 flex justify-between border-t border-dashed border-stone-200 pt-2.5 text-xs font-semibold text-stone-950">
                    <span>Разом:</span>
                    <span>{totalCost.toLocaleString('uk-UA')} грн</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetCheckout}
                id="btn-confirm-receipt-close"
                className="mt-8 h-11 w-full border border-stone-900 bg-stone-900 font-display text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-800"
              >
                Повернутися до покупок
              </button>
            </motion.div>
          ) : cartItems.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-stone-200 text-stone-400">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-medium uppercase tracking-wide text-stone-850">
                Кошик порожній
              </h4>
              <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-stone-400">
                Додайте пару, яка вам підходить, і залиште контакти для підтвердження.
              </p>
              <button
                onClick={onClose}
                className="mt-6 border border-stone-900 bg-stone-900 px-6 py-3 font-display text-[10px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-stone-800"
              >
                До каталогу
              </button>
            </div>
          ) : (
            <div className="flex flex-1 flex-col justify-between">
              <div className="space-y-4">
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
                        <span className="flex items-center gap-1 text-stone-950">
                          Доставка безкоштовна <Sparkles className="inline h-3 w-3" />
                        </span>
                      ) : (
                        <span>
                          Ще <strong className="font-semibold text-stone-950">{remainingForFreeShipping.toLocaleString('uk-UA')} грн</strong> до безкоштовної доставки
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="mt-2.5 h-1 w-full overflow-hidden bg-stone-200">
                    <div className="h-full bg-stone-900 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
                  </div>
                </div>

                <div className="max-h-[360px] space-y-3 overflow-y-auto pr-1">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex gap-3 border border-stone-200/60 bg-white p-3 transition-all hover:border-stone-300/80">
                      <img
                        src={item.shoe.image}
                        alt={item.shoe.name}
                        referrerPolicy="no-referrer"
                        className="h-16 w-16 shrink-0 border border-stone-200/60 bg-stone-50 object-cover object-center"
                      />

                      <div className="flex flex-1 flex-col justify-between overflow-hidden">
                        <div>
                          <div className="flex items-start justify-between">
                            <h5 className="line-clamp-1 font-display text-xs font-semibold text-stone-900">
                              {item.shoe.name}
                            </h5>
                            <button
                              onClick={() => onRemoveItem(index)}
                              id={`remove-cart-item-${index}`}
                              className="p-0.5 text-stone-400 transition-colors hover:text-stone-850"
                              title="Видалити товар"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-stone-400">
                            <span>Розмір: <strong className="font-medium text-stone-850">{item.selectedSize}</strong></span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center border border-stone-200 bg-stone-50 p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              id={`qty-minus-item-${index}`}
                              className="flex h-5 w-5 items-center justify-center text-stone-500 transition-colors hover:bg-white"
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="w-5 text-center text-xs font-medium text-stone-800">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              id={`qty-plus-item-${index}`}
                              className="flex h-5 w-5 items-center justify-center text-stone-500 transition-colors hover:bg-white"
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                          </div>

                          <span className="font-display text-xs font-medium text-stone-900">
                            {(item.shoe.price * item.quantity).toLocaleString('uk-UA')} грн
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t border-stone-200 pt-5">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-500">
                    <span>Товари:</span>
                    <span>{subTotal.toLocaleString('uk-UA')} грн</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span>Доставка:</span>
                    <span>{deliveryCost === 0 ? 'Безкоштовно' : `${deliveryCost} грн`}</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-2 font-display text-sm font-medium text-stone-950">
                    <span>Разом:</span>
                    <span>{totalCost.toLocaleString('uk-UA')} грн</span>
                  </div>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Ваше ім'я"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    id="input-cart-customer-name"
                    className="w-full border border-stone-200 px-3.5 py-2.5 text-xs outline-none transition-all focus:border-stone-900"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Телефон (+380...)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    id="input-cart-customer-phone"
                    className="w-full border border-stone-200 px-3.5 py-2.5 text-xs outline-none transition-all focus:border-stone-900"
                  />

                  <button
                    type="submit"
                    id="btn-cart-finalize"
                    className="flex h-11 w-full items-center justify-center gap-2 border border-stone-900 bg-stone-900 font-display text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-800"
                  >
                    Оформити замовлення - {totalCost.toLocaleString('uk-UA')} грн
                  </button>
                </form>

                <p className="text-center text-[10px] text-stone-400">
                  Дані потрібні тільки для підтвердження замовлення.
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
