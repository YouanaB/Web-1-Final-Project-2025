"use strict";
import { fetchCharacters } from "../../services/character-api.js";
import { sortCharacterStrength } from "../../utils/character-sorters.js";
// helpers
const myPokemons = [
  "ditto",
  "pikachu",
  "squirtle",
  "vulpix",
  "hoothoot",
  "snubbull",
  "tepig",
  "popplio",
  "chimchar",
  "cleffa",
  "litten",
  "snivy",
  "raichu",
  "chansey",
  "lapras",
  "meowth",
  "delibird",
  "smeargle",
  "wobbuffet",
  "magikarp",
];
sortCharacterStrength(myPokemons);

function renderCharacter(character) {
  console.log(character);
  return `<div class="character-card">
              <div class="character-image">
                <img
                  src="${character.sprites["front_shiny"]}"
                  alt="${character.name}"
                />
              </div>
              <div class="character-name">${character.name}</div>
            </div>`;
}
function renderPage() {
  myPokemons.forEach((son) => {
    fetchCharacters(son).then((character) => {
      const html = renderCharacter(character);
      $("#character-grid").append(html);
      charactersHandling();
    });
  });
}
function charactersHandling() {
  const characters = document.querySelectorAll(".character-name");
  const player1 = document.querySelector(".player-one-slot-button");
  const player2 = document.querySelector(".player-two-slot-button");

  // For the characters to be saved
  const chosenPlayer1 = localStorage.getItem("player1-character");
  const chosenPlayer2 = localStorage.getItem("player2-character");

  //Storing the values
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

  characters.forEach((character) => {
    character.addEventListener("click", () => {
      const name = character.textContent;
      if (currentSelector === "P1") {
        player1.value = `P1: ${name}`;
        localStorage.setItem("player1-character", name);
        currentSelector = "P2";
      } else if (currentSelector === "P2") {
        player2.value = `P2: ${name}`;
        localStorage.setItem("player2-character", name);
        currentSelector = "P1";
      }
    });
  });
}

//Go Back Button:
// To go back to Main Menu
$("#previous-page").on("click", () => {
  window.history.back();
});

//Setting the age number as a constant
const MIN_AGE = 16;
const INVALID_NUMBER = 0;

//Grabbing all characters

//Grabbing the form for validation input
const form = document.querySelector("#characters-form");

//Grabbing the players
const player1 = document.querySelector(".player-one-slot-button");
const player2 = document.querySelector(".player-two-slot-button");

//Grabbing the error element
const error = document.querySelector(".error");

//Grabbing all necessary form elements
const nameField = document.querySelector("#guest-name");
const ageField = document.querySelector("#guest-age");
const guestResilience = document.querySelector("#guest-resilience");
const guestExhaustion = document.querySelector("#guest-exhaustion");
const guestDefense = document.querySelector("#guest-defense");
const resilienceField = document.querySelector("#player1-resilience");
const exhaustionField = document.querySelector("#player1-exhaustion");
const defenseField = document.querySelector("#player1-defense");

//Let us assume that player 1 is the one that selects first

// Capturing the character once clicked

// Form Validation

if (form) {
  form.addEventListener("submit", (event) => {
    if (player1.value === "P1" || player2.value === "P2") {
      event.preventDefault();
      error.textContent =
        "Please select another player (guest) and fill out the required fields!";
    }
  });
}

if (form) {
  //More form validation for the guest field and the game values
  form.addEventListener("submit", (event) => {
    if (!nameField.value) {
      event.preventDefault();
      document.querySelector("#Name-error").style.display = "block";
    } else {
      document.querySelector("#Name-error").style.display = "none";
    }

    if (
      !ageField.value ||
      ageField.value < MIN_AGE ||
      ageField.value < INVALID_NUMBER
    ) {
      event.preventDefault();
      document.querySelector("#Age-error").style.display = "block";
    } else {
      document.querySelector("#Age-error").style.display = "none";
    }

    if (!guestResilience.value || guestResilience.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#guest-resilience-error").style.display = "block";
    } else {
      document.querySelector("#guest-resilience-error").style.display = "none";
    }

    if (!guestExhaustion.value || guestExhaustion.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#guest-exhaustion-error").style.display = "block";
    } else {
      document.querySelector("#guest-exhaustion-error").style.display = "none";
    }

    if (!guestDefense.value || guestDefense.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#guest-defense-error").style.display = "block";
    } else {
      document.querySelector("#guest-defense-error").style.display = "none";
    }
  });
}

//More form validation for the player field game values
if (form) {
  form.addEventListener("submit", (event) => {
    if (!resilienceField.value || resilienceField.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#Resilience-error").style.display = "block";
    } else {
      document.querySelector("#Resilience-error").style.display = "none";
    }

    if (!exhaustionField.value || exhaustionField.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#Exhaustion-error").style.display = "block";
    } else {
      document.querySelector("#Exhaustion-error").style.display = "none";
    }

    if (!defenseField.value || defenseField.value < INVALID_NUMBER) {
      event.preventDefault();
      document.querySelector("#Defense-error").style.display = "block";
    } else {
      document.querySelector("#Defense-error").style.display = "none";
    }
  });
}

//Exporting player 1 resilience, exhaustion and defense values

//Getting player 1 resilience, exhaustion and defense values

if (form) {
  form.addEventListener("submit", () => {
    localStorage.setItem("player1-resilience", resilienceField.value);
    localStorage.setItem("player1-exhaustion", exhaustionField.value);
    localStorage.setItem("player1-defense", defenseField.value);
  });
}

//Grabbing the player's stats from the absolute monopoly page
const resilienceValue = document.querySelector(".resilience");
const exhaustionValue = document.querySelector(".exhaustion");
const defenseValue = document.querySelector(".defense");

//Checking if those elements exist and then it will update the player 1 stats
if (resilienceValue || exhaustionValue || defenseValue) {
  const playerResilience = localStorage.getItem("player1-resilience");
  const playerExhaustion = localStorage.getItem("player1-exhaustion");
  const playerDefense = localStorage.getItem("player1-defense");

  if (resilienceValue) {
    resilienceValue.textContent = "Resilience: " + playerResilience;
  }
  if (exhaustionValue) {
    exhaustionValue.textContent = "Exhaustion: " + playerExhaustion;
  }
  if (defenseValue) {
    defenseValue.textContent = "Defense: " + playerDefense;
  }
}

renderPage();
