let deckId = "";
let computerScore = 0;
let myScore = 0;
const cardsContainer = document.getElementById("cards");
const drawCardBtn = document.getElementById("draw-cards");
const newDeckBtn = document.getElementById("new-deck");
const header = document.getElementById("header");
const remaining = document.getElementById("remaining");
const computerScoreEl = document.getElementById("computer-score");
const myScoreEl = document.getElementById("my-score");

const handleClick = () => {
  const res = fetch(
    "https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/"
  )
    .then((res) => {
      const data = res.json();

      return data;
    })
    .then((data) => {
      deckId = data.deck_id;
      remaining.textContent = `Remaining Cards: ${data.remaining} `;
      // console.log(deckId);
    });
};

newDeckBtn.addEventListener("click", handleClick);

// ......
drawCardBtn.addEventListener("click", () => {
  // if starts
  if (deckId) {
    const res = fetch(
      `https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`
    )
      .then((res) => {
        const data = res.json();
        return data;
      })
      .then((data) => {
        // console.log(data.cards);

        remaining.textContent = `Remaining Cards: ${data.remaining} `;
        cardsContainer.children[0].innerHTML = `<img class="card" src="${data.cards[0].image}"/>`;
        cardsContainer.children[1].innerHTML = `<img class="card" src="${data.cards[1].image}"/>`;
        // console.log(cardsContainer.children[0]);
        // console.log(cardsContainer.children[1]);
        // console.log(data.cards[0].value, data.cards[1].value);
        const winnerText = determineCardWinner(data.cards[0], data.cards[1]);
        header.textContent = winnerText;

        if (data.remaining === 0) {
          drawCardBtn.disabled = true;
          if (computerScore > myScore) {
            header.textContent = "Computer won the game";
          } else if (myScore > computerScore) {
            header.textContent = "You Won the game";
          } else {
            header.textContent = "Game is tie";
          }
        }
        // console.log("winnerText", winnerText);
      });
  }
  // else
  else {
    document.getElementById(
      "header"
    ).textContent = `click new deck button first`;
  }
  //else ends
});

function determineCardWinner(card1, card2) {
  const valueOptions = [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "JACK",
    "QUEEN",
    "KING",
    "ACE",
  ];
  const card1ValueIndex = valueOptions.indexOf(card1.value);
  const card2ValueIndex = valueOptions.indexOf(card2.value);

  // console.log("card 1", card1ValueIndex);

  // console.log("card 2", card2ValueIndex);

  if (card1ValueIndex > card2ValueIndex) {
    computerScore++;
    computerScoreEl.textContent = `Computer Score: ${computerScore}`;
    return "Computer Wins ";
  } else if (card2ValueIndex > card1ValueIndex) {
    myScore++;
    myScoreEl.textContent = `My Score: ${myScore}`;
    return "You Win";
  } else {
    return "its a tie";
  }
}

// const card1Obj = {
//   value: "KING",
// };

// const cards2Obj = {
//   value: "ACE",
// };

// determineCardWinner(card1Obj, cards2Obj);
