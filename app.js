// *********************Assignment_JS (Ch-21 - 34 )**************************
                                // (FUNCTION)
                    //  ===========================

                    Answer Number. 1

function showDateTime() {
    document.writeln(new Date());
}

showDateTime();

                    Answer Number. 2
function greetUser(firstName, lastName) {
    alert("Hello " + firstName + " " + lastName);
}

greetUser("Muhammad", "Attaullah");


                    Answer Number. 3

function addNumbers() {
    var num1 = +prompt("Enter first number");
    var num2 = +prompt("Enter second number");
    return num1 + num2;
}

alert(addNumbers());

                    Answer Number. 4
function calculator(num1, num2, operator) {
    if (operator === "+") return num1 + num2;
    if (operator === "-") return num1 - num2;
    if (operator === "*") return num1 * num2;
    if (operator === "/") return num1 / num2;
}

document.writeln(calculator(10, 5, "+"));

                    Answer Number. 5
function square(num) {
    return num * num;
}

document.writeln(square(5));

                    Answer Number. 6
function factorial(num) {
    var result = 1;
    for (var i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}

document.writeln(factorial(5));

                    Answer Number. 7
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        document.writeln(i + "<br>");
    }
}

counting(1, 10);

                    Answer Number. 8
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(num) {
        return num * num;
    }
    return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
}

document.writeln(calculateHypotenuse(3, 4));

                    Answer No. 9
function areaRectangle(width, height) {
    return width * height;
}

document.writeln(areaRectangle(5, 10) + "<br>");

var w = 7;
var h = 4;
document.writeln(areaRectangle(w, h));


                    Answer No. 10
function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    if (str === reversed) {
        return "Yes, " + str + " is a palindrome.";
    } else {
        return "No, " + str + " is not a palindrome.";
    }
}

document.writeln(isPalindrome("madam") + "<br>");
document.writeln(isPalindrome("hello"));

                    Answer Node. 11
function capitalizeWords(str) {
    var words = str.split(" ");
    for (var i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}

document.writeln(capitalizeWords("the quick brown fox"));

                    Answer Node. 12
function findLongestWord(str) {
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}

document.writeln(findLongestWord("Web Development Tutorial"));
                    
                    Answer Node. 13
function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}

document.writeln(countLetter("JSResourceS.com", "o"));
                    
                    Answer Node. 14
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.writeln("The circumference is " + circumference.toFixed(2) + "<br>");
}

function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.writeln("The area is " + area.toFixed(2));
}

calcCircumference(5);
calcArea(5);
                    
        // ************************The End*********************************