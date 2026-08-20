// Event Bubbling
// if you put an event listener to the parent of the HTML, then the child below will inherit the event listener.
let temp = "0"; // as our screen number representation
let total = 0; // placeholder for our number calculation
const calcBtn = document.querySelector(".button");
const screen = document.querySelector(".screen");
let previousOperator;

// e stands for event
calcBtn.addEventListener("click", function(e) {
    handleButtonClick(e.target.innerText);
})

function renderScreen() {
    screen.innerText = temp;
}

function handleSymbol(number) {
    if (number == "C") {
        temp = "0";
        total = 0;
        previousOperator = null;
    } else if (number == "<--") {
        if (temp.length == 1) {
            temp = "0";
        } else {
            temp = temp.substring(0, temp.length - 1);
        }
    } else if (number == "=") {
        if (previousOperator == null) {
            return // do nothing
        } else {
            doTheCalculation(parseInt(temp));
            previousOperator = null;
            temp = "" + total;
            total = 0;
        }
    } else {
        handleMath(number);
    }

    renderScreen();
}

function handleMath(number) {
    const intNum = parseInt(temp);
    if (total == 0) {
        total = intNum;
    } else {
        doTheCalculation(intNum);
    }
    previousOperator = number;
    temp = "0";
}

function doTheCalculation(num) {
    if (previousOperator == "+") {
        total = total + num
    } else if (previousOperator == "-") {
        total = total - num
    } else if (previousOperator == "/") {
        total = total / num
    } else {
        total = total * num
    }
}

function handleNumber(number) {
    if (temp == 0) {
        temp = number;
    } else {
        temp = temp + number;
    }
}

function handleButtonClick(number) {
    if (isNaN(parseInt(number))) {
        handleSymbol(number);
    } else {
        handleNumber(number);
    }
    renderScreen(number);
}