//First Player Object
export const PLAYER_ONE = {
  playerUsername: "_Carmela",
  totalScore: 0,
  totalHealth: 20,
  stats: {
    resilience: 60,
    exhaustion: 40,
    defense: 10,
  },
  url: "../../features/character-selection/assets/StitchFace.jpg",

  updateScore(points) {
    this.totalScore += points;
    return this.totalScore;
  },
  loseHealth(amountOfAttack) {
    this.totalHealth -=
      (amountOfAttack * this.stats.exhaustion - this.stats.defense) /
      this.stats.resilience;
    return this.totalHealth;
  },
  gainHealth(healAmount) {
    this.totalHealth +=
      (healAmount / this.stats.exhaustion) * this.stats.resilience;
    return this.totalHealth;
  },
};

//Second Player Object
export const PLAYER_TWO = {
  playerUsername: "_Hello_",
  totalScore: 0,
  totalHealth: 70,
  stats: {
    resilience: 30,
    exhaustion: 50,
    defense: 90,
  },
  url: "../../features/character-selection/assets/MickeyMouse.png",
  updateScore(points) {
    this.totalScore += points;
    return this.totalScore;
  },
  loseHealth(amountOfAttack) {
    this.totalHealth -=
      (amountOfAttack * this.stats.exhaustion - this.stats.defense) /
      this.stats.resilience;
    return this.totalHealth;
  },
  gainHealth(healAmount) {
    this.totalHealth +=
      (healAmount / this.stats.exhaustion) * this.stats.resilience;
    return this.totalHealth;
  },
};
