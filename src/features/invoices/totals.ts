export type Item = { name: string; price: number; qty: number };

/** All money is in whole rupees. */
export function invoiceTotals(items: Item[], discount = 0, advance = 0) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  if (discount < 0 || advance < 0 || discount > subtotal) throw new Error('Check discount and advance');
  const total = subtotal - discount;
  if (advance > total) throw new Error('Advance is more than total');
  return { subtotal, total, balance: total - advance };
}
