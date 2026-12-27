import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearReadyOrders,
  createOrderRecord,
  formatOrderNumber,
  getActiveQueueCount,
  getFulfillmentLabel,
  getNextOrderSequence,
  getOrderStatusLabel,
  getOrderStatusStepIndex,
  getPaymentMethodLabel,
  getWaitingOrderCount,
  parseStoredOrders,
  removeOrder,
  updateOrderStatus,
  validateCheckoutForm,
} from './orders';

const sampleItems = [
  { flavorId: 'strawberry-burst', name: 'Strawberry Burst', quantity: 2, price: 24000 },
  { flavorId: 'matcha-zen', name: 'Matcha Zen', quantity: 1, price: 26000 },
];

test('formatOrderNumber formats padded #BOZZZ sequence codes', () => {
  assert.equal(formatOrderNumber(1), '#BOZZZ-01');
  assert.equal(formatOrderNumber(9), '#BOZZZ-09');
  assert.equal(formatOrderNumber(12), '#BOZZZ-12');
  assert.equal(formatOrderNumber(105), '#BOZZZ-105');
  assert.equal(formatOrderNumber(0), '#BOZZZ-01');
});

test('createOrderRecord generates sequential numbers, totals, and clears table on takeaway', () => {
  const first = createOrderRecord({
    existingOrders: [],
    customerName: '  Budi  ',
    fulfillment: 'dine-in',
    tableNumber: '05',
    paymentMethod: 'qris',
    items: sampleItems,
    nowIso: '2026-12-26T05:14:00.000Z',
  });
  assert.equal(first.orderNumber, '#BOZZZ-01');
  assert.equal(first.sequence, 1);
  assert.equal(first.customerName, 'Budi');
  assert.equal(first.tableNumber, '05');
  assert.equal(first.status, 'waiting');
  assert.equal(first.total, 74000);

  const second = createOrderRecord({
    existingOrders: [first],
    customerName: 'Siti',
    fulfillment: 'takeaway',
    tableNumber: '99',
    paymentMethod: 'cash',
    items: [sampleItems[1]],
    nowIso: '2026-12-26T05:15:00.000Z',
  });
  assert.equal(second.orderNumber, '#BOZZZ-02');
  assert.equal(second.sequence, 2);
  assert.equal(second.tableNumber, '');
  assert.equal(second.total, 26000);
  assert.equal(getNextOrderSequence([first, second]), 3);
});

test('updateOrderStatus transitions queue counts and labels accurately', () => {
  const o1 = createOrderRecord({
    existingOrders: [],
    customerName: 'Andi',
    fulfillment: 'dine-in',
    tableNumber: '12',
    paymentMethod: 'qris',
    items: [sampleItems[0]],
    nowIso: '2026-12-26T05:10:00.000Z',
  });
  let orders = [o1];
  assert.equal(getWaitingOrderCount(orders), 1);
  assert.equal(getActiveQueueCount(orders), 1);
  assert.equal(getOrderStatusLabel(orders[0].status), 'Menunggu Konfirmasi');
  assert.equal(getOrderStatusStepIndex(orders[0].status), 0);

  orders = updateOrderStatus(orders, o1.id, 'preparing', '2026-12-26T05:11:00.000Z');
  assert.equal(getWaitingOrderCount(orders), 0);
  assert.equal(getActiveQueueCount(orders), 1);
  assert.equal(getOrderStatusLabel(orders[0].status), 'Sedang Diracik');
  assert.equal(getOrderStatusStepIndex(orders[0].status), 1);

  orders = updateOrderStatus(orders, o1.id, 'ready', '2026-12-26T05:13:00.000Z');
  assert.equal(getWaitingOrderCount(orders), 0);
  assert.equal(getActiveQueueCount(orders), 0);
  assert.equal(getOrderStatusLabel(orders[0].status), 'Siap Diambil');
  assert.equal(getOrderStatusStepIndex(orders[0].status), 2);
  assert.equal(clearReadyOrders(orders).length, 0);
  assert.equal(removeOrder(orders, o1.id).length, 0);
});

test('validateCheckoutForm enforces name and table number only for dine-in', () => {
  assert.ok(validateCheckoutForm({ customerName: '   ', fulfillment: 'dine-in', tableNumber: '3' }));
  assert.ok(validateCheckoutForm({ customerName: 'Rina', fulfillment: 'dine-in', tableNumber: '  ' }));
  assert.equal(validateCheckoutForm({ customerName: 'Rina', fulfillment: 'dine-in', tableNumber: '08' }), null);
  assert.equal(validateCheckoutForm({ customerName: 'Rina', fulfillment: 'takeaway', tableNumber: '' }), null);
  assert.equal(getFulfillmentLabel('takeaway', '5'), 'Takeaway');
  assert.equal(getFulfillmentLabel('dine-in', '08'), 'Meja 08');
  assert.equal(getPaymentMethodLabel('qris'), 'QRIS');
  assert.equal(getPaymentMethodLabel('cash'), 'Tunai di Kasir');
});

test('parseStoredOrders validates persisted JSON and drops malformed entries', () => {
  const valid = createOrderRecord({
    existingOrders: [],
    customerName: 'Dina',
    fulfillment: 'takeaway',
    tableNumber: '',
    paymentMethod: 'qris',
    items: [sampleItems[0]],
    nowIso: '2026-12-26T05:20:00.000Z',
  });
  const parsed = parseStoredOrders(JSON.stringify([valid, { bad: true }, null]));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].orderNumber, '#BOZZZ-01');
  assert.deepEqual(parseStoredOrders('not-json'), []);
  assert.deepEqual(parseStoredOrders(null), []);
});
