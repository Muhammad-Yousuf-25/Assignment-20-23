// a. Counting
console.log("a. Counting:");
let count = "";
for (let i = 1; i <= 15; i++) {
    count += i + ", ";
}
console.log(count);

// b. Reverse Counting
console.log("b. Reverse Counting:");
let reverse = "";
for (let i = 10; i >= 1; i--) {
    reverse += i + ", ";
}
console.log(reverse);

// c. Even Numbers
console.log("c. Even:");
let even = "";
for (let i = 0; i <= 20; i += 2) {
    even += i + ", ";
}
console.log(even);

// d. Odd Numbers
console.log("d. Odd:");
let odd = "";
for (let i = 1; i <= 19; i += 2) {
    odd += i + ", ";
}
console.log(odd);

// e. Series
console.log("e. Series:");
let series = "";
for (let i = 2; i <= 20; i += 2) {
    series += i + "k, ";
}
console.log(series);



// Write a program that takes two user inputs for first and last name using PROMPT and merge them in a new variable titled FULLNAME. Greet the user using his full name.


var firstName =prompt("Enter your first name:");
var lastName =prompt("Enter your last name:");

var fullName = firstName+" "+lastName
 console.log("Welcome to our Website--->",fullName)

// Write a program to take a user input about his favorite mobile phone model. Find and display the length of user input in your browser.

 var mobileModel = prompt("Enter your favorite mobile phone model:");

console.log("Your favorite phone is: " + mobileModel);
console.log("Length of input: " + mobileModel.length);

// Write a program to find the index of letter N in the word Pakistani and display the result in your console.

var country = prompt("Enter your country name:");
var index = country.indexOf("n");

console.log("Index of 'n' is: " + index);


// Same question with differént method only for practice 

var country = prompt("Enter Your country name");
var letter =prompt("Enter the letter you want to find the index")
var index = country.indexOf(letter);
console.log("Your country name is-----> ",country)
console.log("Index of "+letter+" is:" + index);

// Write a program to find the last index letter of L in the word hello world and display the result in your console.

var text = "Hello World";
var index = text.lastIndexOf("l");
console.log("String:",text)
console.log("Last index of 'l' is: " + index);

// Create a program to find the character 3rd index in the word Pakistani and display the result in your console.

var word = "Pakistani";
var character = word.charAt(3);

console.log("Character at index 3 is: " + character);

// repeat question number one using string concat method


var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName.concat(" ", lastName);
console.log("Welcome to our Website ---> " + fullName);



// Write a program to replace the word Hyder to Islam in the word Hyderabad and display the result in your console.


var city = "Hyderabad";
var updatedCity = city.replace("Hyder", "Islam");

console.log("After replacement: " + updatedCity);
