"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Deals & offers shown on the home page. To add a new offer, drop a 1920x768
// image into /public/images/home/deals and add an entry here.
const DEALS = [
  {
    image: "/images/home/deals/special-deal-biryani-dahi-bhallay.webp",
    alt: "Special Deal: Full Plate Biryani (Simple) + Full Plate Dahi Bhallay for Rs. 649, valid from 2 PM to 7 PM",
    href: "/menu",
  },
  {
    image: "/images/home/deals/order-online-free-gift.webp",
    alt: "Order online and get a free gift: complimentary Saunf with your online order",
    href: "/menu",
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD_PX = 50;

export default function DealsSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const count = DEALS.length;

  const goTo = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count, next, index]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    didSwipe.current = true;
    if (delta < 0) next();
    else prev();
  };

  if (count === 0) return null;

  return (
    <section aria-roledescription="carousel" aria-label="Deals and offers" className="w-full bg-[#FFFFFF] pb-5 pt-1 sm:pb-6 lg:pb-8">
      <div className="site-container">
        <div
          className="group relative overflow-hidden rounded-2xl shadow-[0_18px_44px_rgba(17,24,39,0.10)] sm:rounded-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
          }}
        >
          <div
            className="flex touch-pan-y select-none transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (dragStartX.current = null)}
          >
            {DEALS.map((deal, i) => (
              <Link
                key={deal.image}
                href={deal.href}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${deal.alt}`}
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
                draggable={false}
                onClick={(e) => {
                  // A swipe shouldn't also count as a click on the banner.
                  if (didSwipe.current) e.preventDefault();
                }}
                className="relative block aspect-[1920/768] w-full shrink-0 bg-brand-surface"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={deal.image}
                  alt={deal.alt}
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className="h-full w-full object-cover"
                />
              </Link>
            ))}
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous offer"
                className="absolute left-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-secondary shadow-md transition-all duration-200 hover:bg-white hover:text-brand-primary sm:left-4 sm:h-11 sm:w-11 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next offer"
                className="absolute right-2 top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-secondary shadow-md transition-all duration-200 hover:bg-white hover:text-brand-primary sm:right-4 sm:h-11 sm:w-11 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.5} />
              </button>

              <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1.5 backdrop-blur-sm sm:bottom-4 sm:gap-2">
                {DEALS.map((deal, i) => (
                  <button
                    key={deal.image}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show offer ${i + 1}`}
                    aria-current={i === index}
                    className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                      i === index ? "w-5 bg-white sm:w-7" : "w-1.5 bg-white/60 hover:bg-white/90 sm:w-2"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
