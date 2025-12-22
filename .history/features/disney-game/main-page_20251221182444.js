"use strict";
import { fetchDisneyCharactersImages } from "../../services/disney-character-api.js";
const characterImages = [
  "https://api.disneyapi.dev/characters/112",
  "https://api.disneyapi.dev/characters/18",
  " https://api.disneyapi.dev/characters/16",
];

function renderCharacter(character) {
  console.log(character);
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterImages.forEach((son) => {
    fetchDisneyCharactersImages(son).then((character) => {
      const html = renderCharacter(character);
      $("#image-placeholder").append(html);
    });
  });
}

renderPage();
