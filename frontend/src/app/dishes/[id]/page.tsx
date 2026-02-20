'use client';
import React, { useEffect, useState, use } from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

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
    id: string;
  };
}

export default function DishDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchListing() {
      try {
        const res = await fetch(`http://localhost:8000/listings/${resolvedParams.id}`);
        if (res.ok) {
          const data = await res.json();
          setListing(data);
        } else {
            console.error('Listing not found');
        }
      } catch (error) {
        console.error('Failed to fetch listing', error);
      } finally {
        setLoading(false);
      }
    }
    fetchListing();
  }, [resolvedParams.id]);

  if (loading) {
     return <div className="p-12 text-center text-text-secondary">Loading dish details...</div>;
  }

  if (!listing) {
      return (
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-1 p-12 text-center text-text-secondary">Dish not found.</div>
            <Footer />
          </div>
      )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-light text-text-main font-display">
      <Navbar />
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Hero Image */}
            <div className="h-[400px] md:h-[500px] rounded-xl overflow-hidden relative group">
               <img
                 src={listing.image_url || "https://via.placeholder.com/800x600"}
                 alt={listing.dish_name}
                 className="w-full h-full object-cover"
               />
            </div>

            {/* Title & Header */}
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-leaf-green/10 text-leaf-green border border-leaf-green/20">
                      <span className="size-2 rounded-full bg-leaf-green"></span>
                      Homemade
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-[#977a4e]">
                      <span className="material-symbols-outlined fill text-primary text-base">star</span>
                      <span className="font-bold text-text-main">{listing.seller.rating.toFixed(1)}</span>
                      (12 reviews)
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-text-main tracking-tight">{listing.dish_name}</h1>
                  <p className="text-[#977a4e] mt-2 text-lg">North Indian • Comfort Food</p>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-background-light border border-[#f3eee7] hover:bg-gray-100 transition-colors">
                        <span className="material-symbols-outlined text-text-main">favorite</span>
                    </button>
                    <button className="p-2 rounded-full bg-background-light border border-[#f3eee7] hover:bg-gray-100 transition-colors">
                        <span className="material-symbols-outlined text-text-main">share</span>
                    </button>
                </div>
              </div>
              <div className="h-px w-full bg-[#f3eee7] my-2"></div>
              {/* Description */}
              <div className="prose max-w-none">
                <p className="text-[#564e40] leading-relaxed text-base">
                  {listing.description}
                </p>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Ingredients */}
                <div className="p-5 rounded-xl bg-white border border-[#f3eee7] shadow-sm">
                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">grocery</span>
                        Key Ingredients
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-[#f8f7f6] rounded-lg text-sm text-[#564e40]">Fresh Spices</span>
                        <span className="px-3 py-1 bg-[#f8f7f6] rounded-lg text-sm text-[#564e40]">Homemade Ghee</span>
                        <span className="px-3 py-1 bg-[#f8f7f6] rounded-lg text-sm text-[#564e40]">Love</span>
                    </div>
                </div>
                {/* Pickup Details */}
                <div className="p-5 rounded-xl bg-white border border-[#f3eee7] shadow-sm">
                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">location_on</span>
                        Pickup Details
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-[20px] text-[#977a4e]">schedule</span>
                            <div>
                                <p className="font-medium text-sm">Ready by {listing.pickup_time}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-[20px] text-[#977a4e]">map</span>
                            <div>
                                <p className="font-medium text-sm">Seller Location</p>
                                <p className="text-xs text-[#977a4e]">Exact location shared after booking</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cook Profile */}
            <div className="mt-4 p-6 rounded-xl bg-[#fdfbf9] border border-[#f3eee7] flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-sm">
                <div className="relative">
                    <div className="size-20 rounded-full overflow-hidden border-2 border-white shadow-md bg-gray-200 flex items-center justify-center">
                         <span className="text-2xl font-bold text-gray-500">{listing.seller.name.charAt(0)}</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-green-100 text-green-700 p-1 rounded-full border border-white">
                        <span className="material-symbols-outlined text-sm block">verified_user</span>
                    </div>
                </div>
                <div className="flex-1 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-text-main">{listing.seller.name}</h3>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 w-max mx-auto sm:mx-0">Top Rated Cook</span>
                    </div>
                    <div className="flex items-center justify-center sm:justify-start gap-6 text-sm mt-4">
                         <div className="flex flex-col items-center sm:items-start">
                            <span className="font-bold text-lg flex items-center gap-1">{listing.seller.rating.toFixed(1)} <span className="material-symbols-outlined text-primary text-sm fill">star</span></span>
                            <span className="text-[#977a4e] text-xs">Rating</span>
                         </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Right Column: Sticky Order Card */}
          <div className="lg:col-span-4 relative">
             <div className="sticky top-24">
                <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#f3eee7] overflow-hidden p-6 flex flex-col gap-6">
                    <div className="flex justify-between items-end border-b border-[#f3eee7] pb-4">
                        <div>
                            <p className="text-sm text-[#977a4e] mb-1">Price per plate</p>
                            <span className="text-3xl font-bold text-primary">${listing.price.toFixed(2)}</span>
                        </div>
                        <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-md">{listing.quantity} Left</span>
                    </div>

                    {/* Quantity Selector Dummy */}
                    <div className="flex items-center justify-between">
                        <span className="font-medium text-text-main">Quantity</span>
                        <div className="flex items-center gap-3 bg-[#f8f7f6] rounded-lg p-1">
                            <button className="size-8 flex items-center justify-center rounded-md bg-white shadow-sm hover:text-primary">-</button>
                            <span className="w-4 text-center font-bold">1</span>
                            <button className="size-8 flex items-center justify-center rounded-md bg-white shadow-sm hover:text-primary">+</button>
                        </div>
                    </div>

                    {/* Total */}
                    <div className="bg-[#fcfaf8] rounded-lg p-4 space-y-2">
                        <div className="flex justify-between font-bold text-text-main">
                            <span>To Pay</span>
                            <span>${listing.price.toFixed(2)}</span>
                        </div>
                    </div>

                    <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg py-3.5 rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                        Reserve a Plate
                        <span className="material-symbols-outlined text-xl">arrow_forward</span>
                    </button>
                    <div className="flex items-center justify-center gap-2 text-xs text-[#977a4e]">
                        <span className="material-symbols-outlined text-sm text-green-600">shield</span>
                        <span>100% Safe & Hygienic Guarantee</span>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
