import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { formatRupiah } from '../utils/slider';

interface ProductDetailModalProps {
  isOpen: boolean;
  flavor: Flavor;
  onClose: () => void;
  onAddMultiple: (flavorId: string, quantity: number) => void;
  onOpenCart: () => void;
}

export function ProductDetailModal({
  isOpen,
  flavor,
  onClose,
  onAddMultiple,
  onOpenCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setAdded(false);
    }
  }, [isOpen, flavor.id]);

  const totalPrice = flavor.price * quantity;

  const handleAdd = () => {
    onAddMultiple(flavor.id, quantity);
    setAdded(true);
  };

  const handleGoToCart = () => {
    onClose();
    onOpenCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-2xl max-h-[88dvh] overflow-y-auto sm:grid-cols-[0.88fr_1.12fr] rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: flavor.modalBg,
              borderColor: flavor.borderColor,
              color: flavor.ink,
            }}
          >
            {/* Left studio image */}
            <div
              className="relative flex items-center justify-center p-6 sm:p-7"
              style={{ background: flavor.radialGradient }}
            >
              <img
                src={flavor.image}
                alt={`Kaleng minuman Bozzz rasa ${flavor.name}`}
                referrerPolicy="no-referrer"
                draggable={false}
                className="h-56 sm:h-[340px] w-auto max-w-full object-contain select-none"
                style={{
                  transform: `translateX(${flavor.canOffsetX * 0.65}%)`,
                  filter: flavor.isDarkTheme
                    ? 'drop-shadow(0 20px 26px rgba(0, 0, 0, 0.38))'
                    : 'drop-shadow(0 18px 22px rgba(48, 34, 16, 0.2))',
                }}
              />
            </div>

            {/* Right details & order controls */}
            <div className="flex flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className="text-xs font-medium tabular-nums"
                    style={{ color: flavor.mutedInk }}
                  >
                    {flavor.indexLabel} / 06 · {flavor.subtitle}
                  </p>
                  <h2
                    id="product-detail-title"
                    className="font-display mt-1 text-2xl sm:text-3xl font-bold tracking-tight"
                  >
                    {flavor.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup detail produk"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    borderColor: flavor.borderColor,
                    color: flavor.ink,
                    outlineColor: flavor.accent,
                  }}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: flavor.mutedInk }}
              >
                {flavor.description}
              </p>

              {/* Main composition list */}
              <div
                className="mt-4 border-t pt-4"
                style={{ borderColor: flavor.borderColor }}
              >
                <p className="text-xs font-semibold">Komposisi utama</p>
                <ul
                  className="mt-2 grid grid-cols-1 gap-1 text-xs sm:text-sm"
                  style={{ color: flavor.mutedInk }}
                >
                  {flavor.ingredientsList.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: flavor.accent }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs strip */}
              <div
                className="mt-4 flex items-center gap-3 border-t pt-3.5 text-xs font-medium tabular-nums"
                style={{
                  borderColor: flavor.borderColor,
                  color: flavor.ink,
                }}
              >
                <span>{flavor.volume}</span>
                <span aria-hidden="true" style={{ color: flavor.mutedInk }}>
                  ·
                </span>
                <span>{flavor.sugar}</span>
                <span aria-hidden="true" style={{ color: flavor.mutedInk }}>
                  ·
                </span>
                <span>{flavor.calories}</span>
              </div>

              <p
                className="mt-1.5 text-xs"
                style={{ color: flavor.mutedInk }}
              >
                {flavor.servingNote}
              </p>

              {/* Quantity & Total + Action */}
              <div
                className="mt-5 flex flex-col gap-3 border-t pt-4"
                style={{ borderColor: flavor.borderColor }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQuantity((q) => Math.max(1, q - 1));
                        setAdded(false);
                      }}
                      aria-label="Kurangi jumlah"
                      className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-75"
                      style={{ borderColor: flavor.borderColor }}
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      className="w-7 text-center text-sm font-semibold tabular-nums"
                      data-testid="detail-qty"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setQuantity((q) => q + 1);
                        setAdded(false);
                      }}
                      aria-label="Tambah jumlah"
                      className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-75"
                      style={{ borderColor: flavor.borderColor }}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span
                    className="font-display text-2xl font-semibold tabular-nums tracking-tight"
                    data-testid="detail-total"
                  >
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                {added ? (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleGoToCart}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: flavor.accent,
                        color: flavor.accentInk,
                      }}
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Lihat Keranjang</span>
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-medium cursor-pointer transition-opacity hover:opacity-80"
                      style={{ borderColor: flavor.borderColor }}
                    >
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Selesai</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold cursor-pointer shadow-md transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: flavor.accent,
                      color: flavor.accentInk,
                      outlineColor: flavor.accent,
                    }}
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Tambah ke Keranjang</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
