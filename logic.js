let images = ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png"]

let dice = document.querySelectorAll("img");

function roll() {
    dice.forEach(function (die) {
        die.classList.add("roll");
    });
    setTimeout(function () {
        dice.forEach(function (die) {
            die.classList.remove("roll");
        });
    },
        1000
    )

    let dieOneValue = Math.floor(Math.random() * 6)-1;
    let dieTwoValue = Math.floor(Math.random() * 6)-1;

    console.log(dieOneValue, dieTwoValue)

    document.querySelector("#die-1")
        .setAttribute("src", images[dieOneValue]);

    document.querySelector("#die-2")
        .setAttribute("src", images[dieTwoValue]);

}