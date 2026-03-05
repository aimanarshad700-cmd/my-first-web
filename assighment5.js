// Check Vowel
var letter = prompt("Enter a letter to check Vowel:");
switch (letter.toLowerCase()) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        document.write("1. It is a Vowel <br>");
        break;
    default:
        document.write("1. It is a Consonant <br>");
}

// Check Even and Odd
var num = prompt("Enter number for Even/Odd (Switch):");
switch (num % 2) {
    case 0:
        document.write("2. Number is Even <br>");
        break;
    case 1:
        document.write("2. Number is Odd <br>");
        break;
}

// Check Month Days
var month = prompt("Enter month name:").toLowerCase();
switch (month) {
    case "february":
        document.write("3. 28 or 29 Days <br>");
        break;
    case "april":
    case "june":
    case "september":
    case "november":
        document.write("3. 30 Days <br>");
        break;
    default:
        document.write("3. 31 Days <br>");
}