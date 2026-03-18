const cart = require('./cart');
const payment = require('./payment');

console.log("Testing cart functionality...");

// Add items with price
cart.addItemToCart('Apple', 50);
cart.addItemToCart('Banana', 30);
cart.addItemToCart('Milk', 60);

// Show cart
cart.showCart();

// Remove item
cart.removeItemFromCart('Apple');
cart.showCart();

// ✅ Get total price
const totalAmount = cart.getTotal();
console.log(`Total Cart Value: ₹${totalAmount}`);

// Payment test
console.log("\nTesting payment functionality...");
payment.validatePayment('Credit Card', totalAmount);
payment.validatePayment('PayPal', totalAmount);
payment.validatePayment('Bitcoin', totalAmount);