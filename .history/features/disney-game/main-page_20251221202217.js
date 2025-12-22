"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";
const characterImages = [112];

function renderCharacter(fetchedCharacter) {
  const character = fetchedCharacter.data;
  return `<div class="image-placeholder">
          <img src="${character.imageUrl}" alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterImages.forEach((son) => {
    fetchDisneyCharacters(son).then((response) => {
      const html = renderCharacter(response);
      $("#image-placeholder").append(html);
    });
  });
}

renderPage();
