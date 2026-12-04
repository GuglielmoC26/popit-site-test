const burger = document.querySelector('.header__burger');
const menu = document.querySelector('.menu');

function setMenu(isOpen) {
  burger.classList.toggle('header__burger--open', isOpen);
  menu.classList.toggle('menu--open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

burger.addEventListener('click', () => {
  setMenu(!menu.classList.contains('menu--open'));
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('.menu__link')) setMenu(false);
});
