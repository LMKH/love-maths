//this waits for the DOM to finish loading before running the game
document.addEventListener("DOMContentLoaded", function () {
    // event listeners for the buttons
    // tag name looking for is 'button'
    let buttons = document.getElementsByTagName("button");

    // iterating through the array. this syntax is more modern, what it's going  to do is go through our buttons array and return
    //each element in the array which will be stored in  that variable button on each iteration.
    for (let button of buttons) {
        // event listeners - adding an event listener which  listens for that button to be clicked,
        //when the button is clicked the code  that's inside this code block will then run.
        button.addEventListener("click", function () {
            //'this' reffers to the button just clicked
            if (this.getAttribute("data-type") === "submit") {
                // checking the submitted answer
                checkAnswer();
            } else {
                let gameType = this.getAttribute("data-type");
                runGame(gameType);
            }
        });
    }

    // for when users press enter to submit their answer rather than clicking on the button.
    // The event that we're listening for is key  down so this is listening for a key press.
    document
        .getElementById("answer-box")
        .addEventListener("keydown", function (event) {
            // ee if the enter key was pressed and if so,
            // we're going to call our check answer function.
            if (event.key === "Enter") {
                checkAnswer();
            }
        });

    runGame("addition");
});

/*
the main game loop, called when the script is first loaded
and after the user's answer has been processed.
*/

// function for running the game
function runGame(gameType) {
    // this part is for the issue when the user has to delete
    // the previous answer before filling out the new answer.
    // So each time run game function is called it will set the value
    // of our answer box to an empty string, it will empty it of whatever was there before.
    document.getElementById("answer-box").value = "";

    // setting the focus
    // cursor to be in the answer box as soon as the page is loaded.
    // So you don't have to click on it or tap on it again yourself.
    document.getElementById("answer-box").focus();

    // importing maths. floor = whole number.
    // randomly generates 2 random numbers between 0 & 25
    let num1 = Math.floor(Math.random() * 25 + 1);
    let num2 = Math.floor(Math.random() * 25 + 1);

    // if the game type is equal to addition then
    // we want to display our addition question
    if (gameType === "addition") {
        displayAdditionQuestion(num1, num2);
    }
    // else if check if gameType is equal to multiply
    else if (gameType === "multiply") {
        // if it is multiply display the multiplication questions
        displayMultiplyQuestion(num1, num2);
    }
    // another else if check gameType is equal to subtract
    else if (gameType === "subtract") {
        // if it is subtract display the subtract questions
        displaySubtractQuestion(num1, num2);
    }
    // a further else if to check if gameType is equal to division
    else if (gameType === "division") {
        displayDivisionQuestion(num1, num2);
    } else {
        // else here because if  our game type is unknown, then we want it to alert the user
        // throw keyword. This throw statement will stop the game  from running and whatever we supply as
        // an error message here it will print  that in the console for debugging.
        alert(`Unknown game type: ${gameType}`);
        throw `Unknown game type: ${gameType}. Closing game.`;
    }
}

// function for checking the users answer -
// checks the answer against the first element in the retured calculateCorrectAnswer array
function checkAnswer() {
    let userAnswer = parseInt(document.getElementById("answer-box").value);
    // returns an array
    let calculatedAnswer = calculateCorrectAnswer();
    // comparison
    let isCorrect = userAnswer === calculatedAnswer[0];

    //if isCorrect is equal to true. Then we can put  an alert that says, 'you got it right'!
    if (isCorrect) {
        alert("Correct! You got it right!");
        // increment the score
        incrementScore();
    } else {
        // in case they got it wrong
        // pull the first value out of  our calculated correct answer array.
        alert(
            `Oops...you got that one wrong! You put ${userAnswer}. The correct answer was ${calculatedAnswer[0]}.`
        );
        // increment the wrong score
        incrementWrongAnswer();
    }
    // run another  game of the same type.
    runGame(calculatedAnswer[1]);
}

