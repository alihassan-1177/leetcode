function createCounter(n) {
    let counter = n - 1 // 9
    return function() {
        return counter += 1 // 10  
    };
};

let counter = createCounter(10)

counter()
counter()
console.log("counter =>", counter())