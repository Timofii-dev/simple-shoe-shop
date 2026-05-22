import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { Shoe } from '../types';

interface ShoeCardProps {
  shoe: Shoe;
  onOpenDetails: (shoe: Shoe) => void;
  onAddToCartDirect: (shoe: Shoe) => void;
}

export const ShoeCard: React.FC<ShoeCardProps> = ({ shoe, onOpenDetails }) => {
  const discountPercent = shoe.originalPrice
    ? Math.round(((shoe.originalPrice - shoe.price) / shoe.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      id={`shoe-card-${shoe.id}`}
      className="group relative flex flex-col overflow-hidden rounded-none border border-stone-200 bg-white p-4 transition-all hover:border-stone-950 cursor-pointer"
      onClick={() => onOpenDetails(shoe)}
    >
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1">
        {shoe.isNew && (
          <span className="bg-stone-950 px-2.5 py-1 font-display text-[8px] font-bold tracking-[0.2em] text-white uppercase">
            NEW COLLECTION
          </span>
        )}
        {discountPercent > 0 && (
          <span className="bg-[#b45309] px-2.5 py-1 font-display text-[8px] font-bold tracking-[0.1em] text-white uppercase">
            -{discountPercent}%
          </span>
        )}
        {!shoe.inStock && (
          <span className="bg-stone-100 border border-stone-200 px-2.5 py-1 font-display text-[8px] font-semibold tracking-wider text-stone-400 uppercase">
            Очікується
          </span>
        )}
      </div>

      <div className="relative aspect-square w-full overflow-hidden bg-stone-50 flex items-center justify-center p-4">
        <motion.img
          src={shoe.image}
          alt={shoe.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-102"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-end text-[10px] font-medium tracking-[0.12em] text-stone-400 uppercase">
            <div className="flex items-center gap-0.5 text-stone-600">
              <Star className="h-3 w-3 fill-stone-600 text-transparent" />
              <span>{shoe.rating}</span>
            </div>
          </div>

          <h3 className="mt-1.5 font-display text-sm font-medium text-stone-900 group-hover:text-stone-700 line-clamp-1 transition-colors tracking-wide">
            {shoe.name}
          </h3>

          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-[10px] text-stone-400">+{shoe.sizes.length} розм.</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3.5">
          <div className="flex flex-col">
            {shoe.originalPrice && (
              <span className="text-xs text-stone-400 line-through font-light">
                {shoe.originalPrice.toLocaleString('ru-RU')} грн
              </span>
            )}
            <span className="font-display text-sm font-semibold text-stone-950">
              {shoe.price.toLocaleString('ru-RU')} грн
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(shoe);
            }}
            id={`btn-buy-trigger-${shoe.id}`}
            className="border border-stone-200 bg-white px-3.5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-widest text-stone-900 transition-colors group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900"
          >
            Купити
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ShoeCard;
