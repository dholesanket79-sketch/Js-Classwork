function functionA() {
    throw new Error("Error from A"); 
}

function functionB() {
    functionA(); 
}

try {
    functionB();
} catch (e) {
    console.log("Caught propagated error: " + e.message);
}