const symbols = ["🍎", "🍎", "🍌", "🍌", "🍇", "🍇", "🍉", "🍉",
                 "🍒", "🍒", "🥝", "🥝", "🍍", "🍍", "🍓", "🍓"];

const gameBoard = document.getElementById("game-board");
const restartBtn = document.getElementById("restart-btn");
const winMessage = document.getElementById("win-message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    gameBoard.innerHTML = "";
    const shuffled = shuffle([...symbols]);

    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.textContent = "❓"; 

        card.addEventListener("click", () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    card.textContent = card.dataset.symbol;

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        checkMatch();
    }
}
function checkMatch() {
    lockBoard = true;

    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        resetTurn();
        checkWin();  
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            firstCard.textContent = "❓";

            secondCard.classList.remove("flipped");
            secondCard.textContent = "❓";

            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function checkWin() {
    const matchedCards = document.querySelectorAll(".matched").length;
    if (matchedCards === symbols.length) {
        winMessage.style.display = "block"; 
    }
}

restartBtn.addEventListener("click", () => {
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    winMessage.style.display = "none";

    createBoard();
});

createBoard();