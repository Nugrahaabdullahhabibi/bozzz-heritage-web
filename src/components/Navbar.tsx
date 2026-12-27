import { ChefHat, ReceiptText, ShoppingBag } from 'lucide-react';
import type { Flavor } from '../data/flavors';

export type AppPage = 'home' | 'varian' | 'tentang';

interface NavbarProps {
  activeFlavor: Flavor;
  activePage: AppPage;
  cartCount: number;
  waitingOrderCount: number;
  activeOrderNumber: string | null;
  onOpenVariants: () => void;
  onOpenAbout: () => void;
  onOpenCart: () => void;
  onOpenKitchen: () => void;
  onOpenOrderStatus: () => void;
  onSelectHome: () => void;
}

export function Navbar({
  activeFlavor,
  activePage,
  cartCount,
  waitingOrderCount,
  activeOrderNumber,
  onOpenVariants,
  onOpenAbout,
  onOpenCart,
  onOpenKitchen,
  onOpenOrderStatus,
  onSelectHome,
}: NavbarProps) {
  return (
    <header
      className="relative z-20 flex h-14 md:h-[66px] w-full shrink-0 items-center justify-between gap-3 md:gap-8 px-4 sm:px-8 lg:px-12 border-b transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        borderColor: activeFlavor.borderColor,
        color: activeFlavor.ink,
      }}
    >
      {/* Zone 1: Single-line brand wordmark */}
      <button
        type="button"
        onClick={onSelectHome}
        className="font-display text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm transition-colors duration-[600ms]"
        style={{ color: activeFlavor.ink, outlineColor: activeFlavor.accent }}
        aria-label="Bozzz, kembali ke varian pertama"
      >
        Bozzz
      </button>

      {/* Zone 2: Minimal navigation links */}
      <nav
        aria-label="Navigasi utama"
        className="flex items-center gap-4 sm:gap-7 text-sm font-medium"
      >
        <button
          type="button"
          onClick={onOpenVariants}
          aria-current={activePage === 'varian' ? 'page' : undefined}
          className="relative whitespace-nowrap shrink-0 py-1 cursor-pointer transition-all duration-[600ms] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
          style={{
            color: activeFlavor.ink,
            opacity: activePage === 'varian' ? 1 : 0.78,
            outlineColor: activeFlavor.accent,
          }}
        >
          Varian
          {activePage === 'varian' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
              style={{ backgroundColor: activeFlavor.accent }}
            />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenAbout}
          aria-current={activePage === 'tentang' ? 'page' : undefined}
          className="relative whitespace-nowrap shrink-0 py-1 cursor-pointer transition-all duration-[600ms] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
          style={{
            color: activeFlavor.ink,
            opacity: activePage === 'tentang' ? 1 : 0.78,
            outlineColor: activeFlavor.accent,
          }}
        >
          Tentang
          {activePage === 'tentang' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
              style={{ backgroundColor: activeFlavor.accent }}
            />
          )}
        </button>
      </nav>

      {/* Zone 3: Quick actions (Active order status, Mode Dapur, Cart) */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {activeOrderNumber && (
          <button
            type="button"
            onClick={onOpenOrderStatus}
            aria-label={`Lihat status pesanan ${activeOrderNumber}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-[600ms] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: activeFlavor.surfaceBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
              outlineColor: activeFlavor.accent,
            }}
          >
            <ReceiptText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{activeOrderNumber}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenKitchen}
          aria-label={`Buka Mode Dapur${
            waitingOrderCount > 0 ? `, ${waitingOrderCount} pesanan menunggu` : ''
          }`}
          data-testid="open-kitchen-btn"
          className="relative inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-[600ms] hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: activeFlavor.surfaceBg,
            borderColor: activeFlavor.borderColor,
            color: activeFlavor.ink,
            outlineColor: activeFlavor.accent,
          }}
        >
          <ChefHat className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden md:inline">Mode Dapur</span>
          {waitingOrderCount > 0 && (
            <span
              data-testid="kitchen-badge"
              className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold leading-none text-[#1A1404] tabular-nums"
            >
              {waitingOrderCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer shadow-sm transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: activeFlavor.cartBtnBg,
            color: activeFlavor.cartBtnInk,
            outlineColor: activeFlavor.accent,
          }}
          aria-label={`Buka keranjang belanja, ${cartCount} item`}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Keranjang</span>
          <span
            className="tabular-nums font-semibold"
            data-testid="cart-count"
          >
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
