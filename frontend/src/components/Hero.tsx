import React from 'react';

export default function Hero() {
  return (
    <section className="bg-warm-cream px-6 py-12 lg:px-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col items-start gap-6 lg:gap-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-dark">
            <span className="material-symbols-outlined text-sm">verified</span>
            Verified Home Kitchens
          </div>
          <h1 className="font-display text-5xl font-black leading-[1.1] tracking-tight text-text-main lg:text-7xl">
            Homemade food.<br />
            <span className="text-primary">Shared with care.</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-text-secondary">
            Discover authentic, hygienic, and home-cooked meals from verified kitchens in your neighborhood. Taste the love in every bite.
          </p>
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <button className="flex h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-xl active:translate-y-0">
              Explore Dishes
            </button>
            <button className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#e7ded0] bg-white px-8 text-base font-bold text-text-main transition-colors hover:border-primary hover:text-primary">
              <span className="material-symbols-outlined">play_circle</span>
              How it works
            </button>
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm text-text-secondary">
            <div className="flex -space-x-3">
              <img alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCjJDNaHeN1IOEpDR8f3nvVr8aItsHsPOmpBV8JhF5e0Cevm2W1SLrJe8-nRRrHDh-LxzgraOiZqD4bOhwNeqX56z-DRCtzdYX5DlgsVLD_z4a36p64BdpSXkxqZ2U011VqNa8x-71V-LrkeoBq9aoPhb9FE8IjwmpX6tiO8bqFoHopbzwHo2Eb3sPc4y83_bOIe7fHKEIcj2Tb2DDb-J1ovCrjf3qU89tJARBlVZgkwpRJBznzGj1fwsaj5LB9MOz-p-pSr514IKD" />
              <img alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4HbQXxqVuejwI3x4K_fPT-coGeMJQh7QUQmJEv9sdmFQijpqF-m2oWAqrJvCHedtH29OVmp4hcFzduvq9UAdCSthU2U3zWvwvRDQ_LxtzfwZoKoKvBX9_4GfL_Jwy_LQmUfYD5KOCDm7O-Z3Cdu9A-fJ_Jpg3AI_DSEzua74Uhmn6LdplwwzTDcGzDWmVM6GClNcpzzmcf8ibshsb82XwdgWE96YO1quo1zq0I5r7H-AFgDe8MHE5TP242ofcgy_IEFav4ineHsZi" />
              <img alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT5lTKiW8zox1p-5uDjyKZmG9nwAIRf_N0ti32ndecfqrXD64QaFz5PmFqZChqRuUTFiYuVqTXrs3C-gcUTQK_YQUzuuAYxsltxokiK8e9SFBTWLyeJf27lRwLrT6o2RcwTYwRVRDrCCxujW6UoxWwepqg5HFsHUleEUh0eZ0CHJRsHA5pcQJem9N7yPLaWE5q7PkBBl2ZerH9tjY7VM0Vz7Xl75XoZ2mQrjvy_nIcEob2xzugUcJyoGrVqH3va9KABeIWuwPO8KtA" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-bold text-text-main shadow-sm">+2k</div>
            </div>
            <p>Happy foodies in your area</p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -right-4 -top-4 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl filter"></div>
          <div className="absolute -bottom-4 -left-4 -z-10 h-64 w-64 rounded-full bg-yellow-200/40 blur-3xl filter"></div>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl transition-transform hover:scale-[1.01]">
            <img alt="Overhead shot of a rustic table filled with warm homemade dishes and bowls" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7gIgxz9ePqkMGFQIf72N0D3ZqLzhvIBOS-TShgS8JwBLSOFlfTKWMhrzOvqq3sg_3zw7gSt9i0Tt3VzgBzE9i3A_oKltNiYQiw_H_JEuCfdBu-wRFXGWUkNMEQ3tPHAm5mVW1T5vzG4NRNwGaLBJ_KR0bFlsruaPNuhxjp5NGtOhrcXxr-O0wKsdItISR73tQIoSnk7d38m8wu_bJZZCzKiEyVEWwLSNl1rnUVFQ58DDnmX4O16xow1DqmVbpxMrRHSSw4YgMGmov" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl bg-white/90 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <img alt="Chef Avatar" className="h-10 w-10 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlxelGQl_RIu5KGNadXLd2G6QchJ-a-JfWwMQlyAgFNs1zAZpKk2oSTQulKi4AbzUrupO2rPD3VHow8_UrKMu8Zln06fSy23q_ne01895pGmb0D1waFH28-9TZyTNu77N_txYEYJY4l55wZuMHG_GFcWZN9pC5ZIi8Uq1TRDwXAJTGDT46-L6I0alzklFy8qePhCtLKHJFjZh6Hs3W8yKCRqX5yECauCSi4QbZIub93_iLPnRIybKghZf8SIxgj0qT7K29RbOkPoho" />
                <div>
                  <p className="text-sm font-bold text-text-main">Chef Anita&apos;s Kitchen</p>
                  <p className="text-xs text-text-secondary">Making Aloo Paratha</p>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-green-100 px-2 py-1 text-xs font-bold text-green-700">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                Hygiene Rated
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
