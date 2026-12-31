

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

const maxHighScore = 999;
let highscore = toValidHighScore(getCookie("highscore"));
console.log(highscore);
let score = 0;
let currentError = 0;

let isOn = false;

//Startup Functions
setUpDisplay();
setUpBitArray();


//Set up the html elements 
function setUpDisplay() {
    scoreEle.innerText = "Score: " + score;
    highscoreEle.innerText = "High Score " + highscore;
    errorEle.innerText = "Errors: " + currentError;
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
        bitContainer[i].innerText = "0";
        bitContainer[i].classList.replace('oneBit', 'zeroBit');
    }
}


//Creates random deciaml from 0 - 255
function createRandomDecimal() {
    let randomInt = Math.floor((Math.random() * 256));
    deciamlArea.innerText = randomInt;
    currentDeciaml = randomInt;
}

//Does a check to see if the byte represents the decimal
function findDecimal() {
    let userInputTotal = 0;

    for (let i = 0; i < bitContainer.length; i++) {
        userInputTotal += parseInt(bitContainer[i].innerText) * bitValues[i];
    }
    
    if (userInputTotal == currentDeciaml) {
        
        score++;

        //Sets a new highscore if its not greater than the max
        if (score < maxHighScore && score <= maxHighScore) {
           
            highscore = score;
            highscoreEle.innerText = "High Score: " + score;
            setCookie("highscore", highscore, 7);
        }

        
        
        scoreEle.innerText = "Score: " + score;
        resetBits();
        createRandomDecimal();
    }
    else {
        currentError++;
        errorEle.innerText = "Errors: " + currentError;

        if (currentError >= maxErrors) {
            score = 0;
            endGame();
        }
        
        scoreEle.innerText = "Score: " + score;
        resetBits();
        createRandomDecimal();
        
    }
}

//Toggles between 0 and 1 for the current bit
function flipBit(bit){
    let bitValue = parseInt(bit.innerText);

    switch (bitValue) {
        case 0:
            bit.innerText = "1";
            bit.classList.replace('zeroBit', 'oneBit');
            break;
        case 1:
            bit.innerText = "0";
            bit.classList.replace('oneBit', 'zeroBit');
            break;
        default:
            bit.innerText = "0";
            bit.classList.replace('oneBit', 'zeroBit');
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





function setCookie(name, value, days) {
    
    let expires = "";

    //This checks if days is not null or real, kinda neat
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

        expires = "; expires=" + date.toUTCString();
    }

    document.cookie = name + "=" + value + expires + "; path=/; Secure;";
}

function getCookie(cname) {
    let name = cname + "=";

    let cookie = document.cookie;

    let ca = cookie.split(';')
    

    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
            
        }
        
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
        
    }
    return "";
}

//Checks if the current argument is a valid whole number
function toValidHighScore(value) {
    
    //if not a number, any part of the cookie, turn it to NaN
    let newValue = Number(value);
    
    
    //Checks for NaN using isInteger and checks if its negative, make it positive
    if (!Number.isInteger(newValue)  || newValue < 0 || newValue > maxHighScore) {
        setCookie("highscore", 0, 7);
        return 0;
    }
    else {
        return newValue;
    }
}