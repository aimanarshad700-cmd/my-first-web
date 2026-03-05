// JavaScript 4th Assignment

// Create and print
var classmates = ["Maha", "Janat", "Saeeda"];
document.write("1. Names: " + classmates + "<br>");

//  Find length
document.write("2. Length: " + classmates.length + "<br>");

//  First & Last element
document.write("3. First: " + classmates[0] + " Last: " + classmates[2] + "<br>");

//  Add element at end
classmates.push("Aiman");
document.write("4. After Push: " + classmates + "<br>");

//  Remove last element
classmates.pop();
document.write("5. After Pop: " + classmates + "<br>");

//  Check element exists
document.write("6. Exists: " + classmates.includes("Maha") + "<br>");

//  Find index
document.write("7. Index: " + classmates.indexOf("Janat") + "<br>");

//  Reverse array
classmates.reverse();
document.write("8. Reverse: " + classmates + "<br>");

//  Merge two arrays
var more = ["Janat"];
var all = classmates.concat(more);
document.write("9. Merge: " + all + "<br>");

//  Slice array
document.write("10. Slice: " + classmates.slice(0, 2) + "<br>");

//  Convert to string
document.write("11. String: " + classmates.toString() + "<br>");