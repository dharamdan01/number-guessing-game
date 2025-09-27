(() =>{

const userInput = document.querySelector("input");
const form = document.querySelector("form");
const result = document.querySelector(".result");
const allguesses = document.querySelector(".all-guesses");
const submitBtn = document.querySelector(".submit-btn");
const startGameBtn = document.querySelector(".start-game");

let allguessesArray = [];
let randomNumber = Math.round(Math.random() * 100);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const userInputValue = userInput.value;
    if(userInputValue < randomNumber)
    {
        result.innerText = 'to low!';
    }
    else if(userInputValue > randomNumber)
    {
        result.innerText = 'to high!';
    }
    else
    {
        result.innerText = 'you got it Congrats!';
        startGameBtn.disabled = false;
        submitBtn.disabled = true;
    }
    allguessesArray.push(userInputValue);
    allguesses.innerText = 'your guesses: ' + allguessesArray.join(",");
    form.reset(); // function to remove values of inputs in the form

});


startGameBtn.addEventListener('click', () => {
    result.innerText = "";
    allguesses.innerText = "";
    submitBtn.disabled = false;
    startGameBtn.disabled = true;
    randomNumber = Math.round(Math.random() * 100);
    allguessesArray = [];
});

})();