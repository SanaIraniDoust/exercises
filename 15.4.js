const array = [0, 10, "hi", "", 1, null];

function countTruthy() {
    truthCount = 0;

    for (let arr of array) {
        if (arr) {
            truthCount++;
        }
    }

    console.log(truthCount);
}

countTruthy(array);
