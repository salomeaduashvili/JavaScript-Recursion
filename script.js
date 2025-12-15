/*
1.ფიბონაჩის მიმდევრობა - დაწერე ფუნქცია, რომელიც იღებს რიცხვს 𝑛 და აბრუნებს ფიბონაჩის
მიმდევრობის მე-n წევრს რეკურსიის გამოყენებით.

1. Fibonacci sequence - Write a function that takes a number 𝑛 and returns the nth term of 
the Fibonacci sequence using recursion.
*/

function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(5));

/*
2.რიცხვების გამრავლება - დაწერე რეკურსიული ფუნქცია, რომელიც იღებს a და b და მათ ერთმანეთზე
ამრავლებს რეკურსიის გამოყენებით (* ოპერატორის გამოყენების გარეშე).

2. Multiplying numbers - Write a recursive function that takes a and b and multiplies them by each 
other using recursion (without using the * operator).
*/

function multiplayer(a, b) {
  if (b === 0) return 0;
  if (b > 0) {
    return a + multiplayer(a, b - 1);
  }
}

console.log(multiplayer(4, 3));

/*
3დაწერე რეკურსიული ფუნქცია, რომელიც ითვლის მასივში რიცხვების ჯამს.,
3Write a recursive function that calculates the sum of numbers in an array.,
*/

function arrSum(arr) {
  if (arr.length === 0) {
    return 0;
  } else {
    return arr.pop() + arrSum(arr);
  }
}

console.log(arrSum([10, 20, 30, 40]));

/*
4.დაწერე ფუნქცია, რომელიც რეკურსიის გამოყენებით პრინტავს პირამიდას სიმაღლის მიხედვით.
,მაგალითად: 𝑛 = 3

4. Write a function that prints the pyramid by height using recursion.
,for example: 𝑛 = 3
*/

function Pyramid(n) {
  if (n === 0) {
    return 0;
  } else {
    Pyramid(n - 1);
    console.log("#".repeat(n));
  }
}

Pyramid(3);

/*
5 დაწერე რეკურსიული ფუნქცია, რომელიც ამოწმებს, არის თუ არა სიტყვა პალინდრომი.,
5 Write a recursive function that checks whether a word is a palindrome.,
*/

function palindrom(string) {
  if (string.length <= 1) {
    return true;
  }
  if (string[0] !== string[string.length - 1]) {
    return false;
  } else {
    let check = string.slice(1, string.length - 1);
    return palindrom(check);
  }
}

let word = "level";
console.log(palindrom(word));

/* 
6 დაწერე რეკურსიული ფუნქცია, რომელიც ითვლის რიცხვის n-ის ფაქტორიალს.,
6 Write a recursive function that calculates the factorial of a number n.,
*/
function factorial(n) {
  if (n === 0) {
    return 1;
  } else return n * factorial(n - 1);
}

console.log(factorial(7));

/*
7 დაწერე რეკურსიული ფუნქცია, რომელიც ადგენს ლუწია თუ კენტი რიცხვი
7 Write a recursive function that determines whether a number is even or odd.
*/

function oddOrEven(number) {
  if (number === 0) {
    return true;
  }
  if (number === 1) {
    return false;
  }
  return oddOrEven(number - 2);
}

console.log(oddOrEven(12));
