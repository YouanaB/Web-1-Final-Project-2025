"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

//Game variables

//My API Disney Character Array
const characterQuestion = [
  {
    id: 112,
    options: ["Achilles", "Prince Eric", "Flynn Rider", "Li Shang"],
    correctOption: "Achilles",
  },
  {
    id: 18,
    options: ["Abigail the Cow", "Cruella de Vil", "Ariel", "Mushu"],
    correctOption: "Abigail the Cow",
  },
  {
    id: 16,
    options: ["Abdullah", "Jafar", "Goofy", "Elsa"],
    correctOption: "Abdullah",
  },

  {
    id: 45,
    options: [
      "Admiral Boom and Mr. Binnacle",
      "Timon and Pumbaa",
      "Hades ",
      "The Fairy Godmother ",
    ],
    correctOption: "Admiral Boom and Mr. Binnacle",
  },
  {
    id: 7,
    options: [
      "GIFfany",
      "Mary Poppins",
      "Cinderella’s Fairy Godmother",
      "Snow White",
    ],
    correctOption: "GIFfany",
  },
  {
    id: 12,
    options: ["90's Adventure Bear", "Baloo", "Winnie the Pooh ", "Kenai "],
    correctOption: "90's Adventure Bear",
  },
  {
    id: 36,
    options: ["Candace Adams", "Jessie", "Maleficent", "Nani Peleka"],
    correctOption: "Candace Adams",
  },
  {
    id: 139,
    options: ["Ahadi", "Prince Charming", "Hopper ", "Captain Hook"],
    correctOption: "Ahadi",
  },
  {
    id: 152,
    options: ["Ahadi", "Dopey", "Prince Naveen", "Hercules"],
    correctOption: "Ahadi",
  },
  {
    id: 181,
    options: ["Irwina Allen", "Ursula", "Merida", "Joy"],
    correctOption: "Irwina Allen",
  },
];

//Grabbing the answer buttons
const buttonAnswer1 = $("#answer-btn-1");
const buttonAnswer2 = $("#answer-btn-2");
const buttonAnswer3 = $("#answer-btn-3");
const buttonAnswer4 = $("#answer-btn-4");
const buttons = $(".answer-btn");

//Variable that holds the current player value
let currentSelector = "P1";

let currentIndex = 0;
let player1Score = 0;
let player2Score = 0;

//Grabbing the players
const player1 = $("#p1Name");
const player2 = $("#p2Name");

//Grabbing the players panel for identifying which player's turn is it
const player1Panel = $("#player-panel-1");
const player2Panel = $("#player-panel-2");

/*
 * The renderCharacter function fetches the desired character images from the disney character API.
 */
function renderCharacter(fetchedCharacter) {
  const character = fetchedCharacter.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

/*
 * The renderPage function retrieves the images from the API and displays the images.
 */
function renderPage() {
  fetchDisneyCharacters(characterQuestion[currentIndex].id).then(
    (fetchedCharacter) => {
      const html = renderCharacter(fetchedCharacter);
      $("#image-placeholder").html(html);
      updatePlayerPanel();
    }
  );
}

/*
 * The updatePlayerPanel function is used to inform the user which player is playing.
 * If the current player is player 1 then the player's panel will be highlighted in pink and the player 2's panel will have dashed border lines.
 */
function updatePlayerPanel() {
  if (currentSelector === "P1") {
    player1Panel.css("border", "3px solid #ff5db8");
    player2Panel.css("border", "1px dashed black");
  } else {
    player2Panel.css("border", "3px solid #ff5db8");
    player1Panel.css("border", "1px dashed black");
  }
}

/*
 * The playerHandling function initializes the players.
 */
function playerHandling() {
  //Storing the players
  const chosenPlayer1 = localStorage.getItem("player1");
  const chosenPlayer2 = localStorage.getItem("player2");

  if (chosenPlayer1) {
    player1.val(chosenPlayer1);
  }

  if (chosenPlayer2) {
    player2.val(chosenPlayer2);
  }

  if (chosenPlayer1 && !chosenPlayer2) {
    currentSelector = "P2";
  }
}

/*
 * The getNextImage function retrieves the next image and updates the image placeholder using the renderPage().
 * It also updates the button text for the character name options.
 */
function getNextImage(index) {
  renderPage();
  const currentImage = characterQuestion[index];
  buttonAnswer1.text(currentImage.options[0]);
  buttonAnswer2.text(currentImage.options[1]);
  buttonAnswer3.text(currentImage.options[2]);
  buttonAnswer4.text(currentImage.options[3]);
}

/*
 * The checkAnswer function is responsible for verifying the correct answer that the user chooses.
 * If the user chooses the correct answer then the button turns green otherwise it stays the same.
 * Each player's score will be updated in each of the player panel depending on whether or not they got the correct answer.
 * A timer has been set to reset the button color for the next player.
 */
function checkAnswer() {
  const chosenAnswer = $(this).text();
  const correctAnswer = characterQuestion[currentIndex].correctOption;

  if (chosenAnswer === correctAnswer) {
    $(this).css("background-color", "green");
    if (currentSelector === "P1") {
      player1Score = player1Score + 1;
      $("#player1Points").text(player1Score);
    } else {
      player2Score = player2Score + 1;
      $("#player2Points").text(player2Score);
    }
  }
  if (currentSelector === "P1") {
    currentSelector = "P2";
  } else {
    currentSelector = "P1";
  }

  setTimeout(() => {
    currentIndex = currentIndex + 1;
    if (currentIndex < characterQuestion.length) {
      getNextImage(currentIndex);
      buttons.css("background-color", "#d9d9d9");
    } else {
      gameOver();
    }
  }, 300);
}

/*
 * The guessingGamePlay function uses the getNextImage function to get the image of the current fetched image.
 * It also adds the click event on the buttons.
 */
function guessingGamePlay() {
  getNextImage(currentIndex);

  buttonAnswer1.on("click", checkAnswer);
  buttonAnswer2.on("click", checkAnswer);
  buttonAnswer3.on("click", checkAnswer);
  buttonAnswer4.on("click", checkAnswer);
}

/*
 * The gameOver function displays an alert saying which player won otherwise it is a tie.
 */
function gameOver() {
  if (player1Score > player2Score) {
    alert("Game over! 🎉 Player 1 wins");
  } else if (player1Score < player2Score) {
    alert(" Game over! 🎉 Player 2 wins");
  } else {
    alert(" Game over! 🎉 It is a tie");
  }
}

$("#previous-page").on("click", () => {
  window.history.back();
});

//Calling the required functions for the game play
playerHandling();
guessingGamePlay();
