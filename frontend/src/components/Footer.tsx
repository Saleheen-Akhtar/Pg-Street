import Link from 'next/link';
import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-[#f3eee7] bg-white px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-4 flex items-center gap-2 text-text-main">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-xl">skillet</span>
              </div>
              <h2 className="text-xl font-bold">RoomRoti</h2>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary">
              Bringing the warmth of home-cooked meals to your dining table. Authenticity, hygiene, and love in every bite.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="#" className="text-text-secondary transition-colors hover:text-primary"><span className="material-symbols-outlined">public</span></Link>
              <Link href="#" className="text-text-secondary transition-colors hover:text-primary"><span className="material-symbols-outlined">mail</span></Link>
              <Link href="#" className="text-text-secondary transition-colors hover:text-primary"><span className="material-symbols-outlined">call</span></Link>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">Company</h3>
            <ul className="flex flex-col gap-3 text-sm text-text-secondary">
              <li><Link href="#" className="hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Blog</Link></li>
              <li><Link href="#" className="hover:text-primary">Press</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">For Foodies</h3>
            <ul className="flex flex-col gap-3 text-sm text-text-secondary">
              <li><Link href="#" className="hover:text-primary">Code of Conduct</Link></li>
              <li><Link href="#" className="hover:text-primary">Community</Link></li>
              <li><Link href="#" className="hover:text-primary">Verified Kitchens</Link></li>
              <li><Link href="#" className="hover:text-primary">Gift Cards</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-text-main">For Chefs</h3>
            <ul className="flex flex-col gap-3 text-sm text-text-secondary">
              <li><Link href="#" className="hover:text-primary">Become a Partner</Link></li>
              <li><Link href="#" className="hover:text-primary">Hygiene Standards</Link></li>
              <li><Link href="#" className="hover:text-primary">Chef Resources</Link></li>
              <li><Link href="#" className="hover:text-primary">Success Stories</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between border-t border-[#f3eee7] pt-8 md:flex-row">
          <p className="text-sm text-text-secondary">© 2024 RoomRoti Inc. All rights reserved.</p>
          <div className="mt-4 flex gap-6 text-sm text-text-secondary md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy</Link>
            <Link href="#" className="hover:text-primary">Terms</Link>
            <Link href="#" className="hover:text-primary">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
