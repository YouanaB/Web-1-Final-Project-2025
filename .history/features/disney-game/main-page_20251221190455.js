"use strict";
import { fetchDisneyCharactersImages } from "../../services/disney-character-api.js";
const characterImages = [112];

function renderCharacter(response) {
  const character = response.data;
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
