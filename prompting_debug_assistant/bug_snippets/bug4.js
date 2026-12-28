function buildInvoiceSummary(items) {
  let total = "0";
  for (const item of items) {
    total += item.price * item.qty;
  }
  return {
    itemCount: items.length,
    totalAmount: total
  };
}

const cart = [
  { name: "Book", price: 15, qty: 2 },
  { name: "Pen", price: 3, qty: 4 }
];
console.log(buildInvoiceSummary(cart));