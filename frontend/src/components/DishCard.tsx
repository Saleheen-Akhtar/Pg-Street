import Link from 'next/link';
import React from 'react';

interface DishCardProps {
  id: string;
  dishName: string;
  description: string;
  price: number;
  imageUrl?: string;
  pickupTime: string;
  quantity: number;
  sellerName: string;
  sellerRating: number;
}

export default function DishCard({
  id,
  dishName,
  description,
  price,
  imageUrl,
  pickupTime,
  quantity,
  sellerName,
  sellerRating,
}: DishCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          alt={dishName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={imageUrl || "https://via.placeholder.com/400x300?text=No+Image"}
        />
        <div className="absolute left-3 top-3 rounded-lg bg-white/95 px-2 py-1 text-xs font-bold text-text-main shadow-sm backdrop-blur-sm">
          {quantity} portions left
        </div>
        <button className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 text-gray-500 backdrop-blur-sm transition-colors hover:bg-white hover:text-red-500">
          <span className="material-symbols-outlined text-xl">favorite</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3 className="line-clamp-1 text-lg font-bold text-text-main">{dishName}</h3>
            <p className="line-clamp-1 text-sm text-text-secondary">{description}</p>
          </div>
          <div className="flex items-center gap-1 rounded bg-yellow-50 px-1.5 py-0.5">
            <span className="material-symbols-outlined text-[16px] text-accent-gold md:text-[18px]">star</span>
            <span className="text-sm font-bold text-text-main">{sellerRating.toFixed(1)}</span>
          </div>
        </div>
        <div className="mb-4 flex items-center gap-2 text-sm text-text-secondary">
          <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
             {sellerName.charAt(0)}
          </div>
          <span>{sellerName}</span>
          <span className="mx-1 h-1 w-1 rounded-full bg-gray-300"></span>
          <span>0.8 mi</span>
        </div>
        <div className="mt-auto border-t border-gray-100 pt-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-text-secondary">
            <span className="material-symbols-outlined text-[18px]">schedule</span>
            Ready by {pickupTime}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-text-main">${price.toFixed(2)}</span>
            <Link href={`/dishes/${id}`} className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary-dark">
              Add to Order
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
