import { useEffect, type CSSProperties } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  FLAVOR_INGREDIENTS,
  type FloatingIngredientSpec,
} from '../data/ingredients';
import { computeParallaxOffset } from '../utils/slider';
import { IngredientArtwork } from './IngredientArtwork';

interface FloatingIngredientsProps {
  flavorId: string;
}

interface FloatingItemProps {
  spec: FloatingIngredientSpec;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reducedMotion: boolean;
}

function FloatingItem({
  spec,
  mouseX,
  mouseY,
  reducedMotion,
}: FloatingItemProps) {
  const parallaxX = useTransform(mouseX, (v) =>
    reducedMotion ? 0 : computeParallaxOffset(v, spec.parallaxFactor)
  );
  const parallaxY = useTransform(mouseY, (v) =>
    reducedMotion ? 0 : computeParallaxOffset(v, spec.parallaxFactor * 0.8)
  );

  // Subtle optical depth: keep fruits, leaves, petals, and ice crisp while preserving gentle separation
  const depthStrength = Math.min(1, Math.abs(spec.parallaxFactor) / 28);
  const blurPx = Math.max(0, 0.85 - depthStrength * 0.75).toFixed(2);

  return (
    <motion.div
      style={{
        left: `${spec.xPct}%`,
        top: `${spec.yPct}%`,
        width: `${spec.size}px`,
        height: `${spec.size}px`,
        x: parallaxX,
        y: parallaxY,
        filter: `blur(${blurPx}px)`,
      }}
      data-testid="floating-ingredient"
      data-kind={spec.kind}
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 will-change-transform ${
        spec.showOnMobile && spec.yPct < 50 ? 'block' : 'hidden sm:block'
      }`}
    >
      {/* Pop-in on enter / Zoom-out & fade-out on exit */}
      <motion.div
        className="h-full w-full"
        initial={reducedMotion ? { opacity: 0 } : { scale: 0.3, opacity: 0 }}
        animate={
          reducedMotion
            ? { opacity: spec.opacity }
            : {
                scale: 1,
                opacity: spec.opacity,
                transition: {
                  type: 'spring',
                  stiffness: 260,
                  damping: 20,
                  delay: spec.enterDelay,
                },
              }
        }
        exit={
          reducedMotion
            ? { opacity: 0, transition: { duration: 0.2 } }
            : {
                scale: 0.4,
                opacity: 0,
                transition: { duration: 0.34, ease: [0.4, 0, 1, 1] },
              }
        }
      >
        {/* Extra slow, calm organic floating drift (CSS keyframes avoid AnimatePresence mount-freeze) */}
        <div
          className={`h-full w-full ${reducedMotion ? '' : 'bozzz-ingredient-drift'}`}
          style={
            {
              '--float-x': `${(spec.floatX * 0.8).toFixed(2)}px`,
              '--float-y': `${(spec.floatY * 0.85).toFixed(2)}px`,
              '--rot-min': `${(spec.rotate - spec.floatRotate * 0.75).toFixed(2)}deg`,
              '--rot-max': `${(spec.rotate + spec.floatRotate * 0.75).toFixed(2)}deg`,
              '--float-dur': `${(spec.duration * 1.5).toFixed(2)}s`,
              '--float-delay': `${(-spec.enterDelay * 3.5).toFixed(2)}s`,
              transform: reducedMotion ? `rotate(${spec.rotate}deg)` : undefined,
            } as CSSProperties
          }
        >
          <IngredientArtwork kind={spec.kind} idPrefix={spec.id} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function FloatingIngredients({ flavorId }: FloatingIngredientsProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 85, damping: 22, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 85, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w) * 2 - 1;
      const ny = (e.clientY / h) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  const items = FLAVOR_INGREDIENTS[flavorId] ?? [];

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
      aria-hidden="true"
      data-testid="floating-ingredients-layer"
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={flavorId}
          className="absolute inset-0"
          data-flavor-ingredients={flavorId}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.36 } }}
        >
          {items.map((spec) => (
            <FloatingItem
              key={spec.id}
              spec={spec}
              mouseX={smoothX}
              mouseY={smoothY}
              reducedMotion={prefersReduced}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
