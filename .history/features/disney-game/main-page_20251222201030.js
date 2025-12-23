"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

//Game variables

//Only fetching 10 characters image
//const characterID = [112, 16, 18, 45, 7, 12, 36, 139, 152, 181];

//Grabbing the answer buttons
const buttonAnswer1 = $("#answer-btn-1");
const buttonAnswer2 = $("#answer-btn-2");
const buttonAnswer3 = $("#answer-btn-3");
const buttonAnswer4 = $("#answer-btn-4");

let currentSelector = "P1";

let currentIndex = 0;
let player1Score = 0;
let player2Score = 0;

//Storing the players
const chosenPlayer1 = localStorage.getItem("player1");
const chosenPlayer2 = localStorage.getItem("player2");

//Grabbing the players
const player1 = $("#p1Name");
const player2 = $("#p2Name");

//Grabbing the players panel for identifying which player's turn is it
const player1Panel = $("#player-panel-1");
const player2Panel = $("#player-panel-2");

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

function renderCharacter(fetchedCharacter) {
  const character = fetchedCharacter.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  fetchDisneyCharacters(characterQuestion[currentIndex].id).then(
    (fetchedCharacter) => {
      const html = renderCharacter(fetchedCharacter);
      $("#image-placeholder").html(html);
      updatePlayerPanel();
    }
  );
}

function updatePlayerPanel() {
  if (currentSelector == "P1") {
    player1Panel.css("border", "3px solid #ff5db8");
    player2Panel.css("border", "1px dashed black");
  } else {
    player2Panel.css("border", "3px solid #ff5db8");
    player1Panel.css("border", "1px dashed black");
  }
}
function playerHandling() {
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

function getNextImage(currentIndex) {
  renderPage();
  const currentImage = characterQuestion[currentIndex];
  buttonAnswer1.text(currentImage.options[0]);
  buttonAnswer2.text(currentImage.options[1]);
  buttonAnswer3.text(currentImage.options[2]);
  buttonAnswer4.text(currentImage.options[3]);
}

function checkAnswer() {
  const chosenAnswer = $(this).text();
  const correctAnswer = characterQuestion[currentIndex].correctOption;

  if (chosenAnswer == correctAnswer) {
    if (currentSelector === "P1") {
      player1Score = player1Score + 10;
      buttonAnswer1.css("background-color", "green");
      buttonAnswer2.css("background-color", "red");
      buttonAnswer3.css("background-color", "red");
      buttonAnswer4.css("background-color", "red");
      $(".answer-btn"), css("background-color", " #d9d9d9");

      $("#player1Points").text(player1Score);
    } else {
      buttonAnswer1.css("background-color", "green");
      buttonAnswer2.css("background-color", "red");
      buttonAnswer3.css("background-color", "red");
      buttonAnswer4.css("background-color", "red");
      $(".answer-btn"), css("background-color", " #d9d9d9");

      player2Score = player2Score + 10;
      $("#player2Points").text(player2Score);
    }
  }
  if (currentSelector === "P1") {
    currentSelector = "P2";
  } else {
    currentSelector = "P1";
  }

  currentIndex = currentIndex + 1;
  if (currentIndex < characterQuestion.length) {
    getNextImage(currentIndex);
  } else {
    gameOver();
  }
}

function guessingGamePlay() {
  getNextImage(currentIndex);

  buttonAnswer1.on("click", checkAnswer);
  buttonAnswer2.on("click", checkAnswer);
  buttonAnswer3.on("click", checkAnswer);
  buttonAnswer4.on("click", checkAnswer);
}
function gameOver() {
  if (player1Score > player2Score) {
    alert("Game over! 🎉 Player 1 wins");
  } else {
    alert(" Game over! 🎉 Player 2 wins");
  }
}

playerHandling();
guessingGamePlay();

//Resource:
//https://dev.to/sulaimonolaniran/building-a-simple-quiz-with-html-css-and-javascript-4elp
