import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { resolveSwipeDirection } from '../utils/slider';
import { FlavorImageCard } from './FlavorImageCard';
import { FloatingIngredients } from './FloatingIngredients';

interface FlavorSliderProps {
  flavor: Flavor;
  activeIndex: number;
  total: number;
  direction: number;
  onPrev: () => void;
  onNext: () => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 150 : -150,
    opacity: 0,
    scale: 0.88,
    rotate: direction >= 0 ? 6 : -6,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      x: { type: 'spring' as const, stiffness: 210, damping: 24, mass: 0.9 },
      scale: { type: 'spring' as const, stiffness: 220, damping: 24, mass: 0.9 },
      rotate: { type: 'spring' as const, stiffness: 190, damping: 22, mass: 0.9 },
      opacity: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -150 : 150,
    opacity: 0,
    scale: 0.86,
    rotate: direction >= 0 ? -6 : 6,
    transition: {
      duration: 0.34,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

const reducedSlideVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const backdropTitleVariants = {
  enter: {
    y: 34,
    opacity: 0,
    scale: 0.97,
  },
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.56,
      delay: 0.14,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    y: -22,
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1] as const,
    },
  },
};

const reducedBackdropVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.28, delay: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export function FlavorSlider({
  flavor,
  activeIndex,
  total,
  direction,
  onPrev,
  onNext,
}: FlavorSliderProps) {
  const prefersReduced = useReducedMotion() ?? false;

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeDir = resolveSwipeDirection(info.offset.x);
    if (swipeDir === 1) {
      onNext();
    } else if (swipeDir === -1) {
      onPrev();
    }
  };

  const handleKeyOnStage = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrev();
    }
  };

  return (
    <main
      className="relative z-10 flex flex-1 min-h-0 w-full items-center justify-center overflow-hidden px-4 py-4 sm:px-8 sm:py-5 lg:px-14 lg:py-6"
      aria-label="Katalog geser varian rasa Bozzz"
      onKeyDown={handleKeyOnStage}
    >
      {/* Monumental bold editorial flavor name behind the product can (staggered slide-up + fade-in) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={flavor.id}
            variants={prefersReduced ? reducedBackdropVariants : backdropTitleVariants}
            initial="enter"
            animate="center"
            exit="exit"
            data-testid="backdrop-title"
            className="absolute font-display font-extrabold uppercase tracking-[-0.05em] leading-[0.86] whitespace-nowrap select-none text-center transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              fontSize: 'clamp(4.4rem, 17vw, 15.5rem)',
              color: flavor.backdropInk,
            }}
          >
            {flavor.backdropTitle}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating botanical ingredients & subtle mouse parallax */}
      <FloatingIngredients flavorId={flavor.id} />

      {/* Left Arrow */}
      <motion.button
        type="button"
        onClick={onPrev}
        aria-label="Varian sebelumnya"
        whileHover={prefersReduced ? undefined : { scale: 1.08 }}
        whileTap={prefersReduced ? undefined : { scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className="absolute left-3 sm:left-6 lg:left-10 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full border cursor-pointer backdrop-blur-[6px] transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: flavor.surfaceBg,
          borderColor: flavor.borderColor,
          color: flavor.ink,
          outlineColor: flavor.accent,
        }}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </motion.button>

      {/* Right Arrow */}
      <motion.button
        type="button"
        onClick={onNext}
        aria-label="Varian berikutnya"
        whileHover={prefersReduced ? undefined : { scale: 1.08 }}
        whileTap={prefersReduced ? undefined : { scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className="absolute right-3 sm:right-6 lg:right-10 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full border cursor-pointer backdrop-blur-[6px] transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: flavor.surfaceBg,
          borderColor: flavor.borderColor,
          color: flavor.ink,
          outlineColor: flavor.accent,
        }}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </motion.button>

      {/* Centered Draggable Product Hero */}
      <div className="relative z-10 flex h-full min-h-0 w-full items-center justify-center">
        <AnimatePresence mode="sync" custom={direction} initial={false}>
          <motion.section
            key={flavor.id}
            custom={direction}
            variants={prefersReduced ? reducedSlideVariants : slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragSnapToOrigin
            onDragEnd={handleDragEnd}
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} dari ${total}: ${flavor.name}`}
            data-testid="active-slide"
            data-flavor-id={flavor.id}
            className="absolute inset-0 flex h-full min-h-0 w-full items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y will-change-transform"
          >
            <div className="relative flex h-full max-h-[43dvh] sm:max-h-[49dvh] lg:max-h-[56dvh] min-h-0 flex-col items-center justify-center">
              {/* Soft studio rim-light aura behind the cylindrical aluminum edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-18%] inset-y-[6%] z-0 rounded-full opacity-75 blur-2xl transition-colors duration-[600ms]"
                style={{
                  background: flavor.isDarkTheme
                    ? 'radial-gradient(ellipse 46% 52% at 50% 48%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.08) 46%, rgba(255, 255, 255, 0) 76%)'
                    : 'radial-gradient(ellipse 46% 52% at 50% 48%, rgba(255, 255, 255, 0.58) 0%, rgba(255, 255, 255, 0.2) 48%, rgba(255, 255, 255, 0) 76%)',
                }}
              />
              {/* Subtle continuous vertical float while resting centered */}
              <div className="bozzz-can-float relative z-10 flex min-h-0 flex-1 w-auto max-w-[78vw] sm:max-w-[58vw] lg:max-w-[40vw] items-center justify-center will-change-transform">
                <FlavorImageCard
                  flavor={flavor}
                  priority={activeIndex === 0}
                  className="h-full min-h-0 w-auto max-w-full"
                />
              </div>
              {/* Dual-layer realistic studio contact shadow breathing subtly in sync with can float */}
              <div
                aria-hidden="true"
                className="bozzz-shadow-breathe relative z-0 pointer-events-none shrink-0 -mt-2 h-5 w-[64%] max-w-[240px] rounded-full transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  background: flavor.isDarkTheme
                    ? 'radial-gradient(ellipse 38% 36% at 50% 42%, rgba(0, 0, 0, 0.56) 0%, rgba(0, 0, 0, 0.28) 42%, rgba(0, 0, 0, 0) 78%)'
                    : 'radial-gradient(ellipse 40% 38% at 50% 42%, rgba(36, 24, 10, 0.34) 0%, rgba(36, 24, 10, 0.14) 44%, rgba(36, 24, 10, 0) 78%)',
                }}
              />
            </div>
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  );
}
