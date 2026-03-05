var fullName = "Aiman Arshad";
var secondWord = "Learning JavaScript";

// Display a String
document.write("Name: " + fullName + "<br>");

//String Length
document.write("Length: " + fullName.length + "<br>");

//Convert to Uppercase
document.write("Upper: " + fullName.toUpperCase() + "<br>");

//Convert to Lowercase
document.write("Lower: " + fullName.toLowerCase() + "<br>");

//Combine Two Strings
document.write("Combined: " + fullName + " " + secondWord + "<br>");

// Get First Character
document.write("First Letter: " + fullName[0] + "<br>");

//Get Last Character
document.write("Last Letter: " + fullName[fullName.length - 1] + "<br>");

// Check Word Exists.... True/False
document.write("Has 'Aiman'?: " + fullName.includes("Aiman") + "<br>");

//Replace a Word
document.write("Replace: " + fullName.replace("Arshad", "Qureshi") + "<br>");

// Remove Extra Spaces
var extraSpace = "   Aiman   ";
document.write("Trimmed: " + extraSpace.trim() + "<br>");

// Count Characters 
document.write("Total Count: " + fullName.length + "<br>");

// Compare Two Strings
document.write("Is equal to Aiman?: " + (fullName === "Aiman") + "<br>");

// Reverse a String
var rev = fullName.split("").reverse().join("");
document.write("Reverse: " + rev + "<br>");

//  Math Operations
var n1 = 10;
var n2 = 5;
document.write("Addition: " + (n1 + n2) + "<br>");
document.write("Subtraction: " + (n1 - n2) + "<br>");
document.write("Multiply: " + (n1 * n2) + "<br>");
document.write("Divide: " + (n1 / n2) + "<br>");
document.write("Percentage: " + (n2 / n1 * 100) + "% <br>");