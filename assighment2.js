// JavaScript Second Assignment 2

// Positive or Negative
let n = prompt("Enter a number to check Positive/Negative:");
if (n > 0) {
    document.write("1. Positive/Negative: " + n + " is Positive <br>");
} else if (n < 0) {
    document.write("1. Positive/Negative: " + n + " is Negative <br>");
} else {
    document.write("1. Positive/Negative: The number is Zero <br>");
}

// Even or Odd
let e = prompt("Enter a number for Even/Odd:");
if (e % 2 === 0) { 
    document.write("2. Even/Odd: " + e + " is Even <br>");
} else {
    document.write("2. Even/Odd: " + e + " is Odd <br>");
}

// Adult or Minor
let age = prompt("Enter your age for Adult/Minor check:");
if (age >= 18) {
    document.write("3. Status: You are an Adult <br>");
} else {
    document.write("3. Status: You are a Minor <br>");
}

// Greater from Two Numbers
let val1 = prompt("Enter first number for Comparison:");
let val2 = prompt("Enter second number for Comparison:");
if (Number(val1) > Number(val2)) {
    document.write("4. Greater: " + val1 + " is greater than " + val2 + "<br>");
} else {
    document.write("4. Greater: " + val2 + " is greater than " + val1 + "<br>");
}

// Check whether the input is zero
let z = prompt("Enter any value to check if it's Zero:");
if (Number(z) === 0) {
    document.write("5. Zero Check: Input is Zero <br>");
} else {
    document.write("5. Zero Check: Input is NOT Zero <br>");
}

// Divisible by 5
let d = prompt("Enter a number to check if it's Divisible by 5:");
if (d % 5 === 0) {
    document.write("6. Divisible by 5: Yes, " + d + " is divisible <br>");
} else {
    document.write("6. Divisible by 5: No, " + d + " is not divisible <br>");
}

// Login check
let user = prompt("Enter Username:");
let pass = prompt("Enter Password:");
if (user === "Aiman" && pass === "123") {
    document.write("7. Login: Success! Welcome Aiman <br>");
} else {
    document.write("7. Login: Failed! Incorrect details <br>");
}

// Empty input check
let msg = prompt("Type something here (don't leave it empty):");
if (msg === "" || msg === null) {
    document.write("8. Empty Check: Input was Empty! <br>");
} else {
    document.write("8. Empty Check: You typed: " + msg + "<br>");
}

// Voting eligibility
let vAge = prompt("Enter age for Voting Eligibility:");
if (vAge >= 18) {
    document.write("9. Voting: You are Eligible to vote! <br>");
} else {
    document.write("9. Voting: You are Not Eligible yet <br>");
}