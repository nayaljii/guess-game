const input = document.querySelector("input");
const okBtn = document.querySelector(".btn-ok");
const resetBtn = document.querySelector(".btn-rs");
const statusText = document.querySelector(".status");

// random number 1–100
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let gameOver = false;

okBtn.addEventListener("click", () => {

    if (gameOver) return;

    const userGuess = Number(input.value);

    // validation
    if (!userGuess) {
        statusText.innerText = "Please Input a number between 1 and 100";
        return;
    }

    attempts++;

    if (userGuess === randomNumber) {
        statusText.innerText = `🎉Correct! You Win 🏆 Number was ${randomNumber}\nAttempts: ${attempts}`;
        gameOver = true;
    } 
    else if (userGuess < randomNumber) {
        statusText.innerText = `${userGuess} 📉 Too low! Higher number please! 😞`;
    } 
    else {
        statusText.innerText = `${userGuess} 📈 Too high! Lower number please! 😞`;
    }

    input.value = "";
});

resetBtn.addEventListener("click", () => {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    let gameOver = false;

    statusText.innerText = "Input a number between 1 and 100";
    input.value = "";
});