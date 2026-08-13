//массив чисел от 1 до 10//
const numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const newArray = numbersArray.filter(num => num > 5);
console.log (newArray)

//массив строк//
const cars = ['Ford', 'Toyota', 'Nissan', 'Mazda'];
const toyotaCars = cars.find (car => car === 'Toyota');
console.log (toyotaCars)

//функция с изменением порядка массивов//
function reverseNumbers (newArray) {
  return [...newArray].reverse ()
}
console.log (reverseNumbers([1,2,3,4,5]))

function reverseCars (cars) {
  return [...cars].reverse ()
}
console.log (reverseCars(['Ford', 'Toyota', 'Nissan', 'Mazda']))


import { comments } from "./comment.js";

//комментарии с .com//
const commentsWithDotCom = comments.filter (comment => comment.email.includes(".com"));
console.log (commentsWithDotCom)

//смена id//
const changedId = comments.map (comment => ({
...comment,
postId: comment.id <=5 ? 2 : 1
}))
console.log (changedId) 

//оставляем только id и имя//
const commentsShortened = comments.map (comment =>{
  const {id, name, ...rest} = comment;
return {id, name};
})
console.log (commentsShortened)  

//добавляем свойство isInvalid//
const commentsInvalid = structuredClone(comments).map (commentInvalid => ({
  ...commentInvalid,
isInvalid: commentInvalid.body.length > 180 ? true : false
}))
console.log (commentsInvalid)



//метод reduce//
const emailsArrayWithReduce = comments.reduce ((acc, comment) => {
  acc.push(comment.email);
    return acc;
}, []);
console.log (emailsArrayWithReduce) 

//то же, только с map//
const firstArrayWithEmailsMap = comments.map (comment => comment.email)
console.log (firstArrayWithEmailsMap) 

//toString и join//
const secondArrayWithEmailsMap = comments.map (comment => comment.email);
const emailsArrayWithJoin = secondArrayWithEmailsMap.join (" | ")
console.log (emailsArrayWithJoin)