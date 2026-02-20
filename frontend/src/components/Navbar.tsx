import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-solid border-[#f3eee7] bg-white/95 px-6 py-4 backdrop-blur-md transition-all lg:px-12">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-3 text-text-main transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-3xl">skillet</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-text-main">RoomRoti</h2>
        </Link>
        {/* Desktop Search */}
        <div className="hidden md:flex min-w-[320px] max-w-[480px]">
          <div className="flex w-full items-center rounded-xl bg-[#f3eee7] px-4 py-2 transition-colors focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/50">
            <span className="material-symbols-outlined text-text-secondary">search</span>
            <input
              className="ml-2 w-full flex-1 border-none bg-transparent p-0 text-text-main placeholder:text-text-secondary focus:ring-0 sm:text-sm focus:outline-none"
              placeholder="Search for dishes, chefs, or cuisines..."
            />
          </div>
        </div>
      </div>
      {/* Desktop Nav */}
      <div className="hidden items-center gap-8 lg:flex">
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-primary transition-colors hover:text-primary-dark">Home</Link>
          <Link href="/browse" className="text-sm font-medium text-text-main transition-colors hover:text-primary">Browse</Link>
          <Link href="/list-food" className="text-sm font-medium text-text-main transition-colors hover:text-primary">Become a Chef</Link>
        </nav>
        <div className="h-6 w-px bg-gray-200"></div>
        <div className="flex items-center gap-4">
          <Link href="/signin" className="text-sm font-medium text-text-main hover:text-primary">Sign In</Link>
          <button className="flex h-10 items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-sm transition-transform hover:scale-105 hover:bg-primary-dark hover:shadow-md active:scale-95">
            Sign Up
          </button>
        </div>
      </div>
      {/* Mobile Menu Button */}
      <button className="flex items-center justify-center rounded-lg p-2 text-text-main transition-colors hover:bg-gray-100 lg:hidden">
        <span className="material-symbols-outlined">menu</span>
      </button>
    </header>
  );
}
