import React from 'react';

export default function Card() {
    return (
        <div className="group max-w-sm w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <a href="/products/pulse-anc-headphones" className="relative block overflow-hidden bg-slate-100 dark:bg-slate-800/70">
                <img
                    className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="/image.png"
                    alt="Pulse Studio Pro wireless noise-cancelling headphones"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
                    New Release
                </span>
            </a>

            <div className="p-6">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <span>Wireless Audio</span>
                    <span>40h Battery</span>
                </div>

                <a href="/products/pulse-anc-headphones">
                    <h5 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        Pulse Studio Pro ANC Headphones
                    </h5>
                </a>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Adaptive active noise cancellation, plush memory-foam ear cushions, and lossless USB-C audio.
                </p>

                <div className="mt-4 flex items-center gap-2">
                    <div className="flex items-center text-amber-400" aria-label="4.5 out of 5 stars">
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 22 20" aria-hidden="true">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 22 20" aria-hidden="true">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 22 20" aria-hidden="true">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 22 20" aria-hidden="true">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                        <svg className="h-4 w-4 text-slate-300 dark:text-slate-600" viewBox="0 0 22 20" fill="currentColor" aria-hidden="true">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                        </svg>
                    </div>
                    <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                        4.5
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">(128 reviews)</span>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">$249</span>
                        <span className="ml-2 text-xs text-slate-400 line-through">$299</span>
                    </div>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}