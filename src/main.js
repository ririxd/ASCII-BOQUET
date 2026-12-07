const popBlooms = document.querySelector('.pop-blooms');
const bloomButtons = document.querySelectorAll('.sticker');
const nicoleButton = document.querySelector('.last-name');
const sydneyButton = document.querySelector('.first-name');
const sideBouquet = document.querySelector('.side-bouquet');
const groundFlowers = document.querySelector('.ground-flowers');
let resetTimer;
let flowersTimer;
let hideTimer;
let pressTimer;
let bouquetTimer;
let bouquetHideTimer;
let sydneyPressTimer;

function popAroundNicole() {
  window.clearTimeout(resetTimer);
  popBlooms.classList.remove('is-active');
  void popBlooms.offsetWidth;
  popBlooms.classList.add('is-active');
  resetTimer = window.setTimeout(() => {
    popBlooms.classList.remove('is-active');
  }, 1200);
}

bloomButtons.forEach(button => button.addEventListener('click', popAroundNicole));

function popFlowers() {
  window.clearTimeout(flowersTimer);
  window.clearTimeout(hideTimer);
  window.clearTimeout(pressTimer);
  nicoleButton.classList.remove('is-pressed');
  groundFlowers.classList.remove('is-visible');
  groundFlowers.classList.remove('is-hiding');
  void groundFlowers.offsetWidth;
  nicoleButton.classList.add('is-pressed');
  groundFlowers.classList.add('is-visible');
  popAroundNicole();

  pressTimer = window.setTimeout(() => {
    nicoleButton.classList.remove('is-pressed');
  }, 560);
  flowersTimer = window.setTimeout(() => {
    groundFlowers.classList.remove('is-visible');
    groundFlowers.classList.add('is-hiding');
    hideTimer = window.setTimeout(() => {
      groundFlowers.classList.remove('is-hiding');
    }, 1000);
  }, 1800);
}

nicoleButton.addEventListener('click', popFlowers);

function popSideBouquet() {
  window.clearTimeout(bouquetTimer);
  window.clearTimeout(bouquetHideTimer);
  window.clearTimeout(sydneyPressTimer);
  sydneyButton.classList.remove('is-pressed');
  sideBouquet.classList.remove('is-visible');
  sideBouquet.classList.remove('is-hiding');
  void sideBouquet.offsetWidth;
  sydneyButton.classList.add('is-pressed');
  sideBouquet.classList.add('is-visible');

  sydneyPressTimer = window.setTimeout(() => {
    sydneyButton.classList.remove('is-pressed');
  }, 560);
  bouquetTimer = window.setTimeout(() => {
    sideBouquet.classList.remove('is-visible');
    sideBouquet.classList.add('is-hiding');
    bouquetHideTimer = window.setTimeout(() => {
      sideBouquet.classList.remove('is-hiding');
    }, 700);
  }, 1800);
}

sydneyButton.addEventListener('click', popSideBouquet);
