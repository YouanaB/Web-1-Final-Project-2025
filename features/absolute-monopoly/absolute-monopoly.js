//Game Logic

//Grabbing all important buttons for game logic
const makeItemButton = document.querySelector(".make-button");
const decreaseButton = document.querySelector(".price-button-decrease");
const increaseButton = document.querySelector(".price-button-increase");
const inkButton = document.querySelector(".purchase-button-raw");
const packageButton = document.querySelector(".purchase-button-factories");

// Declaring game variables:
let pens = 0; //equivalent to paperclips
let funds = 0;
let inventory = 0;
let inks = 1000; //equivalent to wires/raw material
let demand = 32;
let pricePerPen = 0.25;
let penPerSecond = 0;
let inkPrice = 23;
let numberOfPackages = 0; //equivalent to factories
let priceOfPackages = 50;
const REDUCE_INK_COST = 5;

//Function that makes the pens
function makePens() {
  const initialFunds = funds;
  //If there is enough inks (raw material), produce/make pens
  if (inks > 0) {
    //Removing one unit of ink
    inks = inks - 1;
    //Making one pen
    pens = pens + 1;
    inventory = inventory + 1;
  }
  //Setting the cost by reducing it by a constant (5) after the first pen
  if (pens === 1) {
    if (inkPrice > REDUCE_INK_COST) {
      inkPrice = inkPrice - REDUCE_INK_COST;
    }
    npcMessages("Congrats! You have just made your first pen!");
  }

  if (pens === 5) {
    npcMessages("Great! You have just made 5 pens!");
  }
  //If there is demand, instant sale occurs
  if (demand > 0 && inventory > 0) {
    //When that happens, remove one pen from inventory
    inventory = inventory - 1;
    //Add money from the sale
    funds = funds + pricePerPen;

    //For NPC messages
    if (initialFunds < pricePerPen && funds >= pricePerPen) {
      npcMessages("Congrats! You just made your first sale!");
    }
  } else {
    npcMessages("Oh no! You are already out of ink!");
  }

  //Returning all those values
  return { funds, inks, inkPrice, pens, inventory };
}

//Function used to when increasing the price, the demand goes down
function increasePrice() {
  //Updating the price by adding 1 cent
  pricePerPen = pricePerPen + 0.01;

  //If the price raises more than it's normal level, it would only reduce the demand
  if (pricePerPen > 0.25 && demand > 0) {
    demand = demand - 1;
  }

  //For NPC messages
  if (demand === 0) {
    npcMessages("Oh no! You are out of business!");
  }
}

//Function used to when decreasing the price, the demand goes up
function decreasePrice() {
  if (pricePerPen > 0.01) {
    //Lowering the price by only 1 cent
    pricePerPen = pricePerPen - 0.01;
  }

  //If there is a price decrease, then we would increase public demand
  if (demand < 100) {
    demand = demand + 1;
  }
}

//Function used to purchase the packages (factories)
function getPackages() {
  //When the user buys a package (factory), then the funds go down and the production goes up
  //If the available funds is bigger or equal to the price set for the packages
  if (funds >= priceOfPackages) {
    //Then, the funds will be subtracted from the package price ( paying for the package)
    funds = funds - priceOfPackages;
    //The number of packages goes up
    numberOfPackages = numberOfPackages + 1;
    //Each package adds 1 per tick (pen per second)
    penPerSecond = penPerSecond + 1;

    //For NPC messages
    if (numberOfPackages === 1) {
      npcMessages("Wow!You have just made your first package!");
    } else {
      npcMessages("Oh no! It seems that you are out of money to buy package!");
    }
  }
}

//Function to run the packages (factories)
function runPackages() {
  //Producing up to the amount of pens and it would stop if there is no more ink
  for (i = 0; i < penPerSecond && inks; i++) {
    makePens(); //Calling the makePens function to make more pens
  }
}

//NPC Dialog Box
const npcDialog = document.querySelector(".npc-speech");

function npcMessages(dialog) {
  if (npcDialog) {
    npcDialog.textContent = dialog;
  }
}

//Updating the HTML Text
const fundsText = document.querySelector(".text-mono.funds-text");
const inventoryText = document.querySelector(".text-mono.inventory-text");
const demandText = document.querySelector(".text-mono.demand-text");
const itemsPerSecondText = document.querySelector(
  ".text-mono.itemspersec-text"
);
const rawText = document.querySelector(".text-mono.raw-text");
const factoriesText = document.querySelector(".text-mono.factories-text");

//Using if statements to change the HTML when the user clicks on a button
if (makeItemButton) {
  makeItemButton.addEventListener("click", () => {
    makePens();
    if (fundsText) {
      fundsText.textContent = `$${funds}`;
    }
    if (inventoryText) {
      inventoryText.textContent = inventory;
    }
    if (demandText) {
      demandText.textContent = demand + "%";
    }
  });
}

if (increaseButton) {
  increaseButton.addEventListener("click", () => {
    increasePrice();

    if (demandText) {
      demandText.textContent = demand + "%";
    }
    if (fundsText) {
      fundsText.textContent = `$${funds}`;
    }
  });
}

if (decreaseButton) {
  decreaseButton.addEventListener("click", () => {
    decreasePrice();

    if (demandText) {
      demandText.textContent = demand + "%";
    }
    if (fundsText) {
      fundsText.textContent = `$${funds}`;
    }
  });
}

if (inkButton) {
  inkButton.addEventListener("click", () => {
    if (rawText) {
      rawText.textContent = inks;
    }

    if (fundsText) {
      fundsText.textContent = `$${funds}`;
    }
  });
}

if (packageButton) {
  packageButton.addEventListener("click", () => {
    getPackages();

    if (factoriesText) {
      factoriesText.textContent = numberOfPackages;
    }

    if (itemsPerSecondText) {
      itemsPerSecondText.textContent = penPerSecond;
    }

    if (fundsText) {
      fundsText.textContent = `$${funds}`;
    }
  });
}

//Go Back Button:
// To go back to Main Menu
$("#previous-page").on("click", () => {
  window.history.back();
});

