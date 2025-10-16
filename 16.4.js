const movie = {
    name: "deadman",
    releaseYear: 1998,
    directore: "sara",
};

function showProperty(obj) {
    for (let key in obj) {
        if (typeof obj[key] === "string") {
            console.log(key, obj[key]);
        }
    }
}

showProperty(movie);
