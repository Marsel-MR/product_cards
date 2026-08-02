const x = "city";
const y = "temperature"
function getTempFromCity (x, y) {
  console.log(`Сейчас в ${x} температура — ${y} градусов по Цельсию`)
}
getTempFromCity('Казань','+34')


const LIGHT_SPEED = 300000; //измеряется в км/с
function checkSpeed (speed) {
  if (speed > LIGHT_SPEED) {
    console.log ('Сверхсветовая скорость') 
  } else if (speed === LIGHT_SPEED) {
    console.log ('Скорость света')
  } else if (speed < LIGHT_SPEED) {
    console.log ('Субсветовая скорость')
  }}
  checkSpeed (550000) 

  
  const cheese = "Пармезан"
  const price = 550
  function currentBudget (budget) {
    if (budget >= price) {
      console.log (cheese + " приобретён. Спасибо за покупку!")
    }  else if  (budget < price) {
      const remainder = price - budget;
      console.log ("Вам не хватает " + remainder + "$, пополните баланс")
    }
  }
  currentBudget (550)


  const sleepingHours = 6;
  const cheesecake = "eaten";
  const previousDay = "hard";
  function checkMood(hours, cake, day) {
  if (hours > 6 && cake === "eaten" && day !== "hard") {
    console.log("My mood is good");
  } else if (hours <= 6 && cake !== "eaten" && day === "hard") {
    console.log("My mood is not good");
  } else if (hours <= 6 && cake === "eaten" && day === "hard") {
    console.log("Just give me a pillow");
  } else if (hours > 6 && cake !== "eaten" && day === "hard") {
    console.log("Where is my cake???");
  }
}
checkMood (sleepingHours, cheesecake, previousDay)