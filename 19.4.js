showStars(5);

function showStars(rows) {
    for (let row = 1; row <= rows; row++) {
        let res = "";
        for (let i = 0; i < row; i++) {
            res += "*";
        }
        console.log(res);
    }
}
