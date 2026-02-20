'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function ListFood() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    dish_name: '',
    description: '',
    quantity: 1,
    price: '',
    pickup_time: '19:30',
    image_url: '', // Optional
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. Ensure User Exists (Idempotent call)
      const userRes = await fetch('http://localhost:8000/users/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
              name: "Demo Chef",
              email: "demo@example.com",
              building_id: "building-1",
          })
      });

      if (!userRes.ok) {
          throw new Error("Failed to authenticate demo user");
      }

      const user = await userRes.json();
      const sellerId = user.id;

      // 2. Create Listing
      const res = await fetch('http://localhost:8000/listings/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          seller_id: sellerId,
          dish_name: formData.dish_name,
          description: formData.description,
          quantity: parseInt(formData.quantity.toString()),
          price: parseFloat(formData.price),
          pickup_time: formData.pickup_time,
          image_url: formData.image_url || null,
          is_available: true,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || 'Failed to create listing');
      }

      const data = await res.json();
      router.push(`/dishes/${data.id}`);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-warm font-display">
      <Navbar />
      <main className="flex-1 w-full px-4 py-8 md:px-10 lg:px-40">
        <div className="max-w-[1200px] mx-auto">
          {/* Page Header */}
          <div className="mb-8 md:mb-12 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-text-main">List Your Homemade Food</h1>
            <p className="text-text-secondary text-lg max-w-2xl">Share your extra meals with neighbors. Warm, fresh, and hygienic.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Image Upload & Preview (Mock) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-white rounded-2xl shadow-soft p-6 border border-border-warm">
                <label className="block text-base font-semibold mb-4">Dish Photo URL</label>
                <input
                    type="text"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleChange}
                    className="w-full rounded-xl border-border-warm bg-background-light px-4 py-3 text-text-main placeholder:text-text-secondary/60 focus:border-primary focus:ring-primary/20 transition-all"
                    placeholder="https://example.com/image.jpg"
                />
                <div className="mt-4 aspect-[4/3] w-full rounded-xl bg-gray-100 overflow-hidden flex items-center justify-center">
                    {formData.image_url ? (
                        <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-gray-400 flex flex-col items-center">
                            <span className="material-symbols-outlined text-4xl">image</span>
                            <span>Preview</span>
                        </div>
                    )}
                </div>
              </div>
            </div>

            {/* Right Column: Details Form */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8 border border-border-warm">
                {/* Basic Info Section */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold border-b border-border-warm pb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">restaurant_menu</span>
                    Dish Details
                  </h3>
                  <div className="space-y-5">
                    <label className="block">
                      <span className="text-sm font-semibold text-text-main mb-1.5 block">What are you cooking?</span>
                      <input
                        required
                        name="dish_name"
                        value={formData.dish_name}
                        onChange={handleChange}
                        className="w-full rounded-xl border-border-warm bg-background-light px-4 py-3 text-text-main placeholder:text-text-secondary/60 focus:border-primary focus:ring-primary/20 transition-all"
                        placeholder="e.g., Grandma's Lentil Soup"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-text-main mb-1.5 block">Describe your dish</span>
                      <textarea
                        required
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full rounded-xl border-border-warm bg-background-light px-4 py-3 text-text-main placeholder:text-text-secondary/60 focus:border-primary focus:ring-primary/20 transition-all resize-none"
                        placeholder="Mention ingredients, allergens..."
                        rows={4}
                      ></textarea>
                    </label>
                  </div>
                </div>

                {/* Logistics Section */}
                <div className="mt-10 space-y-6">
                  <h3 className="text-xl font-bold border-b border-border-warm pb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    Availability & Pickup
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <span className="text-sm font-semibold text-text-main mb-2 block">Portions Available</span>
                      <div className="flex items-center w-full max-w-[180px]">
                        <input
                            type="number"
                            name="quantity"
                            min="1"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="w-full h-11 border border-border-warm bg-white text-center font-bold text-lg rounded-xl focus:ring-0 focus:border-primary"
                        />
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-text-main mb-2 block">Pickup Before</span>
                      <div className="relative">
                        <input
                            type="time"
                            name="pickup_time"
                            value={formData.pickup_time}
                            onChange={handleChange}
                            className="w-full rounded-xl border-border-warm bg-background-light px-4 py-3 text-text-main focus:border-primary focus:ring-primary/20 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="mt-10 space-y-6">
                  <h3 className="text-xl font-bold border-b border-border-warm pb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">payments</span>
                    Price per Portion
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                    <div className="relative w-full sm:w-48">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-text-secondary font-bold">$</span>
                      </div>
                      <input
                        required
                        type="number"
                        name="price"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full pl-8 rounded-xl border-border-warm bg-background-light px-4 py-3 text-text-main font-bold text-lg focus:border-primary focus:ring-primary/20 transition-all"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {error && <div className="text-red-500 text-sm mt-4">{error}</div>}

                <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:flex-1 py-3.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-base font-bold shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? 'Publishing...' : 'Publish Listing'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
