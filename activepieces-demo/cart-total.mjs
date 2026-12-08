export function totalPrice(prices) {
  let total = 0;
  for (const price of prices) {
    if (typeof price === 'number' && !isNaN(price) && price >= 0) {
      total += price;
    }
  }
  return total;
}