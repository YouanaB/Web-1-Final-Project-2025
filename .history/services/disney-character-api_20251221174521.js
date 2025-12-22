"use strict";

export async function fetchDisneyCharactersImages(imageURl) {
  try {
    const response = await fetch(
      `https://api.disneyapi.dev/character/${imageURl}`
    );
    if (!response.ok) {
      throw new Error("Enable to fetch from API", response);
    }
    const res = await response.json();
    return res;
  } catch (error) {
    console.error(error);
  }
}
