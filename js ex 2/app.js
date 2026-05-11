// Chapter 21&25
// Q1

// // var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");

// var fullName = firstName + " " + lastName;

// document.write("Hello " + fullName + ", Welcome!");

// Q2

// var mobile = prompt("Enter your favorite mobile phone model");

// document.write("Your input: " + mobile + "<br>");
// document.write("Length: " + mobile.length);

// Q3

// var word = "Pakistani";

// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + word.indexOf("n"));

// Q4

// Q5

// var word = "Hello World";

// document.write("String: " + word + "<br>");
// document.write("Last index of 'l': " + word.lastIndexOf("l"));

// Q6

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");

// var fullName = firstName.concat(" ", lastName);

// document.write("Hello " + fullName + ", Welcome!");

// Q7

// var city = "Hyderabad";

// var newCity = city.replace("Hyder", "Islam");

// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// Q8

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var newMessage = message.replace(/and/g, "&");

// document.write("Original: " + message + "<br>");
// document.write("Updated: " + newMessage);

// Q9

// var str = "472";

// var num = Number(str);

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br><br>");

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// Q10

// var input = prompt("Enter any text");

// var upperCaseText = input.toUpperCase();

// document.write("Original Input: " + input + "<br>");
// document.write("Capital Letters: " + upperCaseText);

// Q11

// var input = prompt("Enter any text");

// var words = input.split(" ");
// var titleCase = "";

// for (var i = 0; i < words.length; i++) {
//   titleCase += words[i].charAt(0).toUpperCase() +
//                words[i].slice(1).toLowerCase() + " ";
// }

// document.write("Input: " + input + "<br>");
// document.write("Title Case: " + titleCase);

// Q12

// var num = 35.36;

// var str = num.toString();
// var result = str.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// Q13

// var username = prompt("Enter username");

// for (var i = 0; i < username.length; i++) {
//   var charCode = username.charCodeAt(i);

//   if (
//     charCode === 33 ||  // !
//     charCode === 44 ||  // ,
//     charCode === 46 ||  // .
//     charCode === 64     // @
//   ) {
//     alert("Invalid username! Please enter a valid username without special characters.");
//     break;
//   }
// }

// Q14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

// var found = false;

// for (var i = 0; i < A.length; i++) {
//   if (userInput.toLowerCase() === A[i].toLowerCase()) {
//     found = true;
//     alert(userInput + " is available at index " + i + " in our bakery.");
//     break;
//   }
// }

// if (found === false) {
//   alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// Q15

// var password = prompt("Enter your password");

// var hasLetter = false;
// var hasNumber = false;
// var startsWithNumber = !isNaN(password.charAt(0));
// var isValidLength = password.length >= 6;

// for (var i = 0; i < password.length; i++) {
//   var charCode = password.charCodeAt(i);

//   if (charCode >= 48 && charCode <= 57) {
//     hasNumber = true;
//   }

//   if (
//     (charCode >= 65 && charCode <= 90) ||
//     (charCode >= 97 && charCode <= 122)
//   ) {
//     hasLetter = true;
//   }
// }

// if (isValidLength && hasLetter && hasNumber && !startsWithNumber) {
//   alert("Valid password");
// } else {
//   alert("Invalid password! Please enter a valid password.");
// }

// Q16

// var university = "University of Karachi";

// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//   document.write(arr[i] + "<br>");
// }

// Q17

// var input = prompt("Enter any text");

// var lastChar = input.charAt(input.length - 1);

// document.write("User Input: " + input + "<br>");
// document.write("Last Character: " + lastChar);

// Q18

// var text = "The quick brown fox jumps over the lazy dog";

// var lowerText = text.toLowerCase();
// var words = lowerText.split(" ");

// var count = 0;

// for (var i = 0; i < words.length; i++) {
//   if (words[i] === "the") {
//     count++;
//   }
// }

// document.write("Text: " + text + "<br>");
// document.write("Number of 'the': " + count);