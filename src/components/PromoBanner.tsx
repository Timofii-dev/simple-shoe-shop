import { motion } from 'motion/react';

export default function PromoBanner() {
  return (
    <div className="relative overflow-hidden border border-stone-200 bg-[#f5f4f0] text-stone-900">
      <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-8 md:p-12 lg:grid-cols-12 lg:p-14">
        <div className="lg:col-span-7">
          <h1 className="font-display text-4xl font-extralight uppercase leading-tight tracking-[0.05em] text-stone-950 md:text-5xl lg:text-6xl">
            Взуття на кожен день <br />
            <span className="font-sans text-stone-600 lowercase tracking-normal">
              без зайвого шуму
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-stone-500 md:text-[14.5px]">
            Зібрали базові моделі для міста, роботи, прогулянок і поїздок. Обирайте пару за розміром, ціною та сезоном.
          </p>
        </div>

        <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
          <div className="absolute h-[280px] w-[280px] rounded-full border border-stone-200/70 opacity-40" />
          <motion.img
            initial={{ rotate: -8, y: 12 }}
            animate={{ rotate: -4, y: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
            alt="Кросівок на світлому фоні"
            referrerPolicy="no-referrer"
            className="pointer-events-none w-full max-w-[320px] select-none object-contain drop-shadow-[0_20px_30px_rgba(28,25,23,0.12)] transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}
