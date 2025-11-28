import { PLAYER_ONE, PLAYER_TWO } from "../../constants/players.js";

//Displaying the images
document.querySelector("#p1img").src = PLAYER_ONE.url;
document.querySelector("#p2img").src = PLAYER_TWO.url;

//Displaying the player username
document.querySelector("#p1 h2").innerHTML =
  "Player 1:" + PLAYER_ONE.playerUsername;
document.querySelector("#p2 h2").innerHTML =
  "Player 2:" + PLAYER_TWO.playerUsername;

const updateScorePoints = 10;
const lostPoints = 5;
const lostGainPoints = 6;

function displayStats(player) {
  let cookiesElement;
  let goodElement;
  let badElement;

  if (player === PLAYER_ONE) {
    cookiesElement = document.querySelector("#p1cookies");
    goodElement = document.querySelector("#p1good");
    badElement = document.querySelector("#p1bad");
  } else if (player === PLAYER_TWO) {
    cookiesElement = document.querySelector("#p2cookies");
    goodElement = document.querySelector("#p2good");
    badElement = document.querySelector("#p2bad");
  }

  cookiesElement.innerHTML = "Total Number Of Cookies: " + player.totalScore;

  let points = player.totalHealth;
  if (points > 100) {
    points = 100;
  }
  if (points < 0) {
    points = 0;
  }

  goodElement.style.width = points + "%";
  badElement.style.width = 100 - points + "%";
}

function bake(player) {
  player.updateScore(updateScorePoints);
  displayStats(player);
  const isWinner = isGameOver(PLAYER_ONE, PLAYER_TWO);
  if (isWinner) {
    gameEnded(isWinner);
  }
}

function smack(player) {
  player.loseHealth(lostPoints);
  displayStats(player);

  const isWinner = isGameOver(PLAYER_ONE, PLAYER_TWO);
  if (isWinner) {
    gameEnded(isWinner);
  }
}

function consume(player) {
  if (player.totalScore - lostGainPoints < 0) {
    player.totalScore = 0;
  } else {
    player.totalScore = player.totalScore - lostGainPoints;
  }
  player.gainHealth(lostGainPoints);
  displayStats(player);
  const isWinner = isGameOver(PLAYER_ONE, PLAYER_TWO);
  if (isWinner) {
    gameEnded(isWinner);
  }
}

function isGameOver(playerOne, playerTwo) {
  if (playerOne.totalHealth <= 0) {
    return playerTwo;
  }
  if (playerTwo.totalHealth <= 0) {
    return playerOne;
  }

  if (playerOne.totalScore > 0 && playerTwo.totalScore > 0) {
    if (playerOne.totalScore > 3 * playerTwo.totalScore) {
      return playerOne;
    }
    if (playerTwo.totalScore > 3 * playerOne.totalScore) {
      return playerTwo;
    }
  }
}

function gameEnded(player) {
  let endGame = document.querySelector("#gameEnded");
  endGame.innerHTML = "Game Over 🥳🎉 ! Winner: " + player.playerUsername;
  endGame.style.display = "flex";
}

//Go Back Button:
// To go back to Main Menu
$("#previous-page").on("click", () => {
  window.history.back();
});
//Event Listener
//For Player One
document
  .querySelector("#p1bake")
  .addEventListener("click", () => bake(PLAYER_ONE));

document
  .querySelector("#p1smack")
  .addEventListener("click", () => smack(PLAYER_ONE));
document
  .querySelector("#p1consume")
  .addEventListener("click", () => consume(PLAYER_ONE));

//For Player Two
document
  .querySelector("#p2bake")
  .addEventListener("click", () => bake(PLAYER_TWO));
document
  .querySelector("#p2smack")
  .addEventListener("click", () => smack(PLAYER_TWO));
document
  .querySelector("#p2consume")
  .addEventListener("click", () => consume(PLAYER_TWO));

/*  // Testing Methods
console.log("Initial Stats:");
displayStats(PLAYER_ONE);
displayStats(PLAYER_TWO);

console.log("Player one choose the BAKE option");
bake(PLAYER_ONE);

console.log("Player two choose SMACK option");
smack(PLAYER_TWO);

console.log("Player one choose CONSUME option");
consume(PLAYER_ONE);

console.log("Player two choose BAKE option");
bake(PLAYER_TWO);

console.log("Player one choose SMACK option");
smack(PLAYER_TWO);

console.log("Player one choose BAKE option");
bake(PLAYER_ONE);

console.log("Player one choose SMACK option");
smack(PLAYER_ONE);
*/
