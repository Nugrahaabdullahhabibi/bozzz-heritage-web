/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import { FLAVORS } from './data/flavors';
import {
  addMultipleToCart,
  getCartCount,
  getNextIndex,
  getPrevIndex,
  removeFromCart,
  updateCartQuantity,
  type CartItem,
} from './utils/slider';
import {
  ACTIVE_ORDER_STORAGE_KEY,
  ORDERS_BROADCAST_CHANNEL,
  ORDERS_STORAGE_KEY,
  clearReadyOrders,
  createOrderRecord,
  getFulfillmentLabel,
  getWaitingOrderCount,
  parseStoredOrders,
  removeOrder,
  updateOrderStatus,
  type OrderFulfillment,
  type OrderRecord,
  type OrderStatus,
  type PaymentMethod,
} from './utils/orders';
import { addMixPackToCart } from './utils/catalog';
import { playOrderBell, playReadyChime } from './utils/sound';
import { Navbar, type AppPage } from './components/Navbar';
import { FlavorSlider } from './components/FlavorSlider';
import { BottomNav } from './components/BottomNav';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { OrderStatusModal } from './components/OrderStatusModal';
import { KitchenDashboard } from './components/KitchenDashboard';
import { VarianPage } from './components/VarianPage';
import { TentangPage } from './components/TentangPage';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { OfflineIndicator } from './components/OfflineIndicator';

const CART_STORAGE_KEY = 'bozzz-beverage-cart-v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(FLAVORS.map((f) => f.id));
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.flavorId === 'string' &&
        validIds.has(item.flavorId) &&
        typeof item.quantity === 'number' &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function loadInitialOrders(): OrderRecord[] {
  try {
    return parseStoredOrders(window.localStorage.getItem(ORDERS_STORAGE_KEY));
  } catch {
    return [];
  }
}

