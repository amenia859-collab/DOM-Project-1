// Select elements that will be modified
var plus = document.getElementsByClassName("fas fa-plus-circle");
var minus = document.getElementsByClassName("fas fa-minus-circle");
var trash = document.getElementsByClassName("fas fa-trash-alt");
var heart = document.getElementsByClassName("fas fa-heart");
var quantity = document.getElementsByClassName("quantity");
var unitPrice = document.getElementsByClassName("unit-price");
var total = document.querySelector(".total");

// Updates the plus botton
for (let i = 0; i < plus.length; i++) {
  plus[i].addEventListener("click", function () {
    quantity[i].innerHTML = Number(quantity[i].innerHTML) + 1;
    total.innerHTML = Number(unitPrice[i].innerHTML) + Number(total.innerHTML);
  });
}
// Updates the minus botton
for (let i = 0; i < plus.length; i++) {
  minus[i].addEventListener("click", function () {
    if (quantity[i].innerHTML > 0) {
      quantity[i].innerHTML = Number(quantity[i].innerHTML) - 1;
    }
    total.innerHTML = Number(total.innerHTML) - Number(unitPrice[i].innerHTML);
  });
}

// Updates the heart botton
for (let btn of heart) {
  btn.addEventListener("click", function () {
    btn.classList.toggle("liked");
  });
}

// Updates the trash botton
for (let deletebtn of trash) {
  deletebtn.addEventListener("click", function () {
    deletebtn.parentElement.parentElement.parentElement.parentElement.remove();
  });
}
