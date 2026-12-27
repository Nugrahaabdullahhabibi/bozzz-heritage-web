import type { Flavor } from '../data/flavors';

export interface CartItem {
  flavorId: string;
  quantity: number;
}

export const SWIPE_THRESHOLD_PX = 50;

export function wrapIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextIndex(current: number, total: number): number {
  return wrapIndex(current + 1, total);
}

export function getPrevIndex(current: number, total: number): number {
  return wrapIndex(current - 1, total);
}

/**
 * Resolves swipe direction from horizontal drag delta (endX - startX).
 * Dragging left (negative delta) advances to the next slide (+1).
 * Dragging right (positive delta) goes to the previous slide (-1).
 */
export function resolveSwipeDirection(
  deltaX: number,
  threshold: number = SWIPE_THRESHOLD_PX
): -1 | 0 | 1 {
  if (deltaX <= -threshold) return 1;
  if (deltaX >= threshold) return -1;
  return 0;
}

export function formatRupiah(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${formatted}`;
}

export function addToCart(items: CartItem[], flavorId: string): CartItem[] {
  return addMultipleToCart(items, flavorId, 1);
}

export function addMultipleToCart(
  items: CartItem[],
  flavorId: string,
  quantity: number
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existing = items.find((item) => item.flavorId === flavorId);
  if (existing) {
    return items.map((item) =>
      item.flavorId === flavorId
        ? { ...item, quantity: item.quantity + safeQty }
        : item
    );
  }
  return [...items, { flavorId, quantity: safeQty }];
}

export function updateCartQuantity(
  items: CartItem[],
  flavorId: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.flavorId === flavorId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(items: CartItem[], flavorId: string): CartItem[] {
  return items.filter((item) => item.flavorId !== flavorId);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(items: CartItem[], flavors: Flavor[]): number {
  const priceMap = new Map(flavors.map((f) => [f.id, f.price]));
  return items.reduce(
    (sum, item) => sum + (priceMap.get(item.flavorId) ?? 0) * item.quantity,
    0
  );
}

/**
 * Computes pixel shift for a floating parallax layer given a normalized
 * cursor coordinate (-1 to 1) and the layer's displacement factor in pixels.
 */
export function computeParallaxOffset(
  normalizedCursor: number,
  factor: number
): number {
  const clamped = Math.max(-1, Math.min(1, normalizedCursor));
  return clamped * factor;
}
