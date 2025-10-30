console.log("Hello from application.js!");

// ////////
// Select DOM elements
// ////////

// document.querySelector(CSS_SELECTOR)

// document.querySelector("h2");

// with its ID (Lorenzo's photo)
const lorenzo = document.querySelector("#lorenzo");



// with its tag type (group number)

const title = document.querySelector("h2");




// with its class (group)

const group = document.querySelector(".group");




// by nest selection (the ul inside of the group)
const list = document.querySelector(".group ul");


// select multiple elements (all the cards)
const cards = document.querySelectorAll(".card");
// returns a nodelist, which similar to an array

// console.log(cards[1]);






// 1. Step 1 select elements you need from the page document.querySelector(css selector)



// ////////
// Modify the DOM
// ////////

// Add an HTML element (add Dan to the yokohama team)
/* <li>
  <img id="dan" src="https://d26jy9fbi4q9wx.cloudfront.net/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBdzZLQkE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--193425d429fc8f3994d4c49f5e909c5126068afb/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaDdCem9MWm05eWJXRjBTU0lKU2xCRlJ3WTZCa1ZVT2hOeVpYTnBlbVZmZEc5ZlptbHNiRnNJYVFISWFRSElld1k2Q1dOeWIzQTZEbUYwZEdWdWRHbHZiZz09IiwiZXhwIjpudWxsLCJwdXIiOiJ2YXJpYXRpb24ifX0=--c1ef12f4b4a301a4d301848fb027c3aaf2b50191/IMG_6588_2.JPEG" alt="">
  <p>Dan Travin</p>
</li> */

const yokoTeam = document.querySelector("#yoko ul");
console.log(yokoTeam);

yokoTeam.insertAdjacentHTML("beforeend", `<li>
  <img id="dan" src="https://d26jy9fbi4q9wx.cloudfront.net/rails/active_storage/representations/proxy/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBBdzZLQkE9PSIsImV4cCI6bnVsbCwicHVyIjoiYmxvYl9pZCJ9fQ==--193425d429fc8f3994d4c49f5e909c5126068afb/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaDdCem9MWm05eWJXRjBTU0lKU2xCRlJ3WTZCa1ZVT2hOeVpYTnBlbVZmZEc5ZlptbHNiRnNJYVFISWFRSElld1k2Q1dOeWIzQTZEbUYwZEdWdWRHbHZiZz09IiwiZXhwIjpudWxsLCJwdXIiOiJ2YXJpYXRpb24ifX0=--c1ef12f4b4a301a4d301848fb027c3aaf2b50191/IMG_6588_2.JPEG" alt="">
  <p>Dan Travin</p>
</li>`);





// Change the element style (group background to green)
// Careful! background-color => backgroundColor

// const group = document.querySelector(".group"); we selected gorup above
group.style.backgroundColor = "green";
group.style.fontSize = "24px";

// Add a class to the element (add text-white to group)
// Careful! no DOT for classList

group.classList.add("text-white");



// Remove it

// group.classList.remove("text-white");
// group.classList.toggle("text-white");





// Read/Write for inputs (change the value in the email input)
const email = document.querySelector("#email");
// email.innerText doesn't work
// email.value -> 'doug@lewagon.org'
email.value = "noemi@gmail.com"



// Read/Write the (inner) text and HTML content (Yokohama FC ⚽️ title)

const yokoTitle = yoko.querySelector("h3");
console.log(yokoTitle);
console.log(yokoTitle.innerText);
console.log(yokoTitle.innerHTML);

yokoTitle.innerText = "Hello batch 2123"
yokoTitle.innerHTML = "Hello <strong>batch 2123</strong>"
