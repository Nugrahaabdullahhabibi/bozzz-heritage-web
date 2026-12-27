import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addMultipleToCart,
  addToCart,
  computeParallaxOffset,
  formatRupiah,
  getCartCount,
  getCartSubtotal,
  getNextIndex,
  getPrevIndex,
  removeFromCart,
  resolveSwipeDirection,
  updateCartQuantity,
  wrapIndex,
} from './slider';
import { FLAVORS } from '../data/flavors';
import { FLAVOR_INGREDIENTS } from '../data/ingredients';

test('wrapIndex wraps negative and overflowing indices', () => {
  assert.equal(wrapIndex(0, 6), 0);
  assert.equal(wrapIndex(6, 6), 0);
  assert.equal(wrapIndex(-1, 6), 5);
  assert.equal(wrapIndex(7, 6), 1);
  assert.equal(wrapIndex(3, 0), 0);
});

test('getNextIndex and getPrevIndex cycle cleanly across 6 flavors', () => {
  assert.equal(getNextIndex(0, 6), 1);
  assert.equal(getNextIndex(5, 6), 0);
  assert.equal(getPrevIndex(0, 6), 5);
  assert.equal(getPrevIndex(3, 6), 2);
});

test('resolveSwipeDirection handles left, right, and sub-threshold drags', () => {
  assert.equal(resolveSwipeDirection(-80), 1);
  assert.equal(resolveSwipeDirection(80), -1);
  assert.equal(resolveSwipeDirection(-20), 0);
  assert.equal(resolveSwipeDirection(49), 0);
  assert.equal(resolveSwipeDirection(-50), 1);
  assert.equal(resolveSwipeDirection(50), -1);
});

test('formatRupiah formats Indonesian currency without decimals', () => {
  assert.equal(formatRupiah(24000), 'Rp24.000');
  assert.equal(formatRupiah(126000), 'Rp126.000');
  assert.equal(formatRupiah(0), 'Rp0');
});

test('cart helpers add, increment, decrement, remove, and compute totals', () => {
  let cart = addToCart([], 'strawberry-burst');
  cart = addToCart(cart, 'strawberry-burst');
  cart = addToCart(cart, 'matcha-zen');

  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartSubtotal(cart, FLAVORS), 24000 * 2 + 26000);

  cart = updateCartQuantity(cart, 'strawberry-burst', -1);
  assert.equal(getCartCount(cart), 2);
  assert.equal(getCartSubtotal(cart, FLAVORS), 24000 + 26000);

  cart = updateCartQuantity(cart, 'matcha-zen', -1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].flavorId, 'strawberry-burst');

  cart = removeFromCart(cart, 'strawberry-burst');
  assert.equal(cart.length, 0);
  assert.equal(getCartSubtotal(cart, FLAVORS), 0);
});

test('all 6 flavors define radial gradients, backdrop titles, and theme colors', () => {
  assert.equal(FLAVORS.length, 6);
  for (const flavor of FLAVORS) {
    assert.ok(flavor.radialGradient.startsWith('radial-gradient('));
    assert.ok(flavor.backdropTitle.trim().length > 0);
    assert.ok(flavor.accent.length > 0);
    assert.ok(flavor.accentInk.length > 0);
    assert.ok(flavor.modalBg.length > 0);
  }
});

test('computeParallaxOffset clamps cursor range and scales symmetrically', () => {
  assert.equal(computeParallaxOffset(0, 20), 0);
  assert.equal(computeParallaxOffset(0.5, 20), 10);
  assert.equal(computeParallaxOffset(-0.5, 20), -10);
  assert.equal(computeParallaxOffset(2, 20), 20);
  assert.equal(computeParallaxOffset(-3, 20), -20);
  assert.equal(computeParallaxOffset(1, -15), -15);
});

test('every flavor has at least 5 in-bounds floating ingredients', () => {
  for (const flavor of FLAVORS) {
    const items = FLAVOR_INGREDIENTS[flavor.id];
    assert.ok(Array.isArray(items) && items.length >= 5, flavor.id);
    for (const item of items) {
      assert.ok(item.xPct >= 0 && item.xPct <= 100);
      assert.ok(item.yPct >= 0 && item.yPct <= 100);
      assert.ok(item.size > 0 && item.duration > 0);
    }
  }
});

test('addMultipleToCart adds chosen quantity and guards against non-positive values', () => {
  let cart = addMultipleToCart([], 'citrus-zing', 3);
  assert.equal(getCartCount(cart), 3);
  cart = addMultipleToCart(cart, 'citrus-zing', 2);
  assert.equal(getCartCount(cart), 5);
  cart = addMultipleToCart(cart, 'lychee-rose', 0);
  assert.equal(getCartCount(cart), 6);
});

test('every flavor provides main composition and itemized ingredients', () => {
  for (const flavor of FLAVORS) {
    assert.ok(flavor.composition.trim().length > 0, flavor.id);
    assert.ok(Array.isArray(flavor.ingredientsList) && flavor.ingredientsList.length >= 3, flavor.id);
    assert.ok(flavor.servingNote.trim().length > 0, flavor.id);
  }
});
