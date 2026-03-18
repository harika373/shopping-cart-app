let cart = [];

// Add item (with price)
function addItemToCart(item, price) {
    cart.push({ item, price });
    console.log(`${item} added to the cart.`);
}

// Remove item
function removeItemFromCart(item) {
    const index = cart.findIndex(product => product.item === item);

    if (index !== -1) {
        cart.splice(index, 1);
        console.log(`${item} removed from the cart.`);
    } else {
        console.log(`${item} is not in the cart.`);
    }
}

// Show cart
function showCart() {
    console.log("Items in your cart:");
    cart.forEach(product => {
        console.log(`- ${product.item}: ₹${product.price}`);
    });
}

// ✅ NEW FEATURE: Calculate total price
function getTotal() {
    let total = 0;
    cart.forEach(product => {
        total += product.price;
    });
    return total;
}

module.exports = { addItemToCart, removeItemFromCart, showCart, getTotal };