const flag = document.getElementById("flag");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");



option1.addEventListener("click", () => {
});
option2.addEventListener("click", () => {
});
option3.addEventListener("click", () => {
});
option4.addEventListener("click", () => {
});


function getRandomCountry(list, exclude) {
    let country;
    do {
        country = list[Math.floor(Math.random() * list.length)];
    } while (country === exclude);
    return country;
}

function assertUniqueOptions(options) {
    const uniqueOptions = new Set(options);
    return uniqueOptions.size === options.length;
}

