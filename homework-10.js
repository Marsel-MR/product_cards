import { productCards } from "./product-cards.js";

//template//
const cardTemplate = document.getElementById ('card-template');
const cardList = document.querySelector(".products")

productCards.forEach(productCard => {
  const productCardClone = cardTemplate.content.cloneNode(true);
  productCardClone.querySelector ('.card__name').textContent = productCard.name;
  productCardClone.querySelector ('.card__category').textContent = productCard.category;
  productCardClone.querySelector ('.card__description').textContent = productCard.description;
  productCardClone.querySelector ('.compound__name').textContent = 'Состав:'
  const compound__list = productCardClone.querySelector ('.compound__list');
    productCard.compound.split(";").forEach(item => {
      const li = document.createElement ("li");
      li.textContent = item.trim();
      compound__list.appendChild(li);
    });
  productCardClone.querySelector ('.price-number').textContent = `${productCard.price} ₽`;
  cardList.appendChild (productCardClone);
})



//Используя метод .reduce(), получить массив объектов, где ключем является название продукта, а значением - его описание//
const reducedProductCards = productCards.reduce ((acc, productCard)=> {
acc.push ({
  [productCard.name]:productCard.description
});
return acc
}, []);

console.log (reducedProductCards)



//задание 5 со зведочкой//
    function getCardCount() {
      const numberOfCards = prompt("Сколько карточек отобразить?")
      if (numberOfCards >= 1 && numberOfCards <= 5) {
        return Number(numberOfCards);
      }
      return 0;
    }

    function renderCards(productCards) {
      const numberOfCards = getCardCount()

      const cardTemplate = document.getElementById('card-template');
      const cardList = document.querySelector('.products');
      for (let i = 0; i < numberOfCards; i++) {
        const productCard = productCards[i];
        const productCardClone = cardTemplate.content.cloneNode(true);
        productCardClone.querySelector('.card__name').textContent = productCard.name;
        productCardClone.querySelector('.card__category').textContent = productCard.category;
        productCardClone.querySelector('.card__description').textContent = productCard.description;
        productCardClone.querySelector('.compound__name').textContent = 'Состав:'
        const compound__list = productCardClone.querySelector('.compound__list');
        productCard.compound.split(";").forEach(item => {
          const li = document.createElement("li");
          li.textContent = item.trim();
          compound__list.appendChild(li);
        });
        productCardClone.querySelector('.price-number').textContent = `${productCard.price} ₽`;
        cardList.appendChild(productCardClone);
      }
    }
      
    window.onload = function () {
      renderCards(productCards);
    };
