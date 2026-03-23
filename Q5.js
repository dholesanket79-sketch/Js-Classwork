function calculateTotalPrice(...prices) {
    const total = prices.reduce((sum, price) => sum + price, 0);
    console.log(`Total Price: $${total}`);
}
calculateTotalPrice(10, 20, 30, 35, 90, 45, 22, 158, 26, 52, 5); 
