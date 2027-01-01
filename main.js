const flag = document.getElementById("flag-img");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");
const crAnswersEl = document.getElementById("correctGuesses");
const livesEl = document.getElementById("lifesCount");
const styles = getComputedStyle(document.documentElement);

const bgColor = styles.getPropertyValue("bg-color");
const trueColor = styles.getPropertyValue("true-color");
const falseColor = styles.getPropertyValue("false-color");

let correctAnswers = 0;
let lives = 3;

let options = [option1, option2, option3, option4];
console.log(option1.dataset.answer);
let currentflag = flag.dataset.flagname;
console.log(currentflag);
let currentAnswers = [0,1,2,3]
let list;

fetch('./countries.json')
    .then((response) => response.json())
    .then((json) => {list = json;})
    .then((json) => console.log(json));

let exclude = {};

addButtonListener(option1);
addButtonListener(option2);
addButtonListener(option3);
addButtonListener(option4);

function getNameFromIndex(index){
    return data;
}

function addButtonListener(button){
    button.addEventListener("click", () => {
    console.log(button.dataset.answer);
    for(option of options){
        checkAnswer(option);
        }
    if(button.dataset.answer == currentflag){
        correctAnswers++;
        crAnswersEl.textContent = correctAnswers;
    }
    else{
        lives--;
        livesEl.textContent = lives;
        if(lives == 0){
            alert("Game Over!");
            location.reload();
        }
    }   
    newRound();
    });
}

function checkAnswer(button){
    if(button.dataset.answer == currentflag){
        button.disabled = true;
        changeColor(button, bgColor, "#00FF00", 1000);
    }
    else{
        button.disabled = true;
        changeColor(button, bgColor, "#FF0000", 1000);
    }
}

function changeColor(el, orgColor, color, duration){
    el.style.backgroundColor = color;
    setTimeout(function () {
        el.style.backgroundColor = orgColor;
        options.forEach((option) => {
            option.disabled = false;
        });
    }, duration);
}

function getFlag(list, exclude){
    let country = getRandomCountry(list);
    while (country in exclude) {
        country = getRandomCountry(list);
    }
    return country;
}

function getRandomCountry(countryList) {
  return countryList[Math.floor(Math.random() * countryList.length)];   
}


function getFlagPath(flagname){
    return `img/flags/Flag_of_${flagname}.svg.png`;
}

function loadFlag(flagname){
    flag.src = getFlagPath(flagname);
}

function nextFlag(){
    for(option of options.entries){
        
    }
}

function getRandomOptions(list, correctAnswer){
    let options = [correctAnswer];
    for (let i = 0; i < 3; i++) {
        let country = getRandomCountry(list);
        while (country in exclude || country in options) {
            country = getRandomCountry(list);
        }
        options.push(country);
    }
    return options.sort(() => Math.random() - 0.5);
}


function newRound(){
    currentflag = getFlag(list, exclude);
    loadFlag(currentflag);
    getRandomOptions(list, currentflag).forEach((option, index) => {
        options[index].dataset.answer = option;
        options[index].textContent = option;
    });
}

