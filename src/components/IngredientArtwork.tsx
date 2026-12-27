import type { IngredientKind } from '../data/ingredients';

interface IngredientArtworkProps {
  kind: IngredientKind;
  idPrefix: string;
}

export function IngredientArtwork({ kind, idPrefix }: IngredientArtworkProps) {
  switch (kind) {
    case 'strawberry':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id={`${idPrefix}-sb`} cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FF7A90" />
              <stop offset="60%" stopColor="#E12B4A" />
              <stop offset="100%" stopColor="#94112B" />
            </radialGradient>
            <linearGradient id={`${idPrefix}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#72B862" />
              <stop offset="100%" stopColor="#2E6B32" />
            </linearGradient>
          </defs>
          <path
            d="M40 20C55 20 63 32 59 48C55 61 46 69 40 72C34 69 25 61 21 48C17 32 25 20 40 20Z"
            fill={`url(#${idPrefix}-sb)`}
          />
          <ellipse cx="32" cy="36" rx="4" ry="8" fill="#FFC0CB" opacity="0.32" transform="rotate(-18 32 36)" />
          <g fill="#FFE49E" opacity="0.9">
            <ellipse cx="33" cy="40" rx="1.4" ry="2.2" transform="rotate(-12 33 40)" />
            <ellipse cx="47" cy="40" rx="1.4" ry="2.2" transform="rotate(12 47 40)" />
            <ellipse cx="40" cy="46" rx="1.4" ry="2.2" />
            <ellipse cx="31" cy="52" rx="1.3" ry="2.1" transform="rotate(-16 31 52)" />
            <ellipse cx="49" cy="52" rx="1.3" ry="2.1" transform="rotate(16 49 52)" />
            <ellipse cx="40" cy="58" rx="1.3" ry="2.0" />
            <ellipse cx="36" cy="64" rx="1.1" ry="1.8" transform="rotate(-10 36 64)" />
            <ellipse cx="44" cy="64" rx="1.1" ry="1.8" transform="rotate(10 44 64)" />
          </g>
          <path
            d="M40 22C34 14 26 14 22 18C26 22 32 24 38 24C34 26 30 28 28 31C33 30 37 27 40 25C43 27 47 30 52 31C50 28 46 26 42 24C48 24 54 22 58 18C54 14 46 14 40 22Z"
            fill={`url(#${idPrefix}-leaf)`}
          />
          <path d="M40 20C40 15 41 11 43 9" stroke="#2E6B32" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'mint-leaf':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-mint`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#94D688" />
              <stop offset="55%" stopColor="#4F9A52" />
              <stop offset="100%" stopColor="#265A2B" />
            </linearGradient>
          </defs>
          <path
            d="M18 62C14 40 28 18 60 16C62 46 42 64 18 62Z"
            fill={`url(#${idPrefix}-mint)`}
          />
          <path d="M18 62C30 48 44 34 60 16" stroke="#C8F0BC" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M31 48C33 41 37 36 42 35" stroke="#C8F0BC" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M39 40C45 41 50 38 53 34" stroke="#C8F0BC" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.5" />
          <path d="M18 62L11 69" stroke="#2B6130" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'mango-slice':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-ms`} x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#FFF07C" />
              <stop offset="50%" stopColor="#FFC12B" />
              <stop offset="100%" stopColor="#E67A12" />
            </linearGradient>
          </defs>
          <path
            d="M16 42C24 64 56 64 66 36C52 38 30 38 16 42Z"
            fill="#C95A0A"
          />
          <path
            d="M16 40C24 18 56 18 66 34C54 44 32 46 16 40Z"
            fill={`url(#${idPrefix}-ms)`}
          />
          <ellipse cx="37" cy="30" rx="10" ry="3.5" fill="#FFF9C4" opacity="0.55" transform="rotate(-6 37 30)" />
        </svg>
      );

    case 'mango-cube':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-mct`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF38F" />
              <stop offset="100%" stopColor="#FFBE2E" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-mcl`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFAD26" />
              <stop offset="100%" stopColor="#DE6E09" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-mcr`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59016" />
              <stop offset="100%" stopColor="#B84B04" />
            </linearGradient>
          </defs>
          <path d="M40 16L62 28L40 40L18 28Z" fill={`url(#${idPrefix}-mct)`} />
          <path d="M18 28L40 40V64L18 52Z" fill={`url(#${idPrefix}-mcl)`} />
          <path d="M40 40L62 28V52L40 64Z" fill={`url(#${idPrefix}-mcr)`} />
          <path d="M24 27L39 20L52 27" stroke="#FFFCE0" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
        </svg>
      );

    case 'tropical-leaf':
    case 'tea-leaf':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-tl`} x1="10%" y1="15%" x2="90%" y2="85%">
              <stop offset="0%" stopColor={kind === 'tea-leaf' ? '#A8CC95' : '#8AD066'} />
              <stop offset="60%" stopColor={kind === 'tea-leaf' ? '#58824B' : '#3C8C40'} />
              <stop offset="100%" stopColor={kind === 'tea-leaf' ? '#2A4D28' : '#1E5625'} />
            </linearGradient>
          </defs>
          <path
            d="M15 62C12 36 32 16 64 16C62 46 42 66 15 62Z"
            fill={`url(#${idPrefix}-tl)`}
          />
          <path d="M15 62C31 46 46 31 64 16" stroke="#DAF2CC" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.65" />
          <path d="M15 62L9 68" stroke="#285026" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'matcha-bud':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-mb1`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8DAA6" />
              <stop offset="100%" stopColor="#416B3A" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-mb2`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94BA82" />
              <stop offset="100%" stopColor="#2B4E28" />
            </linearGradient>
          </defs>
          <path d="M40 60C20 56 12 38 18 22C34 26 42 42 40 60Z" fill={`url(#${idPrefix}-mb2)`} />
          <path d="M40 60C60 56 68 38 62 22C46 26 38 42 40 60Z" fill={`url(#${idPrefix}-mb1)`} />
          <path d="M40 60L40 69" stroke="#2B4E28" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'blueberry':
    case 'blueberry-pair':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id={`${idPrefix}-bb1`} cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#97A1E8" />
              <stop offset="52%" stopColor="#444C99" />
              <stop offset="100%" stopColor="#1D224E" />
            </radialGradient>
            <radialGradient id={`${idPrefix}-bb2`} cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#B2BAF5" />
              <stop offset="55%" stopColor="#525AA8" />
              <stop offset="100%" stopColor="#23285C" />
            </radialGradient>
          </defs>
          {kind === 'blueberry-pair' ? (
            <>
              <circle cx="30" cy="48" r="18" fill={`url(#${idPrefix}-bb1)`} />
              <ellipse cx="22" cy="41" rx="5" ry="3.2" fill="#E3E6FF" opacity="0.38" transform="rotate(-24 22 41)" />
              <circle cx="51" cy="36" r="17" fill={`url(#${idPrefix}-bb2)`} />
              <path d="M51 19L54 23L58 21L56 25L59 27L54 28L51 31L48 28L43 27L46 25L44 21L48 23Z" fill="#23285C" opacity="0.82" />
              <ellipse cx="44" cy="30" rx="4.5" ry="2.8" fill="#E3E6FF" opacity="0.4" transform="rotate(-25 44 30)" />
            </>
          ) : (
            <>
              <circle cx="40" cy="42" r="22" fill={`url(#${idPrefix}-bb2)`} />
              <path d="M40 20L43 25L48 22L46 27L50 29L44 30L40 34L36 30L30 29L34 27L32 22L37 25Z" fill="#1E2352" opacity="0.85" />
              <ellipse cx="31" cy="34" rx="6" ry="3.5" fill="#E5E8FF" opacity="0.4" transform="rotate(-26 31 34)" />
            </>
          )}
        </svg>
      );

    case 'lavender':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <path d="M40 68V18" stroke="#6E7C64" strokeWidth="2.4" strokeLinecap="round" />
          <g fill="#BFA8F5">
            <ellipse cx="35" cy="24" rx="5" ry="3.2" transform="rotate(-28 35 24)" />
            <ellipse cx="45" cy="26" rx="5" ry="3.2" transform="rotate(28 45 26)" />
            <ellipse cx="34" cy="34" rx="5.5" ry="3.5" transform="rotate(-24 34 34)" />
            <ellipse cx="46" cy="36" rx="5.5" ry="3.5" transform="rotate(24 46 36)" />
            <ellipse cx="35" cy="45" rx="5.2" ry="3.4" transform="rotate(-22 35 45)" />
            <ellipse cx="45" cy="47" rx="5.2" ry="3.4" transform="rotate(22 45 47)" />
          </g>
          <ellipse cx="40" cy="18" rx="4" ry="5" fill="#D4C4FA" />
        </svg>
      );

    case 'lime-wheel':
    case 'lemon-slice': {
      const isLime = kind === 'lime-wheel';
      const rind = isLime ? '#3F8E24' : '#E3BA14';
      const pulp = isLime ? '#96DA47' : '#FFF066';
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <circle cx="40" cy="40" r="30" fill={rind} />
          <circle cx="40" cy="40" r="25.5" fill="#FCFEEB" />
          <g fill={pulp}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                d="M40 40 L34 19 A22 22 0 0 1 46 19 Z"
                transform={`rotate(${deg} 40 40)`}
              />
            ))}
          </g>
          <circle cx="40" cy="40" r="3.5" fill="#FCFEEB" />
          <ellipse cx="30" cy="28" rx="6" ry="3" fill="#FFFFFF" opacity="0.4" transform="rotate(-35 30 28)" />
        </svg>
      );
    }

    case 'citrus-zest':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <path
            d="M16 58C24 44 48 44 44 30C40 16 62 16 64 28"
            stroke="#EAB90E"
            strokeWidth="7.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 58C24 44 48 44 44 30C40 16 62 16 64 28"
            stroke="#FFF48A"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </svg>
      );

    case 'lychee':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id={`${idPrefix}-lyc`} cx="36%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F5ECEB" />
              <stop offset="100%" stopColor="#DEC7C4" />
            </radialGradient>
            <linearGradient id={`${idPrefix}-lycshell`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EA6A84" />
              <stop offset="100%" stopColor="#9C2A45" />
            </linearGradient>
          </defs>
          {/* Textured rosy lychee peel cradling the peeled white fruit */}
          <path
            d="M16 40C16 58 29 69 47 67C53 66 58 61 60 55C48 56 34 50 28 38C25 32 22 33 16 40Z"
            fill={`url(#${idPrefix}-lycshell)`}
          />
          <g fill="#C94664" opacity="0.55">
            <circle cx="24" cy="50" r="1.8" />
            <circle cx="30" cy="56" r="1.8" />
            <circle cx="38" cy="60" r="1.8" />
            <circle cx="46" cy="61" r="1.6" />
            <circle cx="28" cy="46" r="1.5" />
            <circle cx="35" cy="52" r="1.5" />
          </g>
          {/* Translucent peeled lychee flesh */}
          <ellipse cx="44" cy="36" rx="19" ry="18" fill={`url(#${idPrefix}-lyc)`} />
          <ellipse cx="36" cy="28" rx="6" ry="3.2" fill="#FFFFFF" opacity="0.92" transform="rotate(-24 36 28)" />
        </svg>
      );

    case 'rose-petal':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-rp`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FFE6EE" />
              <stop offset="48%" stopColor="#F2A4BE" />
              <stop offset="100%" stopColor="#BF4B73" />
            </linearGradient>
          </defs>
          {/* Tapered curved rose petal silhouette */}
          <path
            d="M40 66C32 58 14 44 16 26C18 14 31 12 40 21C49 12 62 14 64 26C66 44 48 58 40 66Z"
            fill={`url(#${idPrefix}-rp)`}
          />
          {/* Soft inner crease & luminous edge */}
          <path
            d="M40 62C36 48 36 34 40 22"
            stroke="#D66D92"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.35"
          />
          <path
            d="M22 28C22 18 31 16 37 22"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />
        </svg>
      );

    case 'ice-cube':
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-sm" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-ice`} x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#E1F4FF" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#B8E0F7" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          <rect
            x="16"
            y="16"
            width="48"
            height="48"
            rx="12"
            fill={`url(#${idPrefix}-ice)`}
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeOpacity="0.72"
          />
          <path
            d="M25 30C25 25 29 24 35 24"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx="51" cy="52" r="3" fill="#FFFFFF" opacity="0.55" />
        </svg>
      );

    case 'droplet':
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-sm" aria-hidden="true">
          <defs>
            <radialGradient id={`${idPrefix}-drop`} cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#E6F5FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B7DDF5" stopOpacity="0.68" />
            </radialGradient>
          </defs>
          <path
            d="M40 12C48 27 62 39 62 52C62 64.5 52 72 40 72C28 72 18 64.5 18 52C18 39 32 27 40 12Z"
            fill={`url(#${idPrefix}-drop)`}
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeOpacity="0.78"
          />
          <ellipse cx="32" cy="48" rx="4.5" ry="9" fill="#FFFFFF" opacity="0.78" transform="rotate(-14 32 48)" />
        </svg>
      );
  }
}
