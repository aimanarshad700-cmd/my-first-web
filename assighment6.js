//Print Table of 2
document.write("<b>1. Table of 2:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("2 x " + i + " = " + (2 * i) + "<br>");
}

//Print Table of 3
document.write("<b>2. Table of 3:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("3 x " + i + " = " + (3 * i) + "<br>");
}

//Print Table of 4
document.write("<b>3. Table of 4:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("4 x " + i + " = " + (4 * i) + "<br>");
}

//Print Table of 5
document.write("<b>4. Table of 5:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("5 x " + i + " = " + (5 * i) + "<br>");
}

//Print Table of 6
document.write("<b>5. Table of 6:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("6 x " + i + " = " + (6 * i) + "<br>");
}

//Print Table of 7
document.write("<b>6. Table of 7:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("7 x " + i + " = " + (7 * i) + "<br>");
}

//Print Table of 8
document.write("<b>7. Table of 8:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("8 x " + i + " = " + (8* i) + "<br>");
}

//Print Table of 9
document.write("<b>8. Table of 9:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("9 x " + i + " = " + (9 * i) + "</b><br>");
}

//Print Table of 10
document.write("<b>9. Table of 10:</b><br>");
for (var i = 1; i <= 10; i++) {
    document.write("10 x " + i + " = " + (10 * i) + "</b><br>");
}


// Print String Characters (Classmate name)
let n = prompt("Enter any name to check character name:"); 
  document.write("<br><b>2. Characters of " + n +":</b><br>");
for (var j = 0; j < n.length; j++) 
    document.write((j + 1) + "." + n[j] + "<br>"); {
    document.write("<b>total letters: " + n.length + "</b><br>");
}

//Find Largest Number
var numbers = [10, 50, 30, 80, 20];
var largest = numbers[0]; 

for (var k = 1; k < numbers.length; k++) {

    if (numbers[k] > largest) {
        largest = numbers[k];
    }
}
document.write("<br><b>3. Largest Number:</b> " + largest + "<br>");