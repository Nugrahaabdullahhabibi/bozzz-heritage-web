import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChefHat, Clock, Sparkles, X } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { formatRupiah } from '../utils/slider';
import {
  formatOrderTime,
  getFulfillmentLabel,
  getOrderStatusLabel,
  getOrderStatusStepIndex,
  getPaymentMethodLabel,
  type OrderRecord,
} from '../utils/orders';

interface OrderStatusModalProps {
  isOpen: boolean;
  order: OrderRecord | null;
  activeFlavor: Flavor;
  onClose: () => void;
  onOpenKitchen: () => void;
}

const STEPS = [
  {
    key: 'waiting' as const,
    label: 'Menunggu Konfirmasi',
    desc: 'Pesanan masuk ke antrean barista.',
    icon: Clock,
  },
  {
    key: 'preparing' as const,
    label: 'Sedang Diracik',
    desc: 'Minumanmu sedang disiapkan segar.',
    icon: ChefHat,
  },
  {
    key: 'ready' as const,
    label: 'Siap Diambil',
    desc: 'Silakan ambil di area pengambilan.',
    icon: Sparkles,
  },
];

export function OrderStatusModal({
  isOpen,
  order,
  activeFlavor,
  onClose,
  onOpenKitchen,
}: OrderStatusModalProps) {
  const stepIndex = order ? getOrderStatusStepIndex(order.status) : 0;

  return (
    <AnimatePresence>
      {isOpen && order && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-status-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border p-6 sm:p-7 shadow-2xl transition-colors duration-[600ms]"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="text-xs font-medium"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  Status Pesanan Real-Time
                </p>
                <h2
                  id="order-status-title"
                  data-testid="buyer-order-number"
                  className="font-display mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums"
                >
                  {order.orderNumber}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup status pesanan"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border cursor-pointer transition-opacity hover:opacity-70"
                style={{
                  borderColor: activeFlavor.borderColor,
                  color: activeFlavor.ink,
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Meta info */}
            <div
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm"
              style={{ color: activeFlavor.mutedInk }}
            >
              <span className="font-semibold" style={{ color: activeFlavor.ink }}>
                {order.customerName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{getFulfillmentLabel(order.fulfillment, order.tableNumber)}</span>
              <span aria-hidden="true">·</span>
              <span>{getPaymentMethodLabel(order.paymentMethod)}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatOrderTime(order.createdAt)}</span>
            </div>

            {/* Live Progress Status Banner */}
            <div
              className="mt-5 rounded-xl border p-4"
              style={{
                backgroundColor: activeFlavor.surfaceBg,
                borderColor:
                  order.status === 'ready'
                    ? activeFlavor.accent
                    : activeFlavor.borderColor,
              }}
            >
              <p
                className="text-xs font-medium"
                style={{ color: activeFlavor.mutedInk }}
              >
                Status saat ini
              </p>
              <p
                data-testid="buyer-order-status"
                className="font-display mt-0.5 text-xl font-bold"
              >
                {getOrderStatusLabel(order.status)}
              </p>
            </div>

            {/* 3-Step Vertical Tracker */}
            <ol className="mt-5 space-y-4">
              {STEPS.map((st, idx) => {
                const Icon = st.icon;
                const isDone = idx < stepIndex;
                const isCurrent = idx === stepIndex;
                const isActive = idx <= stepIndex;
                return (
                  <li key={st.key} className="flex items-start gap-3.5">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
                      style={{
                        backgroundColor: isActive
                          ? activeFlavor.accent
                          : 'transparent',
                        borderColor: isActive
                          ? activeFlavor.accent
                          : activeFlavor.borderColor,
                        color: isActive
                          ? activeFlavor.accentInk
                          : activeFlavor.mutedInk,
                      }}
                    >
                      {isDone ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="pt-0.5">
                      <p
                        className={`text-sm ${
                          isCurrent ? 'font-bold' : 'font-semibold'
                        }`}
                        style={{
                          color: isActive
                            ? activeFlavor.ink
                            : activeFlavor.mutedInk,
                        }}
                      >
                        {st.label}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: activeFlavor.mutedInk }}
                      >
                        {st.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Ordered Items */}
            <div
              className="mt-5 border-t pt-4"
              style={{ borderColor: activeFlavor.borderColor }}
            >
              <p className="text-xs font-semibold mb-2.5">Rincian Pesanan</p>
              <ul className="space-y-1.5 text-sm">
                {order.items.map((item) => (
                  <li
                    key={item.flavorId}
                    className="flex items-center justify-between gap-3"
                  >
                    <span>
                      <strong className="tabular-nums font-semibold">
                        {item.quantity}×
                      </strong>{' '}
                      {item.name}
                    </span>
                    <span
                      className="tabular-nums"
                      style={{ color: activeFlavor.mutedInk }}
                    >
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-3 flex items-baseline justify-between border-t pt-3"
                style={{ borderColor: activeFlavor.borderColor }}
              >
                <span
                  className="text-xs"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  Total ({getPaymentMethodLabel(order.paymentMethod)})
                </span>
                <span className="font-display text-lg font-bold tabular-nums">
                  {formatRupiah(order.total)}
                </span>
              </div>
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-11 rounded-full px-5 text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: activeFlavor.accent,
                  color: activeFlavor.accentInk,
                }}
              >
                Pesan Lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenKitchen();
                }}
                className="h-11 rounded-full border px-4 text-xs sm:text-sm font-semibold cursor-pointer transition-opacity hover:opacity-80 inline-flex items-center gap-1.5"
                style={{
                  borderColor: activeFlavor.borderColor,
                  color: activeFlavor.ink,
                }}
              >
                <ChefHat className="h-4 w-4" aria-hidden="true" />
                <span>Layar Dapur</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