function loadInitialActiveOrderId(): string | null {
  try {
    const id = window.localStorage.getItem(ACTIVE_ORDER_STORAGE_KEY);
    return id && id.trim().length > 0 ? id : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [orders, setOrders] = useState<OrderRecord[]>(loadInitialOrders);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(
    loadInitialActiveOrderId
  );

  const [activePage, setActivePage] = useState<AppPage>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isOrderStatusOpen, setIsOrderStatusOpen] = useState(false);
  const [isKitchenOpen, setIsKitchenOpen] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [latestAlertOrder, setLatestAlertOrder] = useState<OrderRecord | null>(
    null
  );

  const channelRef = useRef<BroadcastChannel | null>(null);
  const knownOrderIdsRef = useRef<Set<string>>(
    new Set(orders.map((order) => order.id))
  );
  const activeOrderStatusRef = useRef<OrderStatus | null>(
    orders.find((o) => o.id === activeOrderId)?.status ?? null
  );
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const activeFlavor = FLAVORS[activeIndex];
  const cartCount = getCartCount(cartItems);
  const waitingOrderCount = getWaitingOrderCount(orders);

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeOrderId) ?? null,
    [orders, activeOrderId]
  );

  const anyOverlayOpen =
    isCartOpen || isDetailOpen || isOrderStatusOpen || isKitchenOpen;

  // Persist cart
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [cartItems]);

  // Keep browser toolbar theme-color synced with the active flavor
  useEffect(() => {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', activeFlavor.canvasBg);
    }
  }, [activeFlavor.canvasBg]);

  // Persist active buyer order ID
  useEffect(() => {
    try {
      if (activeOrderId) {
        window.localStorage.setItem(ACTIVE_ORDER_STORAGE_KEY, activeOrderId);
      } else {
        window.localStorage.removeItem(ACTIVE_ORDER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeOrderId]);

  // Auto-dismiss incoming order notification pop-up
  useEffect(() => {
    if (!latestAlertOrder) return;
    const timer = window.setTimeout(() => {
      setLatestAlertOrder((curr) =>
        curr?.id === latestAlertOrder.id ? null : curr
      );
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [latestAlertOrder]);

  // Real-time cross-tab synchronization via BroadcastChannel + localStorage storage event
  const handleIncomingOrders = useCallback(
    (incoming: OrderRecord[]) => {
      const newlyAdded = incoming.filter(
        (order) =>
          !knownOrderIdsRef.current.has(order.id) && order.status === 'waiting'
      );
      knownOrderIdsRef.current = new Set(incoming.map((o) => o.id));
      setOrders(incoming);

      if (newlyAdded.length > 0) {
        const newest = newlyAdded[newlyAdded.length - 1];
        setLatestAlertOrder(newest);
        if (soundEnabledRef.current) {
          playOrderBell();
        }
      }
    },
    []
  );

  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        channel = new BroadcastChannel(ORDERS_BROADCAST_CHANNEL);
        channelRef.current = channel;
        channel.onmessage = (event: MessageEvent) => {
          const data = event.data as { type?: string; orders?: unknown } | null;
          if (data?.type === 'orders-updated' && Array.isArray(data.orders)) {
            const validated = parseStoredOrders(JSON.stringify(data.orders));
            handleIncomingOrders(validated);
          }
        };
      } catch {
        channelRef.current = null;
      }
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === ORDERS_STORAGE_KEY) {
        const parsed = parseStoredOrders(event.newValue);
        handleIncomingOrders(parsed);
      } else if (event.key === ACTIVE_ORDER_STORAGE_KEY) {
        setActiveOrderId(event.newValue || null);
      }
    };

    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      if (channel) {
        channel.close();
      }
      channelRef.current = null;
    };
  }, [handleIncomingOrders]);

  // Play soft chime when buyer's active order transitions to 'ready'
  useEffect(() => {
    const prevStatus = activeOrderStatusRef.current;
    const nextStatus = activeOrder?.status ?? null;
    if (prevStatus && prevStatus !== 'ready' && nextStatus === 'ready') {
      if (soundEnabledRef.current) {
        playReadyChime();
      }
    }
    activeOrderStatusRef.current = nextStatus;
  }, [activeOrder]);

  const persistAndBroadcastOrders = useCallback((nextOrders: OrderRecord[]) => {
    knownOrderIdsRef.current = new Set(nextOrders.map((o) => o.id));
    setOrders(nextOrders);
    try {
      window.localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify(nextOrders)
      );
    } catch {
      // Ignore storage errors
    }
    try {
      channelRef.current?.postMessage({
        type: 'orders-updated',
        orders: nextOrders,
      });
    } catch {
      // Ignore closed channel errors
    }
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => getNextIndex(prev, FLAVORS.length));
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => getPrevIndex(prev, FLAVORS.length));
  }, []);

  const handleSelect = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndex) return;
      setDirection(nextIdx > activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    },
    [activeIndex]
  );

  const handleAddMultiple = useCallback((flavorId: string, quantity: number) => {
    setCartItems((prev) => addMultipleToCart(prev, flavorId, quantity));
  }, []);

  const handleOrderMixPack = useCallback(() => {
    setCartItems((prev) => addMixPackToCart(prev, FLAVORS));
    setIsDetailOpen(false);
    setIsOrderStatusOpen(false);
    setIsCartOpen(true);
  }, []);

  const handleInspectFlavorFromCatalog = useCallback((flavorIndex: number) => {
    if (flavorIndex >= 0 && flavorIndex < FLAVORS.length) {
      setActiveIndex(flavorIndex);
      setIsDetailOpen(true);
    }
  }, []);

  const handleUpdateQuantity = useCallback(
    (flavorId: string, delta: number) => {
      setCartItems((prev) => updateCartQuantity(prev, flavorId, delta));
    },
    []
  );

  const handleRemoveItem = useCallback((flavorId: string) => {
    setCartItems((prev) => removeFromCart(prev, flavorId));
  }, []);

  const handlePlaceOrder = useCallback(
    (payload: {
      customerName: string;
      fulfillment: OrderFulfillment;
      tableNumber: string;
      paymentMethod: PaymentMethod;
    }) => {
      const orderItems = cartItems
        .map((item) => {
          const flavor = FLAVORS.find((f) => f.id === item.flavorId);
          if (!flavor) return null;
          return {
            flavorId: flavor.id,
            name: flavor.name,
            quantity: item.quantity,
            price: flavor.price,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (orderItems.length === 0) return;

      const latestStored = loadInitialOrders();
      const newOrder = createOrderRecord({
        existingOrders: latestStored.length >= orders.length ? latestStored : orders,
        customerName: payload.customerName,
        fulfillment: payload.fulfillment,
        tableNumber: payload.tableNumber,
        paymentMethod: payload.paymentMethod,
        items: orderItems,
      });

      const nextOrders = [...(latestStored.length >= orders.length ? latestStored : orders), newOrder];
      persistAndBroadcastOrders(nextOrders);
      setCartItems([]);
      setActiveOrderId(newOrder.id);
      setLatestAlertOrder(newOrder);
      if (soundEnabledRef.current) {
        playOrderBell();
      }
      setIsDetailOpen(false);
      setIsCartOpen(false);
      setIsOrderStatusOpen(true);
    },
    [cartItems, orders, persistAndBroadcastOrders]
  );

  const handleUpdateOrderStatus = useCallback(
    (orderId: string, nextStatus: OrderStatus) => {
      const current = loadInitialOrders();
      const base = current.length >= orders.length ? current : orders;
      const updated = updateOrderStatus(base, orderId, nextStatus);
      persistAndBroadcastOrders(updated);
    },
    [orders, persistAndBroadcastOrders]
  );

  const handleDeleteOrder = useCallback(
    (orderId: string) => {
      const current = loadInitialOrders();
      const base = current.length > 0 ? current : orders;
      const updated = removeOrder(base, orderId);
      persistAndBroadcastOrders(updated);
      if (activeOrderId === orderId) {
        setActiveOrderId(null);
      }
    },
    [orders, activeOrderId, persistAndBroadcastOrders]
  );

  const handleClearReady = useCallback(() => {
    const current = loadInitialOrders();
    const base = current.length > 0 ? current : orders;
    const updated = clearReadyOrders(base);
    persistAndBroadcastOrders(updated);
  }, [orders, persistAndBroadcastOrders]);

  // Global keyboard shortcuts: ArrowLeft/ArrowRight slide when no modal is open, Escape closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsDetailOpen(false);
        setIsOrderStatusOpen(false);
        setIsKitchenOpen(false);
        return;
      }
      if (anyOverlayOpen || activePage !== 'home') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [anyOverlayOpen, activePage, handleNext, handlePrev]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative flex h-dvh w-screen flex-col overflow-hidden select-none transition-colors duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          backgroundColor: activeFlavor.canvasBg,
          color: activeFlavor.ink,
        }}
      >
        {/* Crossfading radial gradient layers (0.6s smooth opacity transition) */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        >
          {FLAVORS.map((flavor, idx) => (
            <div
              key={flavor.id}
              data-testid={`bg-layer-${flavor.id}`}
              data-active={idx === activeIndex ? 'true' : 'false'}
              className="absolute inset-0 transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity]"
              style={{
                background: flavor.radialGradient,
                opacity: idx === activeIndex ? 1 : 0,
              }}
            />
          ))}
        </div>

        <Navbar
          activeFlavor={activeFlavor}
          activePage={activePage}
          cartCount={cartCount}
          waitingOrderCount={waitingOrderCount}
          activeOrderNumber={activeOrder?.orderNumber ?? null}
          onSelectHome={() => {
            setIsDetailOpen(false);
            setActivePage('home');
          }}
          onOpenVariants={() => {
            setIsDetailOpen(false);
            setActivePage('varian');
          }}
          onOpenAbout={() => {
            setIsDetailOpen(false);
            setActivePage('tentang');
          }}
          onOpenCart={() => {
            setIsDetailOpen(false);
            setIsOrderStatusOpen(false);
            setIsCartOpen(true);
          }}
          onOpenKitchen={() => {
            setIsDetailOpen(false);
            setIsCartOpen(false);
            setIsOrderStatusOpen(false);
            setIsKitchenOpen(true);
          }}
          onOpenOrderStatus={() => {
            setIsDetailOpen(false);
            setIsCartOpen(false);
            setIsOrderStatusOpen(true);
          }}
        />

        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex flex-1 min-h-0 flex-col"
            >
              <FlavorSlider
                flavor={activeFlavor}
                activeIndex={activeIndex}
                total={FLAVORS.length}
                direction={direction}
                onPrev={handlePrev}
                onNext={handleNext}
              />

              <BottomNav
                flavors={FLAVORS}
                activeIndex={activeIndex}
                activeFlavor={activeFlavor}
                onSelect={handleSelect}
                onOpenDetail={() => setIsDetailOpen(true)}
              />
            </motion.div>
          )}

          {activePage === 'varian' && (
            <VarianPage
              key="page-varian"
              flavors={FLAVORS}
              activeFlavor={activeFlavor}
              onAddSingle={(flavorId) => handleAddMultiple(flavorId, 1)}
              onOrderMixPack={handleOrderMixPack}
              onInspectFlavor={handleInspectFlavorFromCatalog}
            />
          )}

          {activePage === 'tentang' && (
            <TentangPage
              key="page-tentang"
              activeFlavor={activeFlavor}
              onGoToVarian={() => setActivePage('varian')}
            />
          )}
        </AnimatePresence>

        {/* Floating incoming new-order alert toast when outside KDS and buyer receipt modal */}
        <AnimatePresence>
          {latestAlertOrder && !isKitchenOpen && !isOrderStatusOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              role="status"
              data-testid="new-order-toast"
              className="fixed top-[76px] right-4 sm:right-6 z-[70] flex max-w-sm items-center gap-3 rounded-2xl border border-amber-400/40 bg-[#181B20] px-4 py-3 text-white shadow-2xl"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                <Bell className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-semibold text-amber-300 tabular-nums">
                  Pesanan baru {latestAlertOrder.orderNumber}
                </p>
                <p className="truncate text-white/80">
                  {latestAlertOrder.customerName} ·{' '}
                  {getFulfillmentLabel(
                    latestAlertOrder.fulfillment,
                    latestAlertOrder.tableNumber
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLatestAlertOrder(null);
                  setIsOrderStatusOpen(false);
                  setIsKitchenOpen(true);
                }}
                className="shrink-0 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-[#1A1404] cursor-pointer hover:bg-amber-300 transition-colors"
              >
                Dapur
              </button>
              <button
                type="button"
                onClick={() => setLatestAlertOrder(null)}
                aria-label="Tutup notifikasi"
                className="text-white/50 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <ProductDetailModal
          isOpen={isDetailOpen}
          flavor={activeFlavor}
          onClose={() => setIsDetailOpen(false)}
          onAddMultiple={handleAddMultiple}
          onOpenCart={() => {
            setIsDetailOpen(false);
            setIsCartOpen(true);
          }}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          flavors={FLAVORS}
          activeFlavor={activeFlavor}
          activeOrder={activeOrder}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
          onOpenOrderStatus={() => {
            setIsCartOpen(false);
            setIsOrderStatusOpen(true);
          }}
        />

        <OrderStatusModal
          isOpen={isOrderStatusOpen}
          order={activeOrder}
          activeFlavor={activeFlavor}
          onClose={() => setIsOrderStatusOpen(false)}
          onOpenKitchen={() => {
            setIsOrderStatusOpen(false);
            setIsKitchenOpen(true);
          }}
        />

        <KitchenDashboard
          isOpen={isKitchenOpen}
          orders={orders}
          soundEnabled={soundEnabled}
          latestAlertOrder={latestAlertOrder}
          onDismissAlert={() => setLatestAlertOrder(null)}
          onToggleSound={() => setSoundEnabled((v) => !v)}
          onUpdateStatus={handleUpdateOrderStatus}
          onRemoveOrder={handleDeleteOrder}
          onClearReady={handleClearReady}
          onClose={() => setIsKitchenOpen(false)}
        />

        <PWAInstallPrompt
          activeFlavor={activeFlavor}
          hidden={anyOverlayOpen || Boolean(latestAlertOrder)}
        />

        <OfflineIndicator />
      </div>
    </MotionConfig>
  );
}
