const fetchData = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Welcome to code world"), 100);
    });
};

async function showData() {
    console.log("Fetching...");
    const result = await fetchData();
   console.log(result);
}

showData();