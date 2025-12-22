"use strict";

export async function fetchDisneyCharacters(name) {
  try {
    const response = await fetch(`https://api.disneyapi.dev/character/${name}`);
  } catch {}
}
