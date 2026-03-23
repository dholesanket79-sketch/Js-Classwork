function checkStock(count) {
    if (count === 0) {
        throw "Out of stock!";
    }
    console.log("Item available");
}

try {
    checkStock(0);
} catch (msg) {
    console.log("Caught Exception: " + msg);
}