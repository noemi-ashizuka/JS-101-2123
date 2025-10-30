// ///////////////////////////////
// THE 3 BASICS OF A NEW LANGUAGE
// //////////////////////////////

// 1. The docs:
// MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions 
// W3 school: https://www.w3schools.com/js/


// 2. How to run JS?
// type node in the teerminal for an 'irb' style console
// use replit online
// node filename.js



// 3. How to print?
// console.log("hello");



// //////////////////
// RUBY VS JAVASCRIPT
// //////////////////

// 1. variables and the lower camel case

// first_name = "Ty" RUBY
const firstName = "Ty"
// firstName = "Tyrhen" cannot reassign a const
let age = 18
age += 1
// console.log(age);

// old way: var



// 2. interpolation
// "Hello #{first_name}."

// console.log(`Hello ${firstName}!`);


// 3. no float/integer
// console.log(typeof(55));
// console.log(typeof(55.60));



// 4. how toString/parseInt works
// Note: toString (or any functions/methods) doesn’t work without ()
// const number = 55
// console.log(number.toString());
// console.log(typeof(number.toString()));
console.log(parseInt("24", 10));

parseInt("24", 10)


// Base10 Binary
// 0      0
// 1      1
// 2      10
// 3      11
// 4      100
// 5      101



// 5. delete element in an array with splice
const students = [
  "Haruna",
  "Matt",
  "Fan",
  "Lorenzo"
];

// students.splice(1, 1); // (index, how many elements to delete)
// students.splice(0, 2); // (index, how many elements to delete)

// console.log(students[-1]); // - 1 doesn't work
// students[-1]

// 6. iterate over an array

// students.forEach((student) => {
//   console.log(`${student} is amazing!`); 
// });



// 7. join() returns adds commas
// [1, 2, 3].join() // -> '1,2,3'
// [1, 2, 3].join("") // -> '123'
// [1, 2, 3].join(" ") // -> '1 2 3'
// [1, 2, 3].join("~") // -> '1~2~3'



// 8. object, the magic dot!
// called hash ruby

const student = {
  firstName: "Sam",
  age: 12
  // "1": "first"
}

// ruby only: {
//   "first name" => "Sam"
// }

// student[:firstName] NO SYMBOLS IN JS
console.log(student["firstName"]);
console.log(student.firstName);
// console.log(student.1); // numbers don't work
console.log(student["1"]);

// student = []

// anotherStudent = {} // NOT OKAY for CONST



// 9. === VS == and if statement
// sameness in JS: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness

// const age = 17

// if (age >= 18) {
//   console.log("You can vote");  
// } else if (age === 17) {
//   console.log("You can't vote yet, but you will soon"); 
// } else {
//   console.log("You can't vote");  
// }


// 10. the JS falsies:

false
""
0
null
undefined
NaN



// 11. JS arrow functions () => {}

// methods in ruby
// def name_if_method(parameters)
// end

// const square = (num) => {
//   return num * num
// };

// square(24) -> calling a function

// inline fuction

const square = num =>  num * num;

console.log(square(24));


// old way to make functions

function sayHi(name) {
  return `Hi, ${name}!`;
}

