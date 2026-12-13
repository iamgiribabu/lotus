import { invoiceTotals } from './totals';

const items = [{ name: 'Blouse', price: 500, qty: 2 }];

test('subtracts discount and advance', () => {
  expect(invoiceTotals(items, 100, 300)).toEqual({ subtotal: 1000, total: 900, balance: 600 });
});

test('rejects advance above total', () => {
  expect(() => invoiceTotals(items, 0, 1001)).toThrow();
});
