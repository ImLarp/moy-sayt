const knopka = document.getElementById("knopka");
const skidka = document.getElementById("skidka");
const cvetKnopka = document.getElementById("cvet");

knopka.addEventListener("click", function () {
  skidka.textContent = "Первая неделя бесплатно!";
});
const cveta = ["#dbeafe", "#fde68a", "#d1fae5", "#fbcfe8", "#f4f1ea"];
let nomer = 0;

cvetKnopka.addEventListener("click", function () {
  document.body.style.backgroundColor = cveta[nomer];
  nomer = nomer + 1;
  if (nomer === cveta.length) {
    nomer = 0;
  }
});