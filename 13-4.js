function checkSpeed(speed) {
    if (speed < 75) return "ok";

    const speedAbove70 = speed - 70;
    const divisionResult = speedAbove70 / 5;
    const point = Math.floor(divisionResult);
    if (point >= 12) return "licence suspended";
    return point;
}

console.log(checkSpeed(130));
