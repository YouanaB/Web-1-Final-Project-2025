"use strict";
import { fetchDisneyCharacters } from "../../services/disney-character-api.js";

const p1Image = $(".p1Image").attr("src", "./assets/Stitch.jpg");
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
