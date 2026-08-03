//3. объект с моими данными//
const user = {
name: 'Marsel',
age:25,
mail: 'firestone24855@gmail.com',
job: 'teacher',
country: 'Russia',
city: 'Kazan',
relationship: 'married'
}

//4.объект с данными об автомобиле//
const car = {
  brand:'Lada',
  model: 'Granta',
  yearOfManufacture: '2019',
  color: 'brown',
  transmissionType: 'mechanic',
    owner: user
}

//5.функция с "максимальной скоростью"//
function checkMaxSpeed (maxSpeed) {
  if (!maxSpeed) {
    maxSpeed = 167;
  } 
  return maxSpeed;
}

car.maxSpeed = checkMaxSpeed (car.maxSpeed)
console.log (car) 


//6.функция с двумя аргументами//
function checkLocation(user, city) {
  console.log (user[city]);
}
checkLocation (user,'city')


//7. массив из продуктов//
const products = [
  'bread',
  'milk', 
  'cheese', 
  'apple', 
  'curd'
]


//8. массив из объектов про книгу//
const books = [
  {name: 'Снаряжение терпеливых' , yearOfPublication: '14 век' , coverColor: 'чёрная', genre: 'религиозная литература'},
  {name: 'Три основы' , yearOfPublication:'18 век' , coverColor: 'белая', genre: 'религиозная литература'},
  {name: 'Четыре правила' , yearOfPublication:'18 век', coverColor: 'белая', genre: 'религиозная литература'}]
books.push({name: 'сахих аль-Бухари' , yearOfPublication:'232 год по хиджре', coverColor: 'синяя', genre: 'религиозная литература'})
console.log (books)


//9. 2 массива - автомобили Ford и автомобили Volvo//
const fordCars = [
  {model: 'Mustang 1st generation', yearOfManufacture: 1964, price: '2500$'},
  {model: 'Mustang GT', yearOfManufacture: 2005, price: '6000$'},
  {model: 'Mustang Mach-E', yearOfManufacture: 2026, price: '42000$'}
]

const volvoCars = [
  {model: 'P1800', yearOfManufacture: 1961, price: '4000€'},
  {model: 'XC90', yearOfManufacture: 2002, price: '35000€'},
  {model: 'EX90', yearOfManufacture: 2026, price: '83000€'}
]

const fordAndVolvo = [...fordCars,...volvoCars]
console.log(fordAndVolvo)


//10.массив с использованием map//
const rarity = fordAndVolvo.map(car => {
if (car.yearOfManufacture < 2000) {
  return {
    ...car,
  isRare: true,
  }
} else {
  return {
    ...car,
  isRare: false
}
}});
console.log (rarity)