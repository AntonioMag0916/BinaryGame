

//Obtaining the html elements
let bitContainer = document.getElementsByClassName("bit");
const deciamlArea = document.getElementById("decimal");
const scoreEle = document.getElementById("score");
const startEle = document.getElementById("start");
const endEle = document.getElementById("end");
const submitEle = document.getElementById("submit");
const highscoreEle = document.getElementById("hs");
const errorEle = document.getElementById("myError");


//Variale initialization
const maxErrors = 5;
const bitValues = [128, 64, 32, 16, 8, 4, 2, 1];


let currentDeciaml = 0;
let highscore = 0;
let score = 0;
let currentError = 0;

let isOn = false;

//Startup Functions
setUpDisplay();
setUpBitArray();


//Set up the html elements 
function setUpDisplay() {
    scoreEle.innerHTML = "Score: " + score;
    errorEle.innerHTML = "Errors: " + currentError;
    endEle.style.visibility = "hidden";
    submitEle.style.visibility = "hidden";
    deciamlArea.style.visibility = "hidden";

}

//For every bit, add validate input for change (limit to 0 and 1)
function setUpBitArray() {
    for (let i = 0; i < bitContainer.length; i++) {
        bitContainer[i].addEventListener("click", () => {
            flipBit(event.currentTarget);
        });
    }
    
}

//Reset the bits back to 0
function resetBits() {
    for (let i = 0; i < bitContainer.length; i++) {        
        bitContainer[i].innerHTML = "0";
        bitContainer[i].classList.replace('oneBit', 'zeroBit');
    }
}


//Creates random deciaml from 0 - 255
function createRandomDecimal() {
    let randomInt = Math.floor((Math.random() * 256));
    deciamlArea.innerHTML = randomInt;
    currentDeciaml = randomInt;
}

//Does a check to see if the byte represents the decimal
function findDecimal() {
    let userInputTotal = 0;

    for (let i = 0; i < bitContainer.length; i++) {
        userInputTotal += parseInt(bitContainer[i].innerHTML) * bitValues[i];
    }
    
    if (userInputTotal == currentDeciaml) {
        
        score++;
        
        if (score > highscore) {
            highscore = score;
            highscoreEle.innerHTML = "High Score: " + score;
        }
        
        scoreEle.innerHTML = "Score: " + score;
        resetBits();
        createRandomDecimal();
    }
    else {
        currentError++;
        errorEle.innerHTML = "Errors: " + currentError;

        if (currentError >= maxErrors) {
            score = 0;
            endGame();
        }
        
        scoreEle.innerHTML = "Score: " + score;
        resetBits();
        createRandomDecimal();
        
    }
}

//Toggles between 0 and 1 for the current bit
function flipBit(bit){
    let bitValue = parseInt(bit.innerHTML);

    switch (bitValue) {
        case 0:
            bit.innerHTML = "1";
            bit.classList.replace('zeroBit', 'oneBit');
            break;
        case 1:
            bit.innerHTML = "0";
            bit.classList.replace('oneBit', 'zeroBit');
            break;
        default:
            bit.innerHTML = "0";
            bit.classList.replace('oneBit', 'zeroBit');
    }

    //Maybe not needed?
    validateInput(bitValue);

}


//Make sure bit stays 0 or 1
function validateInput(bitValue){

    if (bitValue > 1){
        bit.innerHTML = "1";
    }
    else if (bitValue < 0) {
        bit.innerHTML = "0";
    }

}


//Start the game
function startGame() {
    isOn = true;
    resetBits();
    createRandomDecimal();
    startEle.style.visibility = "hidden";
    endEle.style.visibility = "visible";
    submitEle.style.visibility = "visible";
    deciamlArea.style.visibility = "visible";
}

//Stops the game, resets everything to how it started
function endGame() {
    isOn = false;
    resetBits();
    currentError = 0;
    score = 0;
    setUpDisplay();
    startEle.style.visibility = "visible";
}
