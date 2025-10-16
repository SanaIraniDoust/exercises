showPrimeNestedLoop(20);

function showPrime(limit) {
    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) console.log(i);
    }
}

function isPrime(number) {
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }
    return true;
}

function showPrimeNestedLoop(limit) {
    for (let number = 2; number <= limit; number++) {
        let isDivisable = false;

        for (let i = 2; i < number; i++) {
            if (number % i === 0) {
                isDivisable = true;
                break;
            }
        }
        if (isDivisable === false) console.log(number);
    }
}
