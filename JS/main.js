//Напиши всі можливі варіанти створення функцій.

/*Function Declaration
Function Expression
Arrow Function (стрелочная)*/

//Створи функцію, яка буде виводити кількість переданих їй аргументів.

function countArgs(...args) {
  return args.length;
}

console.log(countArgs(1, 2, 3, 4));

/*Напиши функцію, яка приймає 2 числа і повертає :
-1, якщо перше число менше, ніж друге;
1 - якщо перше число більше, ніж друге;
0 - якщо числа рівні.*/

function GetNumber(num1, num2) {
  if (num1 < num2) {
    return -1;
  }
  else if (num1 > num2) {
    return 1;
  } else {
    return 0;
  }
}

let num1 = +prompt('Введіть перше число');
let num2 = +prompt('Введіть друге число');

alert(GetNumber(num1, num2));

//Напиши функцію, яка обчислює факторіал переданого їй числа. 

function Factorial(number) {
  let result = 1;
  for (let i = number; i > 1; i--) {
    result *= i;
  }
  return result;
}

let number = +prompt('Введіть число для обчислення його факторіалу!');

alert(Factorial(number));


//Напиши функцію, яка приймає три окремі цифри і перетворює їх в одне число. Наприклад: цифри 1, 4, 9 перетворяться в число 149.

function SumNumber(number1, number2, number3) {
  let result = Number(`${number1}${number2}${number3}`);
  return result;
}

let number1 = prompt('Введіть перше число:');
let number2 = prompt('Введіть друге число:');
let number3 = prompt('Введіть третє число:');


// через математику
/*alert(SumNumber(number1, number2, number3));

function SumNumber(number1, number2, number3) {
  return number1 * 100 + number2 * 10 + number3;
}

let number1 = +prompt('Введіть перше число:');
let number2 = +prompt('Введіть друге число:');
let number3 = +prompt('Введіть третє число:');

alert(SumNumber(number1, number2, number3));*/

/*Напиши функцію, яка приймає довжину і ширину прямокутника
 і обчислює його площу. Якщо в функцію передали 1 параметр, то вона обчислює площу квадрата.*/

function SquareRectangle(length, width) {
  if (width === undefined) {
    return length * length;
  }

  return length * width;
}

let lengthInput = prompt('Введіть довжину (можна залишити пустим):');
let widthInput = prompt('Введіть ширину (можна залишити пустим):');


if (
  (lengthInput === null || lengthInput.trim() === "") &&
  (widthInput === null || widthInput.trim() === "")
) {
  alert("Ви нічого не ввели");
}

else if (widthInput === null || widthInput.trim() === "") {
  let length = +lengthInput;
  alert(`Площа квадрата: ${SquareRectangle(length)}`);
}

else if (lengthInput === null || lengthInput.trim() === "") {
  let width = +widthInput;
  alert(`Площа квадрата: ${SquareRectangle(width)}`);
}
else {
  let length = +lengthInput;
  let width = +widthInput;

  alert(`Площа прямокутника: ${SquareRectangle(length, width)}`);
}


/*Напиши функцію, яка перевіряє, чи є передане їй число “досконалим числом”. 
Досконале число - це число, яке дорівнює сумі всіх своїх дільників.*/

function checkPerfectNumber(UserInputNumber) {
  let sum = 0;
  for (let i = 1; i < UserInputNumber; i++) {
    if (UserInputNumber % i == 0) {
      sum += i;
    }
  }
  return sum === UserInputNumber;
}

let UserInputNumber = +prompt("Введіть число:");

if (checkPerfectNumber(UserInputNumber)) {
  alert("Це досконале число");
} else {
  alert("Це НЕ досконале число");
}


/*Напиши функцію, яка приймає мінімальне і максимальне значення для діапазону, 
і виводить тільки ті числа з діапазону, які є досконалими. Використовуй написану 
раніше функцію, щоб дізнатися, чи є це число досконалим.*/


function getPerfectNumber(min, max) {
  let PerfectNumberArray = [];

  for (let i = min; i <= max; i++) {
    if (checkPerfectNumber(i)) {
      PerfectNumberArray.push(i);
    }
  }
  return PerfectNumberArray;
}

let min = +prompt('Введіть мінімальне число діапазону');
let max = +prompt('Введіть максимальне число діапазону');
let result = getPerfectNumber(min, max);

alert(`Досконалі числа: ${result}`);