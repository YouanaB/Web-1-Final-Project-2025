"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

//Only fetching 10 characters image
const characterID = [112, 16, 18, 45, 7, 12, 36, 139, 152, 181];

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

let currentIndex = 0;

function renderCharacter(fetchedCharacter) {
  const character = fetchedCharacter.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterID.forEach((disneyCharacter) => {
    fetchDisneyCharacters(disneyCharacter).then((fetchedCharacter) => {
      characters.push(fetchedCharacter.data);
      const html = renderCharacter(fetchedCharacter);
      $("#image-placeholder").append(html);
      playerHandling();
    });
  });
}

function playerHandling() {
  //Storing the players
  const chosenPlayer1 = localStorage.getItem("player1");
  const chosenPlayer2 = localStorage.getItem("player2");

  //Grabbing the players
  const player1 = $("#p1Name");
  const player2 = $("#p2Name");

  if (chosenPlayer1) {
    player1.val(chosenPlayer1);
  }

  if (chosenPlayer2) {
    player2.val(chosenPlayer2);
  }

  let currentSelector = "P1";

  if (chosenPlayer1 && !chosenPlayer2) {
    currentSelector = "P2";
  }

  //Grabbing the players panel for identifying which player's turn is it
  const player1Panel = $("#player-panel-1");
  const player2Panel = $("#player-panel-2");

  if (currentSelector == "P1") {
    player1Panel.css("border", "3px solid #ff5db8");
    player2Panel.css("border", "1px solid gray");
  } else {
    player2Panel.css("border", "3px solid #ff5db8");
    player1Panel.css("border", "1px solid gray");
  }
}

//Grabbing the answer buttons
const buttonAnswer1 = $("#answer-btn-1");
const buttonAnswer2 = $("#answer-btn-2");
const buttonAnswer3 = $("#answer-btn-3");
const buttonAnswer4 = $("#answer-btn-4");

//Empty array to shuffle the character images
let shuffledImages = [];

function handleImages() {
  while (shuffledImages.length < 10) {
    const random = characterID[Math.floor(Math.random() * characterID.length)];
    if (!shuffledImages.includes(random)) {
      shuffledImages.push(random);
    }
  }
}

function getNextImage(index) {
  handleImages();
  const currentImage = shuffledImages[index];
  renderPage();
  buttonAnswer1.text(characterQuestion.options[0]);
  buttonAnswer2.text(characterQuestion.options[1]);
  buttonAnswer3.text(characterQuestion.options[2]);
  buttonAnswer4.text(characterQuestion.options[3]);
}

getNextImage(0);
//renderPage();

//Resource:
//https://dev.to/sulaimonolaniran/building-a-simple-quiz-with-html-css-and-javascript-4elp
