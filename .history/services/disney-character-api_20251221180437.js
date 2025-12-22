"use strict";

export async function fetchDisneyCharactersImages(name) {
  try {
    const response = await fetch(`https://api.disneyapi.dev/character/${name}`);
    if (!response.ok) {
      throw new Error("Enable to fetch from API", response);
    }
    const res = await response.json();
    return res;
  } catch (error) {
    console.error(error);
  }
}