// function for checking the correct answer
/* gets the operands/numbers and the operators = plus/minus etc
directly from the DOM,and returns the correct answer 
parseInt = Converts a string to an integer.*/
function calculateCorrectAnswer() {
    let operand1 = parseInt(document.getElementById("operand1").innerText);
    let operand2 = parseInt(document.getElementById("operand2").innerText);
    let operator = document.getElementById("operator").innerText;

    //if statement = if the operator is equal  to the plus sign, it must be the addition game
    if (operator === "+") {
        return [operand1 + operand2, "addition"];
    }
    // else if the operator is x i.e. multiplication
    // instead of the above addition, below it will multiply
    else if (operator === "x") {
        return [operand1 * operand2, "multiply"];
    }
    // same for this else if, if its subtraction
    // below it will subtract
    else if (operator === "-") {
        return [operand1 - operand2, "subtract"];
    }
    // final else if, for division, it will divide
    else if (operator === "/") {
        return [operand1 / operand2, "division"];
    } else {
        //if we don't recognise the operator + error
        alert(`Unimplemented Operator: ${operator}`);
        throw `Unimplemented Operator: ${operator}. Closing game.`;
    }
}

// function to increment score
// this gets the current score from the DOM and increments it by 1
function incrementScore() {
    let oldScore = parseInt(document.getElementById("score").innerText);
    // Putting  the double plus signs before the variable means
    // that JavaScript will get the ID of score,  then set the inner text to one plus old score.
    document.getElementById("score").innerText = ++oldScore;
}

// function to increment users wrong score
// this gets the current tally of incorrect answers from the DOM and increments it by 1
function incrementWrongAnswer() {
    let oldScore = parseInt(document.getElementById("incorrect").innerText);
    document.getElementById("incorrect").innerText = ++oldScore;
}

// question functions
// The two arguments that its going to accept are  going to be called operand 1 and operand 2.
// going to intergrate our HTML, we're going  to get the element that has the ID of operand 1,
// and we're going to set its  text content to our number. same for operand 2.
function displayAdditionQuestion(operand1, operand2) {
    document.getElementById("operand1").textContent = operand1;
    document.getElementById("operand2").textContent = operand2;
    // get the element with the ID of operator and going to set that to a plus sign.
    document.getElementById("operator").textContent = "+";
}

// subtracting
function displaySubtractQuestion(operand1, operand2) {
    // using a ternary operator here - JS for keeping things on one line
    // below would work in if statement, but the ternary operator is shorter.
    // The condition that we're checking goes before the  question mark.
    // the question is, is operand 1 bigger than operand 2? If so, return operand 1.
    // And if not, the else part which comes  after the colon is to return operand 2.
    document.getElementById("operand1").textContent =
        operand1 > operand2 ? operand1 : operand2;

    // And our condition remains the  same. If operand 1 is largest
    // then we want to display operand 2 as our second  number otherwise we'll display operand 1.
    document.getElementById("operand2").textContent =
        operand1 > operand2 ? operand2 : operand1;

    // get the element with the ID of operator and going to set that to a minus sign.
    document.getElementById("operator").textContent = "-";
}

// similar function to addition above
function displayMultiplyQuestion(operand1, operand2) {
    document.getElementById("operand1").textContent = operand1;
    document.getElementById("operand2").textContent = operand2;
    // get the element with the ID of operator and going to set that to a multiply sign.
    document.getElementById("operator").textContent = "x";
}

function displayDivisionQuestion(operand1, operand2) {
    // below ensures that operand1 is larger than operand2,
    // and that operand1 is evenly divisible by operand2
    operand1 = operand1 * operand2;
    document.getElementById("operand1").textContent = operand1;
    document.getElementById("operand2").textContent = operand2;
    // get the element with the ID of operator and going to set that to a divide sign.
    document.getElementById("operator").textContent = "/";
}
