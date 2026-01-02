// Q1 Write a program that allow to user enter number then print it

/*
var userNumber = window.prompt("Enter Number");
console.log(userNumber);
*/

// Q2 Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no

/*
var userNumber = Number(window.prompt("Enter Number"));
if (userNumber % 3 === 0 && userNumber % 4 === 0) {
  console.log("Yes");
} else {
  console.log("No");
}
  */

// Q3 Write a program that allows the user to insert 2 integers then print the max

/*
var firstNumber = Number(window.prompt("Enter Your First Number"));
var secondNumber = Number(window.prompt("Enter Your Second Number"));

if (firstNumber >= secondNumber) {
  console.log(firstNumber);
} else if (secondNumber > firstNumber) {
  console.log(secondNumber);
}
*/

// Q4 Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

/*
var checkNumber = Number(window.prompt("Ente Number"));

if(checkNumber<0){
    console.log("negative");
}
else{
    console.log("positive");
}
*/

// Q5 Write a program that take 3 integers from user then print the max element and the min element.

/*
function minMaxNum(num1, num2, num3) {
  if (num1 <= num2) {
    if (num1 <= num3) {
      console.log("Min Element = " + num1);
    } else {
      console.log("Min Element = " + num3);
    }
  } else if (num2 <= num1) {
    if (num2 <= num3) {
      console.log("Min Element = " + num2);
    } else {
      console.log("Min Element = " + num3);
    }
  }

  if (num1 >= num2) {
    if (num1 >= num3) {
      console.log("Max Element = " + num1);
    } else {
      console.log("Max Element = " + num3);
    }
  } else if (num2 >= num1) {
    if (num2 >= num3) {
      console.log("Max Element = " + num2);
    } else {
      console.log("Max Element = " + num3);
    }
  }
}

var num1 = Number(window.prompt("Enter Number 1"));
var num2 = Number(window.prompt("Enter Number 2"));
var num3 = Number(window.prompt("Enter Number 3"));

minMaxNum(num1, num2, num3);
*/

// Q6 Write a program that allows the user to insert integer number then check If a number is oven or odd

/* 
function evenOROdd(num) {
  if (num % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
}
var num = Number(window.prompt("Enter Number to check even or odd"));

console.log(evenOROdd(num));
*/

// Q8 Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

/*
function vowelOrConsonant(char) {
  if (
    char === "a" ||
    char === "e" ||
    char === "i" ||
    char === "o" ||
    char === "u" ||
    char === "A" ||
    char === "E" ||
    char === "I" ||
    char === "O" ||
    char === "U"
  ) {
    return "vowel";
  } else return "Consonant";
}

var char = window.prompt("Enter Character");
console.log(vowelOrConsonant(char));
*/

// Q9 Write aprogram that allows user to insert integer then print all numbers between 1 to that’s number

/*
function endNum(finalNum) {
  var output = "";
  for (var i = 1; i <= finalNum; i++) {
    if (i < finalNum) {
      output += i + ", ";
    } else {
      output += i;
    }
  }
  console.log(output);
}
var finalNumber = Number(window.prompt("Enter end Number"));
endNum(finalNumber);
*/

// Q10 Write a program that allows user to insert integer then print a multiplication table up to 12.

/*
function multiplication(num) {
  var result = 1;
  for (var i = 1; i <= 12; i++) {
    result = num * i;
    console.log(result);
  }
}
var number = Number(window.prompt("Enter number of multipliaction table "));
multiplication(number);
*/

// Q11 Write a program that allows to user to insert number then print all even numbers between 1 to this number
/*
function evenNumbers(num) {
  for (var i = 1; i <= num; i++) {
    if (i % 2 == 0) {
      console.log(i);
    }
  }
}
var lastNum = Number(window.prompt("Enter Last Number"));
evenNumbers(lastNum);
*/

//Q12 Write a program that take two integers then print the power

/*
function powernum(n1, n2) {
  var result = 1;
  for (var i = 1; i <= n2; i++) {
    result *= n1;
  }
  console.log(result);
}
var num1 = Number(window.prompt("Enter First Number"));
var num2 = Number(window.prompt("Enter Second Number"));

powernum(num1, num2);
*/

//Q12-(2) Write a program to enter marks of five subjects and calculate total, average and percentage.

