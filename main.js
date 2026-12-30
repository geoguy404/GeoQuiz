const flag = document.getElementById("flag-img");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const option4 = document.getElementById("option4");

let options = [option1, option2, option3, option4];
//let currentflag = flag.dataset.flagname;
let currentAnswers = [0,1,2,3]

fetch('./countries.json')
    .then((response) => response.json())
    .then((json) => console.log(json));

list = json;
let exclude = {};

option1.addEventListener("click", () => {
    if(checkAnswer(option1.dataset.answer)){
        option1.style.backgroundColor = "#FF0000";
    }

});
option2.addEventListener("click", () => {
});
option3.addEventListener("click", () => {
});
option4.addEventListener("click", () => {
});


function getFlag(list, exclude){
    let number = getRandomInt(list.length-1);
    while (number in exclude) {
        number = getRandomInt(list.length-1)
    }
    return 
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function checkAnswer(answer){
    if(answer == currentFlag){
        return true;
    }
    return false;
}

function getFlagPath(flagname){
    return "img/flags/Flag_of_${flagname}.svg.png";
}

function loadFlag(flagname){
    flag.src = getFlagPath(flagname);
}

function nextFlag(){
    for(option of options.entries){
        
    }
}

function getNameFromIndex(index){
    return data;
}