import test from 'node:test';
import assert from 'node:assert/strict';
import { FLAVORS } from '../data/flavors';
import {
  CATALOG_FILTERS,
  addMixPackToCart,
  filterFlavorsByCategory,
  getMixPackTotal,
} from './catalog';
import { getCartCount, getCartSubtotal } from './slider';

test('CATALOG_FILTERS defines semua, segar, manis, and best-seller tabs', () => {
  assert.deepEqual(
    CATALOG_FILTERS.map((f) => f.label),
    ['Semua', 'Segar', 'Manis', 'Best Seller']
  );
});

test('filterFlavorsByCategory returns accurate subsets for every category', () => {
  assert.equal(filterFlavorsByCategory(FLAVORS, 'semua').length, 6);

  const segar = filterFlavorsByCategory(FLAVORS, 'segar');
  assert.ok(segar.length >= 3);
  assert.ok(segar.every((f) => f.categories.includes('segar')));

  const manis = filterFlavorsByCategory(FLAVORS, 'manis');
  assert.ok(manis.length >= 3);
  assert.ok(manis.every((f) => f.categories.includes('manis')));

  const best = filterFlavorsByCategory(FLAVORS, 'best-seller');
  assert.ok(best.length >= 2);
  assert.ok(best.every((f) => f.categories.includes('best-seller')));
});

test('every flavor has a non-empty highlight badge and at least one category', () => {
  for (const flavor of FLAVORS) {
    assert.ok(flavor.badge.trim().length > 0, `${flavor.id} missing badge`);
    assert.ok(
      flavor.categories.length > 0,
      `${flavor.id} missing categories`
    );
  }
});

test('addMixPackToCart adds 1 can of each of the 6 flavors and matches total', () => {
  const packed = addMixPackToCart([], FLAVORS);
  assert.equal(packed.length, 6);
  assert.equal(getCartCount(packed), 6);
  assert.equal(getCartSubtotal(packed, FLAVORS), getMixPackTotal(FLAVORS));

  const packedTwice = addMixPackToCart(packed, FLAVORS);
  assert.equal(getCartCount(packedTwice), 12);
});
