export type OrderStatus = 'waiting' | 'preparing' | 'ready';

export type OrderFulfillment = 'dine-in' | 'takeaway';

export type PaymentMethod = 'qris' | 'cash';

export interface OrderItem {
  flavorId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  sequence: number;
  customerName: string;
  fulfillment: OrderFulfillment;
  tableNumber: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export const ORDERS_STORAGE_KEY = 'bozzz-beverage-orders-v1';
export const ACTIVE_ORDER_STORAGE_KEY = 'bozzz-beverage-active-order-v1';
export const ORDERS_BROADCAST_CHANNEL = 'bozzz-beverage-orders-channel';

export function formatOrderNumber(sequence: number): string {
  const safe = Math.max(1, Math.floor(sequence));
  return `#BOZZZ-${safe.toString().padStart(2, '0')}`;
}

export function getNextOrderSequence(orders: OrderRecord[]): number {
  if (orders.length === 0) return 1;
  const maxSeq = orders.reduce(
    (max, order) => (Number.isFinite(order.sequence) && order.sequence > max ? order.sequence : max),
    0
  );
  return maxSeq + 1;
}

export interface CreateOrderParams {
  existingOrders: OrderRecord[];
  customerName: string;
  fulfillment: OrderFulfillment;
  tableNumber: string;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  nowIso?: string;
}

export function createOrderRecord(params: CreateOrderParams): OrderRecord {
  const nowIso = params.nowIso ?? new Date().toISOString();
  const sequence = getNextOrderSequence(params.existingOrders);
  const orderNumber = formatOrderNumber(sequence);
  const cleanName = params.customerName.trim();
  const cleanTable =
    params.fulfillment === 'takeaway' ? '' : params.tableNumber.trim();
  const total = params.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    id: `order-${sequence}-${Date.now()}`,
    orderNumber,
    sequence,
    customerName: cleanName,
    fulfillment: params.fulfillment,
    tableNumber: cleanTable,
    paymentMethod: params.paymentMethod,
    items: params.items.map((item) => ({ ...item })),
    total,
    status: 'waiting',
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export function updateOrderStatus(
  orders: OrderRecord[],
  orderId: string,
  nextStatus: OrderStatus,
  nowIso: string = new Date().toISOString()
): OrderRecord[] {
  return orders.map((order) =>
    order.id === orderId
      ? { ...order, status: nextStatus, updatedAt: nowIso }
      : order
  );
}

export function removeOrder(
  orders: OrderRecord[],
  orderId: string
): OrderRecord[] {
  return orders.filter((order) => order.id !== orderId);
}

export function clearReadyOrders(orders: OrderRecord[]): OrderRecord[] {
  return orders.filter((order) => order.status !== 'ready');
}

export function getOrderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case 'waiting':
      return 'Menunggu Konfirmasi';
    case 'preparing':
      return 'Sedang Diracik';
    case 'ready':
      return 'Siap Diambil';
  }
}

export function getOrderStatusStepIndex(status: OrderStatus): 0 | 1 | 2 {
  switch (status) {
    case 'waiting':
      return 0;
    case 'preparing':
      return 1;
    case 'ready':
      return 2;
  }
}

export function getFulfillmentLabel(
  fulfillment: OrderFulfillment,
  tableNumber: string
): string {
  if (fulfillment === 'takeaway') return 'Takeaway';
  return tableNumber ? `Meja ${tableNumber}` : 'Dine-in';
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  return method === 'qris' ? 'QRIS' : 'Tunai di Kasir';
}

export function getWaitingOrderCount(orders: OrderRecord[]): number {
  return orders.filter((o) => o.status === 'waiting').length;
}

export function getActiveQueueCount(orders: OrderRecord[]): number {
  return orders.filter((o) => o.status !== 'ready').length;
}

export function formatOrderTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '--:--';
  const hh = date.getHours().toString().padStart(2, '0');
  const mm = date.getMinutes().toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

export function parseStoredOrders(raw: string | null): OrderRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validStatuses = new Set<OrderStatus>(['waiting', 'preparing', 'ready']);
    return parsed.filter(
      (o): o is OrderRecord =>
        Boolean(o) &&
        typeof o.id === 'string' &&
        typeof o.orderNumber === 'string' &&
        typeof o.sequence === 'number' &&
        typeof o.customerName === 'string' &&
        (o.fulfillment === 'dine-in' || o.fulfillment === 'takeaway') &&
        typeof o.tableNumber === 'string' &&
        (o.paymentMethod === 'qris' || o.paymentMethod === 'cash') &&
        Array.isArray(o.items) &&
        typeof o.total === 'number' &&
        validStatuses.has(o.status) &&
        typeof o.createdAt === 'string' &&
        typeof o.updatedAt === 'string'
    );
  } catch {
    return [];
  }
}

export function validateCheckoutForm(params: {
  customerName: string;
  fulfillment: OrderFulfillment;
  tableNumber: string;
}): string | null {
  if (!params.customerName.trim()) {
    return 'Masukkan nama pembeli terlebih dahulu.';
  }
  if (params.fulfillment === 'dine-in' && !params.tableNumber.trim()) {
    return 'Masukkan nomor meja atau pilih Takeaway.';
  }
  return null;
}
