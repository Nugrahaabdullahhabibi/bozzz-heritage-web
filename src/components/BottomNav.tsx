import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { formatRupiah } from '../utils/slider';

interface BottomNavProps {
  flavors: Flavor[];
  activeIndex: number;
  activeFlavor: Flavor;
  onSelect: (index: number) => void;
  onOpenDetail: () => void;
}

export function BottomNav({
  flavors,
  activeIndex,
  activeFlavor,
  onSelect,
  onOpenDetail,
}: BottomNavProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <footer
      className="relative z-20 w-full shrink-0 border-t px-5 sm:px-8 lg:px-12 py-3.5 sm:py-4 lg:py-5 transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        borderColor: activeFlavor.borderColor,
        color: activeFlavor.ink,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-3 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 lg:gap-10">
        {/* Left: Variant number label, flavor title, short description & main composition (fixed min-height prevents layout jump) */}
        <div className="min-w-0 min-h-[118px] sm:min-h-[124px] md:min-h-[128px] lg:min-h-[124px] flex items-center justify-center md:justify-start">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFlavor.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div
                className="flex items-center gap-2 text-[11px] sm:text-xs font-medium transition-colors duration-[600ms]"
                style={{ color: activeFlavor.mutedInk }}
              >
                <span className="tabular-nums">
                  {activeFlavor.indexLabel} / 0{flavors.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeFlavor.subtitle}</span>
              </div>

              <h1
                className="font-display mt-0.5 text-xl sm:text-2xl lg:text-[1.85rem] font-bold tracking-tight leading-tight transition-colors duration-[600ms]"
                style={{ color: activeFlavor.ink }}
              >
                {activeFlavor.name}
              </h1>

              <p
                className="mt-1 max-w-[44ch] text-xs sm:text-[13px] leading-snug lg:leading-relaxed transition-colors duration-[600ms]"
                style={{ color: activeFlavor.mutedInk }}
              >
                {activeFlavor.description}
              </p>

              <p
                className="mt-1.5 text-[11px] sm:text-xs font-medium transition-colors duration-[600ms]"
                style={{ color: activeFlavor.ink }}
              >
                <span
                  className="font-normal"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  Komposisi utama:{' '}
                </span>
                {activeFlavor.composition}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center: Pagination dots indicator for all 6 flavors */}
        <div className="order-3 md:order-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
          <div
            role="tablist"
            aria-label="Indikator posisi 6 varian rasa"
            className="flex items-center gap-1"
          >
            {flavors.map((flavor, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={flavor.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${flavor.indexLabel} ${flavor.name}`}
                  title={`${flavor.indexLabel} ${flavor.name}`}
                  onClick={() => onSelect(idx)}
                  className="flex h-7 min-w-[22px] items-center justify-center px-0.5 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 transition-transform hover:scale-110 active:scale-95"
                  style={{ outlineColor: activeFlavor.accent }}
                >
                  <motion.span
                    layout
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-2 rounded-full transition-colors duration-[600ms]"
                    style={{
                      width: isActive ? '26px' : '8px',
                      backgroundColor: isActive
                        ? activeFlavor.accent
                        : activeFlavor.borderColor,
                    }}
                  />
                </button>
              );
            })}
          </div>
          <span
            className="hidden md:block text-[11px] font-medium whitespace-nowrap transition-colors duration-[600ms]"
            style={{ color: activeFlavor.mutedInk }}
          >
            Geser atau pilih titik varian
          </span>
        </div>

        {/* Right: Size/calorie info, price & "Pesan Sekarang" button */}
        <div className="order-2 md:order-3 flex flex-row md:flex-col items-center justify-between md:items-end md:justify-center gap-3 md:gap-2 min-w-0">
          <div className="min-h-[44px] sm:min-h-[48px] flex flex-col justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeFlavor.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start md:items-end"
              >
                <span
                  className="text-[11px] sm:text-xs font-medium tabular-nums whitespace-nowrap transition-colors duration-[600ms]"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  {activeFlavor.volume} · {activeFlavor.sugar} · {activeFlavor.calories}
                </span>
                <span
                  className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-semibold tabular-nums tracking-tight leading-tight transition-colors duration-[600ms]"
                  style={{ color: activeFlavor.ink }}
                >
                  {formatRupiah(activeFlavor.price)}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={onOpenDetail}
            whileHover={prefersReduced ? undefined : { scale: 1.035, y: -1.5 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="group inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-full px-5 sm:px-6 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer shadow-lg hover:shadow-xl transition-[background-color,color,box-shadow] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: activeFlavor.accent,
              color: activeFlavor.accentInk,
              outlineColor: activeFlavor.accent,
            }}
          >
            <span>Pesan Sekarang</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
