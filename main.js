//перекрашивание всех карточек//
const productCards = document.querySelectorAll('.card');
const changeColorAllCardsButton = document.querySelector ('#change-color-all-cards-button');
const greenColorHash = '#00FF00';

changeColorAllCardsButton.addEventListener('click', () => {
  productCards.forEach ((card) => card.style.backgroundColor = greenColorHash)
}) 


//перекрашивание одной карточки//
const productCard = document.querySelector('.card');
const changeColorOneCardButton = document.querySelector ('#change-color-card-button');

changeColorOneCardButton.addEventListener('click', () => {
  productCard.style.backgroundColor = greenColorHash
}) 


//открытие google.com
document.addEventListener('DOMContentLoaded', () => {
  const openGoogleButton = document.querySelector('#open-google-button');
  
  if (openGoogleButton) {
    function openGoogle() {
      const answer = confirm('Вы действительно хотите открыть Google?');
      if (answer) {
        window.open('https://google.com');
      }
    }
    
    openGoogleButton.addEventListener('click', openGoogle);
  } else {
    return;
  }
});


//выводит консоль лог//
const outputLogButton = document.querySelector('#output-console-log');
outputLogButton.addEventListener('click', () => outputConsoleLog ('ДЗ№6'));
function outputConsoleLog (message) {
  console.log (message);
}

/*выводит alert
const outputLogButton = document.querySelector('#output-console-log');
outputLogButton.addEventListener('click', () => outputConsoleLog ('ДЗ№6'));
function outputConsoleLog (message) {
  alert ('11')
  console.log (message);
}
  */

//выводит заголовок в консоль//
const catalogTitle = document.querySelector('.catalog__title');
catalogTitle.addEventListener('mouseover', () =>  {
  console.log (catalogTitle.textContent);
})


//меняет цвет кнопки//
const buttonChangesColor = document.querySelector ('.change-color-of-button');
buttonChangesColor.addEventListener('click', () => {
buttonChangesColor.classList.toggle('change-color-of-button-active');
})