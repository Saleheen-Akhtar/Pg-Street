'use client';
import React, { useEffect, useState } from 'react';
import DishCard from './DishCard';

interface Listing {
  id: string;
  dish_name: string;
  description: string;
  price: number;
  image_url: string;
  pickup_time: string;
  quantity: number;
  seller: {
    name: string;
    rating: number;
  };
}

export default function DishGrid() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchListings() {
      try {
        const res = await fetch('http://localhost:8000/listings');
        if (res.ok) {
          const data = await res.json();
          setListings(data);
        }
      } catch (error) {
        console.error('Failed to fetch listings', error);
      } finally {
        setLoading(false);
      }
    }
    fetchListings();
  }, []);

  if (loading) {
    return <div className="p-12 text-center text-text-secondary">Loading fresh meals...</div>;
  }

  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-text-main md:text-4xl">Fresh from the Kitchen</h2>
            <p className="mt-2 text-text-secondary">Hot, homemade meals available for pickup or delivery near you today.</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#f3eee7] p-1">
            <button className="rounded-md bg-white px-4 py-1.5 text-sm font-bold text-text-main shadow-sm">Nearby</button>
            <button className="rounded-md px-4 py-1.5 text-sm font-medium text-text-secondary hover:bg-white/50 hover:text-text-main">Top Rated</button>
            <button className="rounded-md px-4 py-1.5 text-sm font-medium text-text-secondary hover:bg-white/50 hover:text-text-main">Vegetarian</button>
          </div>
        </div>

        {listings.length === 0 ? (
          <div className="text-center text-lg text-text-secondary py-12">No meals listed yet. Be the first!</div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listings.map((listing) => (
              <DishCard
                key={listing.id}
                id={listing.id}
                dishName={listing.dish_name}
                description={listing.description}
                price={listing.price}
                imageUrl={listing.image_url}
                pickupTime={listing.pickup_time}
                quantity={listing.quantity}
                sellerName={listing.seller.name}
                sellerRating={listing.seller.rating}
              />
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-primary text-primary bg-transparent px-8 text-base font-bold transition-all hover:bg-primary hover:text-white">
            View All Dishes
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
}
