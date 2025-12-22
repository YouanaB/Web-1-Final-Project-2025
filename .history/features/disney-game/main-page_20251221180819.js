"use strict";
import { fetchDisneyCharactersImages } from "../../services/disney-character-api.js";

const characterImages = [
  "https://static.wikia.nocookie.net/disney/images/6/67/HATS_Achilles.png",
  "https://static.wikia.nocookie.net/disney/images/0/05/Fox-disneyscreencaps_com-901.jpg",
  "https://static.wikia.nocookie.net/disney/images/3/3a/Abdullah.jpg",
  "https://static.wikia.nocookie.net/disney/images/3/3f/90%27s_Adventure_Bear_profile.png",
  "https://static.wikia.nocookie.net/disney/images/8/8b/Enemy_of_the_State_promo_3.jpg",
];

function renderCharacter(character) {
  console.log(character);
  return `<div class="image-placeholder">
          <img src=${character.imageUrl} alt="${character.name}" />
        </div>`;
}

function renderPage() {
  characterImages.forEach((son) => {
    fetchDisneyCharactersImages(son).then((character) => {
      const html = renderCharacter(character);
      $(".image-placeholder .image-placeholder").append(html);
    });
  });
}

renderPage();
