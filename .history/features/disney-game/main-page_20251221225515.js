"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

const characterID = [112];

function renderCharacter(fetchedCharacter) {
  const character = fetchedCharacter.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterID.forEach((disneyCharacter) => {
    fetchDisneyCharacters(disneyCharacter).then((fetchedCharacter) => {
      const html = renderCharacter(fetchedCharacter);
      $("#image-placeholder").append(html);
    });
  });
}
renderPage();

function playerHandling() {
  //Grabbing the players
  const chosenPlayer1 = localStorage.getItem("player1");
  const chosenPlayer2 = localStorage.getItem("player2");

  const player1 = $(".slot-label-1");
  const player2 = $(".slot-label-2");

  if (chosenPlayer1) {
    player1.value = `${chosenPlayer1}`;
  }

  if (chosenPlayer2) {
    player2.value = `${chosenPlayer2}`;
  }

  let currentSelector = "P1";

  if (chosenPlayer1 && !chosenPlayer2) {
    currentSelector = "P2";
  }
}
