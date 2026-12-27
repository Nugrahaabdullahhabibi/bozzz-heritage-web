import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  formatOrderTime,
  getFulfillmentLabel,
  getPaymentMethodLabel,
  type OrderRecord,
  type OrderStatus,
} from '../utils/orders';

interface KitchenDashboardProps {
  isOpen: boolean;
  orders: OrderRecord[];
  soundEnabled: boolean;
  latestAlertOrder: OrderRecord | null;
  onDismissAlert: () => void;
  onToggleSound: () => void;
  onUpdateStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onRemoveOrder: (orderId: string) => void;
  onClearReady: () => void;
  onClose: () => void;
}

const COLUMNS: Array<{
  status: OrderStatus;
  title: string;
  accentHex: string;
  badgeBg: string;
  badgeText: string;
  emptyText: string;
}> = [
  {
    status: 'waiting',
    title: 'Menunggu Konfirmasi',
    accentHex: '#F59E0B',
    badgeBg: 'rgba(245, 158, 11, 0.16)',
    badgeText: '#FCD34D',
    emptyText: 'Belum ada pesanan baru.',
  },
  {
    status: 'preparing',
    title: 'Sedang Diracik',
    accentHex: '#38BDF8',
    badgeBg: 'rgba(56, 189, 248, 0.16)',
    badgeText: '#7DD3FC',
    emptyText: 'Tidak ada minuman yang sedang diracik.',
  },
  {
    status: 'ready',
    title: 'Siap Diambil',
    accentHex: '#34D399',
    badgeBg: 'rgba(52, 211, 153, 0.16)',
    badgeText: '#6EE7B7',
    emptyText: 'Belum ada pesanan siap diambil.',
  },
];

