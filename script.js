let offerBox = document.getElementById("offerBox");
let closeBtn = document.getElementById("closeBtn");

closeBtn.addEventListener("click", function () {
  offerBox.style.display = "none";

  setTimeout(function () {
    offerBox.style.display = "block";
  }, 5000); // 5 seconds
});





// SEARCH FUNCTION

let searchInput = document.getElementById("search");
let products = document.querySelectorAll(".product");

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    products.forEach(product => {

        let name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});