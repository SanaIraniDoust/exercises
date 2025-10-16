console.log(sum(25));

function sum(limit) {
    let sumnum = 0;
    for (let i = 0; i <= limit; i++) {
        if (i % 3 === 0 || i % 5 === 0) {
            sumnum += i;
        }
    }
    return sumnum;
}
