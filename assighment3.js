//  JavaScript 3rd Assignment.

//  Check Grade Based on Marks
let marks = prompt("Enter Marks (0-100):");
if (marks >= 80) {
    document.write("1. Grade: A+ <br>");
} else if (marks >= 60) {
    document.write("1. Grade: B <br>");
} else if (marks >= 40) {
    document.write("1. Grade: C <br>");
} else {
    document.write("1. Grade: Fail <br>");
}

//  Check Age Category
let age = prompt("Enter Age:");
if (age < 13) {
    document.write("2. Category: Child <br>");
} else if (age < 20) {
    document.write("2. Category: Teenager <br>");
} else if (age < 60) {
    document.write("2. Category: Adult <br>");
} else {
    document.write("2. Category: Senior Citizen <br>");
}

//  Check Number Type
let val = prompt("Enter a number:");
if (val > 0) {
    document.write("3. Number: Positive <br>");
} else if (val < 0) {
    document.write("3. Number: Negative <br>");
} else {
    document.write("3. Number: Zero <br>");
}

// Check Temperature
let temp = prompt("Enter Temperature:");
if (temp <= 15) {
    document.write("4. Weather: Cold <br>");
} else if (temp <= 30) {
    document.write("4. Weather: Normal <br>");
} else {
    document.write("4. Weather: Hot <br>");
}

//  Login Check
let user = prompt("Who are you? (admin / user):");
if (user === "admin") {
    document.write("5. Login: Admin Login Success <br>");
} else if (user === "user") {
    document.write("5. Login: User Login Success <br>");
} else {
    document.write("5. Login: Invalid Login <br>");
}