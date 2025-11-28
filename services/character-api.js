"use strict";
// fetchCharacters Function
export async function fetchCharacters(name) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) {
      throw new Error("Enable to fetch from API", response);
    }
    const res = await response.json();
    return res;
  } catch (error) {
    console.error(error);
  }
}
