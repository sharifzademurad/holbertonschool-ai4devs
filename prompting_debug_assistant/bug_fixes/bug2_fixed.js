function calculateTotal(prices, taxRate) {
  let subtotal = 0;
  for (let i = 0; i < prices.length; i++) {
    subtotal += prices[i];
  }
  const total = subtotal + subtotal * taxRate
  if (total > 100) {
    return total * 0.9;
  }
  return total;
}

console.log(calculateTotal([40, 50, 30], 0.1));
