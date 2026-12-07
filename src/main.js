const popBlooms = document.querySelector('.pop-blooms');
const bloomButtons = document.querySelectorAll('.sticker');
let resetTimer;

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
