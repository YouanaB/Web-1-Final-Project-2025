"use strict";
import { fetchDisneyCharactersImages } from "../../services/disney-character-api.js";
const characterImages = [112, 6];

function renderCharacter(response) {
  const character = response.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterImages.forEach((son) => {
    fetchDisneyCharactersImages(son).then((response) => {
      const html = renderCharacter(response);
      $("#image-placeholder").append(html);
    });
  });
}

renderPage();
