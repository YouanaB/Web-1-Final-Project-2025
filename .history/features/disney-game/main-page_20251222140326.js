"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

//Only fetching 10 characters image
const characterID = [112, 16, 18, 45, 7, 12, 36, 139, 152, 181];

const characterQuestion = [
  {
    id: 112,
    optionA: "Prince Eric",
    optionB: "Flynn Rider",
    optionC: "Li Shang",
    optionD: "Achilles",
    correctOption: optionD,
  },
  {
    id: 18,
    optionA: "Cruella de Vil",
    optionB: "Ariel",
    optionC: "Abigail the Cow",
    optionD: "Mushu",
    correctOption: optionC,
  },
  {
    id: 16,
    optionA: "Jafar",
    optionB: "Abdullah",
    optionC: "Goofy",
    optionD: "Elsa",
    correctOption: optionB,
  },

  {
    id: 45,
    optionA: "Admiral Boom and Mr. Binnacle",
    optionB: "Timon and Pumbaa",
    optionC: "Hades ",
    optionD: "The Fairy Godmother ",
    correctOption: optionA,
  },
  {
    id: 7,
    optionA: "Mary Poppins",
    optionB: "Cinderella’s Fairy Godmother",
    optionC: "GIFfany",
    optionD: "Snow White",
    correctOption: optionC,
  },
  {
    id: 12,
    optionA: "90's Adventure Bear",
    optionB: "Baloo",
    optionC: "Winnie the Pooh ",
    optionD: "Kenai ",
    correctOption: optionA,
  },
  {
    id: 36,
    optionA: "Jessie",
    optionB: "Candace Adams",
    optionC: "Maleficent",
    optionD: "Nani Peleka",
    correctOption: optionB,
  },
  {
    id: 139,
    optionA: "Prince Charming",
    optionB: "Hopper ",
    optionC: "Captain Hook",
    optionD: "Ahadi",
    correctOption: optionD,
  },
  {
    id: 152,
    optionA: "Prince Dopey",
    optionB: "Flynn Rider",
    optionC: "Al Muddy Sultan",
    optionD: "Achilles",
    correctOption: optionC,
  },
  {
    id: 181,
    optionA: "Prince Eric",
    optionB: "Flynn Rider",
    optionC: "Li Shang",
    optionD: "Achilles",
    correctOption: optionD,
  },
];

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
}

//renderPage();

//Resource:
//https://dev.to/sulaimonolaniran/building-a-simple-quiz-with-html-css-and-javascript-4elp