/*
function TotAvgPer() {
  var total = 0;
  var avg = 1;
  var percentage = 1;
  for (var i = 0; i < 5; i++) {
    num = Number(window.prompt("Enter Marks of five subjects : "));
    total += num;
  }
  avg = total / 5;
  percentage = (total / 500) * 100;
  console.log("Total Marks = " + total);
  console.log("Avg Marks = " + avg);
  console.log("Percentage Marks = " + percentage + " %");
}

TotAvgPer();
*/

// Q13 Write a program to input month number and print number of days in that month.

/*
function numOfMonth(month) {
  if (
    month === 1 ||
    month === 3 ||
    month === 5 ||
    month === 7 ||
    month === 8 ||
    month === 10 ||
    month === 12
  ) {
    console.log("Days in Month: 31");
  } else if (month === 2) {
    console.log("Days in Month: 28");
  } else console.log("Days in Month: 30");
}

var monthNumber = Number(window.prompt("Enter Month number"));
numOfMonth(monthNumber);
*/

// Q14 Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer, Find percentage and grade

/*
function gradeOfGPA() {
  var per = 1;
  for (var i = 0; i < 5; i++) {
   var grade = Number(window.prompt("Enter Your Five Grades"));
    per = (grade / 100) * 100;
    if (per >= 90) {
      console.log("Percentage >= 90%: Grad A");
    } else if (per >= 80) {
      console.log("Percentage >= 80%: Grad B");
    } else if (per >= 70) {
      console.log("Percentage >= 70%: Grad C");
    } else if (per >= 60) {
      console.log("Percentage >= 60%: Grad D");
    } else if (per >= 40) {
      console.log("Percentage >= 40%: Grad E");
    } else {
      console.log("Percentage < 40%: Grad F");
    }
  }
}

gradeOfGPA();
*/

// ******************************** Using switch case*******************************

// Q15 Write a program to print total number of days in month

/*

var monthNum = Number(window.prompt("Enter Month Number"));

switch (monthNum) {
  case 4:
    console.log("Days in Month: 30");
    break;
  case 6:
    console.log("Days in Month: 30");
    break;

  case 9:
    console.log("Days in Month: 30");
    break;

  case 11:
    console.log("Days in Month: 30");
    break;

  case 2:
    console.log("Days in Month: 28");
    break;

  default:
    console.log("Days in Month: 31");
}
*/

// Q16 Write a program to check whether an alphabet is vowel or consonant

/*
var char = window.prompt("Enter Character ");

switch (char) {
  case "a":
    console.log("vowel");
    break;
  case "A":
    console.log("vowel");
    break;
  case "e":
    console.log("vowel");
    break;
  case "E":
    console.log("vowel");
    break;
  case "i":
    console.log("vowel");
    break;
  case "I":
    console.log("vowel");
    break;
  case "o":
    console.log("vowel");
    break;
  case "O":
    console.log("vowel");
    break;
  case "u":
    console.log("vowel");
    break;
  case "U":
    console.log("vowel");
    break;
  default:
    console.log("consonant");
}
*/

// Q17 Write a program to find maximum between two numbers
/*
var num1 = Number(window.prompt("Enter First Number"));
var num2 = Number(window.prompt("Enter Second Number"));

switch (true) {
  case num1 > num2:
    console.log("The max number is " + num1);
    break;
  case num2 > num1:
    console.log("The max number is " + num2);
    break;
  default:
    console.log("Both numbers are equal");
}
*/

// Q18 Write a program to check whether a number is even or odd

/*
var num = Number(window.prompt("Enter The Number "));

switch (true) {
  case num % 2 === 0:
    console.log("Even");
    break;
  default:
    console.log("Odd");
}
*/

// Q19 Write a program to check whether a number is positive or negative or zero

/*

var num = Number(window.prompt("Enter Number"));
switch (true) {
  case num > 0:
    console.log("Positive");
    break;
  case num < 0:
    console.log("Negative");
    break;
  default:
    console.log("Zero");
}
*/

// Q20 Write a program to create Simple Calculator
/*
var num1 = Number(window.prompt("Enter First Number"));
var opr = window.prompt("Enter the operator + or - or * or /");
var num2 = Number(window.prompt("Enter Second Number"));

switch (opr) {
  case "+":
    console.log(num1 + num2);
    break;
  case "-":
    console.log(num1 - num2);
    break;
  case "*":
    console.log(num1 * num2);
    break;
  case "/":
    switch (true) {
      case num2 === 0:
        console.log("Can't Devide on Zero");
        break;
      case num2 !== 0:
        console.log(num1 / num2);
        break;
    }
    break;

  default:
    console.log("Enter Correct Operator");
}
*/
