import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Banknote,
  Minus,
  Plus,
  QrCode,
  ReceiptText,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { Flavor } from '../data/flavors';
import {
  formatRupiah,
  getCartCount,
  getCartSubtotal,
  type CartItem,
} from '../utils/slider';
import {
  validateCheckoutForm,
  type OrderFulfillment,
  type OrderRecord,
  type PaymentMethod,
} from '../utils/orders';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  flavors: Flavor[];
  activeFlavor: Flavor;
  activeOrder: OrderRecord | null;
  onClose: () => void;
  onUpdateQuantity: (flavorId: string, delta: number) => void;
  onRemoveItem: (flavorId: string) => void;
  onPlaceOrder: (payload: {
    customerName: string;
    fulfillment: OrderFulfillment;
    tableNumber: string;
    paymentMethod: PaymentMethod;
  }) => void;
  onOpenOrderStatus: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  flavors,
  activeFlavor,
  activeOrder,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onOpenOrderStatus,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [fulfillment, setFulfillment] = useState<OrderFulfillment>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStep('cart');
      setErrorMsg(null);
    }
  }, [isOpen]);

  const count = getCartCount(items);
  const subtotal = getCartSubtotal(items, flavors);

  const handleClose = () => {
    setStep('cart');
    setErrorMsg(null);
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateCheckoutForm({
      customerName,
      fulfillment,
      tableNumber,
    });
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    setErrorMsg(null);
    onPlaceOrder({
      customerName,
      fulfillment,
      tableNumber,
      paymentMethod,
    });
    setCustomerName('');
    setTableNumber('');
    setStep('cart');
  };

  const handleViewActiveOrder = () => {
    onClose();
    onOpenOrderStatus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/45"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l shadow-2xl transition-colors duration-[600ms]"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
            {/* Header */}
            <div
              className="flex h-16 shrink-0 items-center justify-between border-b px-6"
              style={{ borderColor: activeFlavor.borderColor }}
            >
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      setErrorMsg(null);
                    }}
                    aria-label="Kembali ke keranjang"
                    className="flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-75"
                    style={{
                      borderColor: activeFlavor.borderColor,
                      color: activeFlavor.ink,
                    }}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <div className="flex items-baseline gap-2">
                  <h2
                    id="cart-drawer-title"
                    className="font-display text-xl font-semibold"
                  >
                    {step === 'checkout' ? 'Data Pemesanan' : 'Keranjang'}
                  </h2>
                  {step === 'cart' && (
                    <span
                      className="text-xs font-medium tabular-nums"
                      style={{ color: activeFlavor.mutedInk }}
                    >
                      {count} item
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup keranjang"
                className="flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  borderColor: activeFlavor.borderColor,
                  color: activeFlavor.ink,
                  outlineColor: activeFlavor.accent,
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'checkout' ? (
                <form
                  id="bozzz-checkout-form"
                  onSubmit={handleSubmitOrder}
                  className="flex flex-col gap-5"
                >
                  {/* Nama Pembeli */}
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: activeFlavor.ink }}
                    >
                      Nama Pembeli
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Contoh: Budi"
                      autoComplete="name"
                      className="h-11 w-full rounded-xl border px-3.5 text-sm outline-none transition-colors"
                      style={{
                        backgroundColor: activeFlavor.surfaceBg,
                        borderColor: activeFlavor.borderColor,
                        color: activeFlavor.ink,
                      }}
                    />
                  </div>

                  {/* Pilihan Dine-in (Nomor Meja) vs Takeaway */}
                  <div>
                    <span
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: activeFlavor.ink }}
                    >
                      Jenis Pesanan
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setFulfillment('dine-in');
                          if (errorMsg) setErrorMsg(null);
                        }}
                        className="h-11 rounded-xl border px-3 text-sm font-semibold cursor-pointer transition-all"
                        style={{
                          backgroundColor:
                            fulfillment === 'dine-in'
                              ? activeFlavor.accent
                              : activeFlavor.surfaceBg,
                          borderColor:
                            fulfillment === 'dine-in'
                              ? activeFlavor.accent
                              : activeFlavor.borderColor,
                          color:
                            fulfillment === 'dine-in'
                              ? activeFlavor.accentInk
                              : activeFlavor.ink,
                        }}
                      >
                        Nomor Meja
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFulfillment('takeaway');
                          if (errorMsg) setErrorMsg(null);
                        }}
                        className="h-11 rounded-xl border px-3 text-sm font-semibold cursor-pointer transition-all"
                        style={{
                          backgroundColor:
                            fulfillment === 'takeaway'
                              ? activeFlavor.accent
                              : activeFlavor.surfaceBg,
                          borderColor:
                            fulfillment === 'takeaway'
                              ? activeFlavor.accent
                              : activeFlavor.borderColor,
                          color:
                            fulfillment === 'takeaway'
                              ? activeFlavor.accentInk
                              : activeFlavor.ink,
                        }}
                      >
                        Takeaway
                      </button>
                    </div>

                    {fulfillment === 'dine-in' && (
                      <div className="mt-3">
                        <label
                          htmlFor="checkout-table"
                          className="block text-xs font-medium mb-1.5"
                          style={{ color: activeFlavor.mutedInk }}
                        >
                          Masukkan Nomor Meja
                        </label>
                        <input
                          id="checkout-table"
                          type="text"
                          inputMode="numeric"
                          value={tableNumber}
                          onChange={(e) => {
                            setTableNumber(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder="Contoh: 05"
                          className="h-11 w-full rounded-xl border px-3.5 text-sm tabular-nums outline-none transition-colors"
                          style={{
                            backgroundColor: activeFlavor.surfaceBg,
                            borderColor: activeFlavor.borderColor,
                            color: activeFlavor.ink,
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Metode Pembayaran */}
                  <div>
                    <span
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: activeFlavor.ink }}
                    >
                      Metode Pembayaran
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('qris')}
                        className="flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left cursor-pointer transition-all"
                        style={{
                          backgroundColor:
                            paymentMethod === 'qris'
                              ? activeFlavor.accent
                              : activeFlavor.surfaceBg,
                          borderColor:
                            paymentMethod === 'qris'
                              ? activeFlavor.accent
                              : activeFlavor.borderColor,
                          color:
                            paymentMethod === 'qris'
                              ? activeFlavor.accentInk
                              : activeFlavor.ink,
                        }}
                      >
                        <QrCode className="h-5 w-5" aria-hidden="true" />
                        <span className="text-sm font-semibold">QRIS</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cash')}
                        className="flex flex-col items-start gap-1.5 rounded-xl border p-3.5 text-left cursor-pointer transition-all"
                        style={{
                          backgroundColor:
                            paymentMethod === 'cash'
                              ? activeFlavor.accent
                              : activeFlavor.surfaceBg,
                          borderColor:
                            paymentMethod === 'cash'
                              ? activeFlavor.accent
                              : activeFlavor.borderColor,
                          color:
                            paymentMethod === 'cash'
                              ? activeFlavor.accentInk
                              : activeFlavor.ink,
                        }}
                      >
                        <Banknote className="h-5 w-5" aria-hidden="true" />
                        <span className="text-sm font-semibold">
                          Tunai di Kasir
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Ringkasan Singkat Pesanan */}
                  <div
                    className="rounded-xl border p-4 text-xs"
                    style={{
                      backgroundColor: activeFlavor.surfaceBg,
                      borderColor: activeFlavor.borderColor,
                    }}
                  >
                    <p className="font-semibold mb-2">Ringkasan ({count} item)</p>
                    <ul
                      className="space-y-1.5"
                      style={{ color: activeFlavor.mutedInk }}
                    >
                      {items.map((item) => {
                        const fl = flavors.find((f) => f.id === item.flavorId);
                        if (!fl) return null;
                        return (
                          <li
                            key={item.flavorId}
                            className="flex items-center justify-between gap-3"
                          >
                            <span className="truncate">
                              {item.quantity}× {fl.name}
                            </span>
                            <span className="tabular-nums shrink-0 font-medium">
                              {formatRupiah(fl.price * item.quantity)}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border px-3 py-2 text-xs font-medium"
                      style={{
                        borderColor: activeFlavor.accent,
                        color: activeFlavor.ink,
                        backgroundColor: activeFlavor.surfaceBg,
                      }}
                    >
                      {errorMsg}
                    </p>
                  )}
                </form>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-10">
                  <ShoppingBag
                    className="mb-3 h-9 w-9 opacity-40"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold">
                    Keranjang masih kosong
                  </h3>
                  <p
                    className="mt-1.5 max-w-xs text-sm"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    Pilih salah satu dari 6 varian rasa lalu tekan tombol Tambah
                    ke Keranjang.
                  </p>
                  {activeOrder && (
                    <button
                      type="button"
                      onClick={handleViewActiveOrder}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold cursor-pointer transition-opacity hover:opacity-80"
                      style={{
                        borderColor: activeFlavor.borderColor,
                        color: activeFlavor.ink,
                        backgroundColor: activeFlavor.surfaceBg,
                      }}
                    >
                      <ReceiptText className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Status {activeOrder.orderNumber}</span>
                    </button>
                  )}
                </div>
              ) : (
                <ul
                  className="divide-y"
                  style={{ borderColor: activeFlavor.borderColor }}
                >
                  {items.map((item) => {
                    const flavor = flavors.find((f) => f.id === item.flavorId);
                    if (!flavor) return null;
                    return (
                      <li
                        key={item.flavorId}
                        className="flex items-center gap-4 py-4 border-b last:border-b-0"
                        style={{ borderColor: activeFlavor.borderColor }}
                      >
                        <div
                          className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg p-1.5"
                          style={{ background: flavor.radialGradient }}
                        >
                          <img
                            src={flavor.image}
                            alt={flavor.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-auto max-w-full object-contain select-none"
                            style={{
                              filter: flavor.isDarkTheme
                                ? 'drop-shadow(0 6px 8px rgba(0, 0, 0, 0.32))'
                                : 'drop-shadow(0 5px 7px rgba(48, 34, 16, 0.18))',
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-base font-semibold truncate">
                            {flavor.name}
                          </p>
                          <p
                            className="text-xs mt-0.5 tabular-nums"
                            style={{ color: activeFlavor.mutedInk }}
                          >
                            {flavor.volume} · {formatRupiah(flavor.price)}
                          </p>

                          <div className="mt-2.5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(flavor.id, -1)}
                              aria-label={`Kurangi jumlah ${flavor.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-70"
                              style={{ borderColor: activeFlavor.borderColor }}
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-sm font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(flavor.id, 1)}
                              aria-label={`Tambah jumlah ${flavor.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-70"
                              style={{ borderColor: activeFlavor.borderColor }}
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <span className="text-sm font-semibold tabular-nums">
                            {formatRupiah(flavor.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(flavor.id)}
                            aria-label={`Hapus ${flavor.name} dari keranjang`}
                            className="flex h-8 w-8 items-center justify-center rounded-full opacity-60 hover:opacity-100 cursor-pointer transition-opacity"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div
                className="shrink-0 border-t px-6 py-5"
                style={{ borderColor: activeFlavor.borderColor }}
              >
                <div className="mb-4 flex items-baseline justify-between">
                  <span
                    className="text-sm"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    Total Pembayaran
                  </span>
                  <span
                    className="font-display text-xl font-semibold tabular-nums"
                    data-testid="cart-subtotal"
                  >
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="h-12 w-full rounded-full text-sm font-semibold cursor-pointer transition-colors duration-[600ms] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: activeFlavor.accent,
                      color: activeFlavor.accentInk,
                      outlineColor: activeFlavor.accent,
                    }}
                  >
                    Lanjutkan Pemesanan
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="bozzz-checkout-form"
                    className="h-12 w-full rounded-full text-sm font-semibold cursor-pointer transition-colors duration-[600ms] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{
                      backgroundColor: activeFlavor.accent,
                      color: activeFlavor.accentInk,
                      outlineColor: activeFlavor.accent,
                    }}
                  >
                    Bayar &amp; Pesan Sekarang
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