export function KitchenDashboard({
  isOpen,
  orders,
  soundEnabled,
  latestAlertOrder,
  onDismissAlert,
  onToggleSound,
  onUpdateStatus,
  onRemoveOrder,
  onClearReady,
  onClose,
}: KitchenDashboardProps) {
  const readyCount = orders.filter((o) => o.status === 'ready').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#121417] text-[#F5F7FA]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kds-title"
          data-testid="kitchen-dashboard"
        >
          {/* KDS Header */}
          <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 sm:px-8 py-3.5 bg-[#181B20]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <ChefHat className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="kds-title"
                  className="font-display text-lg sm:text-xl font-bold leading-tight"
                >
                  Layar Dapur · Barista
                </h2>
                <p className="text-xs text-white/60">
                  Antrean pesanan Bozzz terhubung real-time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-white cursor-pointer hover:bg-white/10 transition-colors"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="hidden sm:inline">Lonceng Aktif</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-white/50" aria-hidden="true" />
                    <span className="hidden sm:inline">Bisukan</span>
                  </>
                )}
              </button>

              {readyCount > 0 && (
                <button
                  type="button"
                  onClick={onClearReady}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-white/80 cursor-pointer hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Bersihkan Siap</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup layar dapur"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white text-[#121417] px-4 text-xs font-semibold cursor-pointer hover:bg-white/90 transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>
          </header>

          {/* New order pop-up banner inside KDS */}
          <AnimatePresence>
            {latestAlertOrder && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="mx-5 sm:mx-8 mt-4 flex items-center justify-between gap-4 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-3 text-sm"
                role="status"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400" />
                  <p className="truncate">
                    <strong className="font-semibold text-amber-300 tabular-nums">
                      Pesanan baru {latestAlertOrder.orderNumber}
                    </strong>{' '}
                    · {latestAlertOrder.customerName} (
                    {getFulfillmentLabel(
                      latestAlertOrder.fulfillment,
                      latestAlertOrder.tableNumber
                    )}
                    )
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onDismissAlert}
                  aria-label="Tutup notifikasi pesanan"
                  className="text-white/60 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Queue Board */}
          <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 py-5">
            <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 gap-5 lg:grid-cols-3">
              {COLUMNS.map((col) => {
                const colOrders = orders
                  .filter((o) => o.status === col.status)
                  .sort((a, b) => a.sequence - b.sequence);
                return (
                  <section
                    key={col.status}
                    aria-label={col.title}
                    className="flex flex-col rounded-2xl border border-white/10 bg-[#181B20] overflow-hidden"
                    data-testid={`kds-col-${col.status}`}
                  >
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: col.accentHex }}
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-sm sm:text-base font-semibold">
                          {col.title}
                        </h3>
                      </div>
                      <span
                        className="rounded-md px-2 py-0.5 text-xs font-bold tabular-nums"
                        style={{
                          backgroundColor: col.badgeBg,
                          color: col.badgeText,
                        }}
                      >
                        {colOrders.length}
                      </span>
                    </div>

                    <div className="flex-1 space-y-3 p-4 overflow-y-auto">
                      {colOrders.length === 0 ? (
                        <div className="flex min-h-[140px] items-center justify-center rounded-xl border border-dashed border-white/10 p-5 text-center text-xs text-white/45">
                          {col.emptyText}
                        </div>
                      ) : (
                        colOrders.map((order) => (
                          <motion.article
                            key={order.id}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            data-testid={`kds-card-${order.orderNumber}`}
                            className="rounded-xl border border-white/10 bg-[#20242B] p-4 shadow-md"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-display text-xl font-extrabold tracking-tight tabular-nums text-white">
                                  {order.orderNumber}
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-white/90">
                                  {order.customerName}
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium tabular-nums text-white/80">
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {formatOrderTime(order.createdAt)}
                              </span>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className="rounded-md px-2 py-0.5 font-semibold"
                                style={{
                                  backgroundColor:
                                    order.fulfillment === 'takeaway'
                                      ? 'rgba(167, 139, 250, 0.18)'
                                      : 'rgba(255, 255, 255, 0.1)',
                                  color:
                                    order.fulfillment === 'takeaway'
                                      ? '#DDD6FE'
                                      : '#FFFFFF',
                                }}
                              >
                                {getFulfillmentLabel(
                                  order.fulfillment,
                                  order.tableNumber
                                )}
                              </span>
                              <span className="rounded-md bg-white/5 px-2 py-0.5 text-white/65">
                                {getPaymentMethodLabel(order.paymentMethod)}
                              </span>
                            </div>

                            <ul className="mt-3.5 space-y-1.5 border-t border-white/10 pt-3 text-sm">
                              {order.items.map((item) => (
                                <li
                                  key={item.flavorId}
                                  className="flex items-baseline gap-2"
                                >
                                  <span className="font-display font-bold tabular-nums text-amber-300">
                                    {item.quantity}×
                                  </span>
                                  <span className="text-white/90">
                                    {item.name}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4">
                              {order.status === 'waiting' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateStatus(order.id, 'preparing')
                                  }
                                  className="h-10 w-full rounded-lg bg-amber-400 text-[#121417] text-sm font-bold cursor-pointer hover:bg-amber-300 transition-colors"
                                >
                                  Mulai Buat
                                </button>
                              )}

                              {order.status === 'preparing' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateStatus(order.id, 'ready')
                                  }
                                  className="h-10 w-full rounded-lg bg-emerald-400 text-[#0B1E16] text-sm font-bold cursor-pointer hover:bg-emerald-300 transition-colors"
                                >
                                  Pesanan Siap
                                </button>
                              )}

                              {order.status === 'ready' && (
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                                    <CheckCircle2
                                      className="h-4 w-4"
                                      aria-hidden="true"
                                    />
                                    Siap diambil pembeli
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onRemoveOrder(order.id)}
                                    aria-label={`Hapus pesanan ${order.orderNumber}`}
                                    className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-white/65 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              )}
                            </div>
                          </motion.article>
                        ))
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
