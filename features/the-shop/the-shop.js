import { ITEMS } from "../../constants/items.js"; //Importing the items

//Creating the entire product section
ITEMS.forEach((item) => {
  const product = $("<section>").addClass("product").html(`
    <div class="desc">
        <h2 class="name">${item.title}</h2>
        <h3 class="category">${item.category}</h3>
        <p class="copy">${item.description}</p>
        <p class="rating">Rate: ${item.rating.rate}
       </br> Rate Count:${item.rating.count}
        </p>
    </div>

    <div class="image-wrap">
        <div class="image-box"> 
        <img data-src="${item.image}" alt="${item.title}"> </div>
    </div>

    <div class="meta">
        <div class="price">${item.price}</div>
        <div class="stars-row">
        <div class="stars">
            <span class="star"> ★ </span>
            <span class="star"> ★ </span>
            <span class="star"> ★ </span>
            <span class="star"> ☆ </span>
            <span class="star"> ☆ </span>
        </div>
        <button class="purchase">PURCHASE ME!</button>
    </div>`);
  $("#mainFeed").append(product);
});

//Array that holds the threshold options
const options = {
  threshold: [0, 0.01, 0.25, 0.75, 1],
};

//Observer logic
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    //If observing the images only
    if (entry.target.tagName === "IMG") {
      //Remove the not loaded class when the intersection ratio is 0.01 or greater
      if (entry.intersectionRatio >= 0.01) {
        //Following demo notes
        const dataSrc = $(entry.target).data("src");
        $(entry.target).attr("src", dataSrc).removeClass("notLoaded");
        observer.unobserve(entry.target);
      }
    }

    //If observing the products
    if (entry.target.className === "product") {
      //Load the products when intersection ratio is 0.25 or greater
      if (entry.intersectionRatio >= 0.25 && entry.intersectionRatio < 0.75) {
        $(entry.target).addClass("loaded");
      } else {
        $(entry.target).removeClass("loaded");
      }
    }
  });
}, options);

//Grabbing important elements
const images = $("#mainFeed img");
const product = $("#mainFeed .product");

//Putting an observer for each element
images.each(function () {
  observer.observe(this);
});

product.each(function () {
  observer.observe(this);
});

//Alert on purchase me button
$(".purchase ").click(() => {
  alert("Thank you for purchasing this item! 😊");
});

//Alert on scrolling time button
$(".scrolling").click(() => {
  alert("Let's get scrolling my friends! 😉");
});

//Go Back Button:
// To go back to Main Menu
$("#previous-page").on("click", () => {
  window.history.back();
});
