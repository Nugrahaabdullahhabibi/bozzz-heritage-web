import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, PackageCheck, Plus } from 'lucide-react';
import type { Flavor, FlavorCategory } from '../data/flavors';
import {
  CATALOG_FILTERS,
  filterFlavorsByCategory,
  getMixPackTotal,
} from '../utils/catalog';
import { formatRupiah } from '../utils/slider';
import { ScrollReveal } from './ScrollReveal';

interface VarianPageProps {
  flavors: Flavor[];
  activeFlavor: Flavor;
  onAddSingle: (flavorId: string) => void;
  onOrderMixPack: () => void;
  onInspectFlavor: (flavorIndex: number) => void;
}

export function VarianPage({
  flavors,
  activeFlavor,
  onAddSingle,
  onOrderMixPack,
  onInspectFlavor,
}: VarianPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FlavorCategory>('semua');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const filteredFlavors = filterFlavorsByCategory(flavors, selectedCategory);
  const mixPackTotal = getMixPackTotal(flavors);

  const handleQuickAdd = (flavorId: string) => {
    onAddSingle(flavorId);
    setJustAddedId(flavorId);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAddedId((curr) => (curr === flavorId ? null : curr));
    }, 1100);
  };

  return (
    <motion.div
      ref={scrollRef}
      key="page-varian"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10"
      data-testid="varian-page"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:gap-10 pb-10">
        {/* Page Header & Category Filter */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: activeFlavor.mutedInk }}
            >
              Katalog Bozzz · 6 Varian Rasa
            </p>
            <h1
              className="font-display mt-2 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08]"
              style={{ color: activeFlavor.ink }}
            >
              Pilih kesegaran favoritmu.
            </h1>
            <p
              className="mt-2.5 text-sm sm:text-base leading-relaxed"
              style={{ color: activeFlavor.mutedInk }}
            >
              Setiap kaleng Bozzz diracik rendah gula dalam kemasan 250 ml.
              Tambahkan langsung ke keranjang untuk masuk ke antrean dapur.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori rasa Bozzz"
            className="flex flex-wrap items-center gap-2"
          >
            {CATALOG_FILTERS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`filter-${tab.id}`}
                  onClick={() => setSelectedCategory(tab.id)}
                  className="rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: isActive
                      ? activeFlavor.accent
                      : activeFlavor.surfaceBg,
                    color: isActive ? activeFlavor.accentInk : activeFlavor.ink,
                    borderColor: isActive
                      ? activeFlavor.accent
                      : activeFlavor.borderColor,
                    outlineColor: activeFlavor.accent,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Product Grid */}
        <section
          aria-label="Daftar produk minuman Bozzz"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          data-testid="catalog-grid"
        >
          {filteredFlavors.map((flavor) => {
            const originalIndex = flavors.findIndex((f) => f.id === flavor.id);
            const isAdded = justAddedId === flavor.id;
            return (
              <motion.article
                key={flavor.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some', root: scrollRef }}
                transition={{
                  duration: 0.42,
                  delay: (originalIndex % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-testid={`catalog-card-${flavor.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border shadow-lg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.42)]"
                style={{
                  backgroundColor: activeFlavor.modalBg,
                  borderColor: activeFlavor.borderColor,
                  color: activeFlavor.ink,
                }}
              >
                {/* Studio can visual with badge, subtle zoom & thickening ground shadow on hover */}
                <button
                  type="button"
                  onClick={() => onInspectFlavor(originalIndex)}
                  aria-label={`Lihat detail ${flavor.name}`}
                  className="relative flex h-60 sm:h-64 w-full flex-col items-center justify-center overflow-hidden p-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset"
                  style={{
                    background: flavor.radialGradient,
                    outlineColor: flavor.accent,
                  }}
                >
                  <span
                    className="absolute top-3.5 left-3.5 z-10 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-sm"
                    style={{
                      backgroundColor: flavor.accent,
                      color: flavor.accentInk,
                    }}
                  >
                    {flavor.badge}
                  </span>

                  <span
                    className="absolute top-3.5 right-3.5 z-10 text-xs font-semibold tabular-nums opacity-75"
                    style={{ color: flavor.ink }}
                  >
                    {flavor.indexLabel}
                  </span>

                  <div className="relative flex h-full min-h-0 w-full flex-col items-center justify-center">
                    <img
                      src={flavor.image}
                      alt={`Kaleng minuman Bozzz rasa ${flavor.name}`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="relative z-10 h-[94%] w-auto max-w-full object-contain select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] group-hover:-translate-y-1.5"
                      style={{
                        filter: flavor.isDarkTheme
                          ? 'drop-shadow(0 14px 18px rgba(0, 0, 0, 0.32))'
                          : 'drop-shadow(0 12px 16px rgba(42, 30, 12, 0.18))',
                      }}
                    />
                    {/* Dedicated elliptical studio contact shadow that thickens smoothly on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none relative z-0 -mt-1.5 h-3.5 w-28 rounded-full opacity-65 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-125 group-hover:opacity-100"
                      style={{
                        background: flavor.isDarkTheme
                          ? 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.24) 50%, rgba(0, 0, 0, 0) 80%)'
                          : 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(36, 24, 10, 0.42) 0%, rgba(36, 24, 10, 0.16) 52%, rgba(36, 24, 10, 0) 80%)',
                      }}
                    />
                  </div>
                </button>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <button
                    type="button"
                    onClick={() => onInspectFlavor(originalIndex)}
                    className="text-left cursor-pointer"
                  >
                    <h2 className="font-display text-xl font-bold tracking-tight">
                      {flavor.name}
                    </h2>
                    <p
                      className="mt-1 text-xs sm:text-sm truncate"
                      style={{ color: activeFlavor.mutedInk }}
                    >
                      {flavor.notes}
                    </p>
                  </button>

                  <p
                    className="mt-3 text-xs font-medium tabular-nums"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    {flavor.volume} · {flavor.calories}
                  </p>

                  <div
                    className="mt-4 flex items-center justify-between gap-3 border-t pt-4"
                    style={{ borderColor: activeFlavor.borderColor }}
                  >
                    <span className="font-display text-xl font-bold tabular-nums tracking-tight">
                      {formatRupiah(flavor.price)}
                    </span>

                    <button
                      type="button"
                      data-testid={`add-catalog-${flavor.id}`}
                      onClick={() => handleQuickAdd(flavor.id)}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-4 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer shadow-sm transition-all duration-200 hover:brightness-95 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        backgroundColor: activeFlavor.accent,
                        color: activeFlavor.accentInk,
                        outlineColor: activeFlavor.accent,
                      }}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Ditambahkan</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Keranjang</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* Bottom Promo Banner: Paket Mix 6 Varian Bozzz */}
        <ScrollReveal scrollRootRef={scrollRef}>
          <section
            aria-labelledby="mix-pack-title"
            data-testid="mix-pack-banner"
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-8 lg:p-10 shadow-xl"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: activeFlavor.surfaceBg,
                  borderColor: activeFlavor.borderColor,
                  color: activeFlavor.ink,
                }}
              >
                <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Paket Koleksi Lengkap
              </span>

              <h2
                id="mix-pack-title"
                className="font-display mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight"
              >
                Paket Mix 6 Varian Bozzz
              </h2>

              <p
                className="mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed"
                style={{ color: activeFlavor.mutedInk }}
              >
                Nikmati semua 6 rasa ikonik Bozzz dalam satu pesanan: Strawberry
                Burst, Mango Tropical, Matcha Zen, Blueberry Mist, Citrus Zing,
                dan Lychee Rose (6 × 250 ml).
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div>
                  <p
                    className="text-xs"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    Total 6 kaleng
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">
                    {formatRupiah(mixPackTotal)}
                  </p>
                </div>

                <button
                  type="button"
                  data-testid="order-mix-pack-btn"
                  onClick={onOrderMixPack}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold cursor-pointer shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: activeFlavor.accent,
                    color: activeFlavor.accentInk,
                    outlineColor: activeFlavor.accent,
                  }}
                >
                  Pesan Paket
                </button>
              </div>
            </div>

            {/* Clean 6-can showcase row */}
            <div
              className="flex items-end justify-center gap-1 sm:gap-2 rounded-2xl border p-4 sm:p-5"
              style={{
                backgroundColor: activeFlavor.surfaceBg,
                borderColor: activeFlavor.borderColor,
              }}
              aria-hidden="true"
            >
              {flavors.map((flavor, idx) => (
                <div
                  key={flavor.id}
                  className="flex h-28 sm:h-36 flex-1 items-end justify-center"
                >
                  <img
                    src={flavor.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-auto max-w-full object-contain select-none"
                    style={{
                      transform: `translateY(${idx % 2 === 0 ? '0px' : '-8px'})`,
                      filter: flavor.isDarkTheme
                        ? 'drop-shadow(0 10px 14px rgba(0, 0, 0, 0.35))'
                        : 'drop-shadow(0 10px 14px rgba(48, 34, 16, 0.2))',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          </section>
        </ScrollReveal>
      </div>
    </motion.div>
  );
}
