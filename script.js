function rollDice() {
  const dice = Math.floor(Math.random() * 6) + 1;

  const diceBox = document.getElementById("dice");

  const result = document.getElementById("result");

  diceBox.style.transform = "rotate(360deg)";

  setTimeout(() => {
    diceBox.textContent = getDiceEmoji(dice);

    result.textContent = `You got ${dice}`;
  }, 300);
}

function getDiceEmoji(num) {
  const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  return faces[num - 1];
}
