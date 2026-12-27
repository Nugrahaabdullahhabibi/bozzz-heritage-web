import type { Flavor, FlavorCategory } from '../data/flavors';
import { addMultipleToCart, type CartItem } from './slider';

export interface CatalogFilterOption {
  id: FlavorCategory;
  label: string;
}

export const CATALOG_FILTERS: CatalogFilterOption[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'segar', label: 'Segar' },
  { id: 'manis', label: 'Manis' },
  { id: 'best-seller', label: 'Best Seller' },
];

export function filterFlavorsByCategory(
  flavors: Flavor[],
  category: FlavorCategory
): Flavor[] {
  if (category === 'semua') return flavors;
  return flavors.filter((flavor) => flavor.categories.includes(category));
}

export function addMixPackToCart(
  items: CartItem[],
  flavors: Flavor[]
): CartItem[] {
  return flavors.reduce(
    (nextItems, flavor) => addMultipleToCart(nextItems, flavor.id, 1),
    items
  );
}

export function getMixPackTotal(flavors: Flavor[]): number {
  return flavors.reduce((sum, flavor) => sum + flavor.price, 0);
}
