import { motion } from 'motion/react';
export default function PromoBanner() {
  return (
    <div className="relative overflow-hidden rounded-none bg-[#f5f4f0] text-stone-900 border border-stone-250">
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
      <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-stone-300/10 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 lg:p-14 items-center">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1 className="font-display text-4xl font-extralight tracking-[0.05em] md:text-5xl lg:text-6xl text-stone-950 leading-tight uppercase">
            Крок назустріч <br />
            <span className="font-light italic text-stone-600 lowercase tracking-normal font-sans">
              бездоганному стилю
            </span>
          </h1>

          <p className="mt-5 text-sm md:text-[14.5px] text-stone-500 max-w-lg leading-relaxed font-light">
            Менше компромісів. Якісні матеріали, зручна анатомічна форма і класичний дизайн від досвідчених виробників взуття.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          <div className="absolute w-[280px] h-[280px] rounded-full border border-stone-250 pointer-events-none opacity-40" />
          <motion.img
            initial={{ rotate: -10, y: 15 }}
            animate={{ rotate: -5, y: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
            alt="Promotion item banner"
            referrerPolicy="no-referrer"
            className="w-full max-w-[320px] drop-shadow-[0_20px_30px_rgba(28,25,23,0.12)] object-contain filter select-none transition-transform hover:scale-105 duration-300 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
