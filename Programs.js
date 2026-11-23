//  1: Reverse Array using inbuilt function

const seq_arr = [1, 2, 3, 4, 5];
const reverse_arr = seq_arr.slice().reverse();

document.getElementById("output").innerHTML =
  "Original: "  + seq_arr + "<br> Reversed: " + reverse_arr;

document.writeln("Original Array: " + seq_arr + "<br> ");
document.writeln("Reversed Array: " + reverse_arr + "<br><br>");


//  1: Reverse Array without using reverse()

let reverseArr = [1,2,3,4,5,6,7,8,9,10];

function reverse_array(){
  let result=[];
  for(let i = reverseArr.length-1; i>=0;  i--){
    result.push(reverseArr[i])
  }
 document.writeln("Original Array: " +  reverseArr + "<br>");
 document.writeln("Reversed Array: " +  result + "<br><br>");
}  
reverse_array(reverseArr);


//  2: Find the second largest Array without using inbuild function

const arr = [1, 2, 3, 4, 5, 67,343,42,24,3];

function secondLargestNumber(){

  let firstNumber = arr[0];
  let secondNumber = arr[1];

  for(let i = 0; i< arr.length; i++ ){
   if(arr[i] > firstNumber){

    secondNumber = firstNumber;
    firstNumber = arr[i];

   }
   else if (arr[i] < firstNumber && arr[i] > secondNumber){
    secondNumber = arr[i];
   }
  }

  document.writeln("First Largest Number is: " + firstNumber + "<br>" );
  document.writeln("Second Largest Number is: " + secondNumber + "<br><br>" );

}

secondLargestNumber();

// 3: Palindrome Program without using inbuilt function for strings

function isPalindrome(str){
const cleanstr = str.toLowerCase().replace(/[^a-z]/g, "");

    let start = 0;
    let end = cleanstr.length - 1;
    
    while(start < end){
        if(cleanstr[start] !== cleanstr[end]){
            return false;
        }
        start++;
        end--;
    }
    return true;
}
document.writeln(isPalindrome("racecar") ? "racecar is a Palindrome number" : "racecar is not a Palindrome nmber ");
document.writeln("</br></br>");


function isPalindromne2(str1){
  let reversed = "";
  for(let i = str1.length - 1; i >= 0; i--){
    reversed += str1[i];
  }
  return str1 === reversed;
}
isPalindromne2("madam") ? document.writeln("madam is a Palindrome number") : document.writeln("madam is not a Palindrome nmber");



 

// 3: Palindrome Program without using inbuilt function for numbers

let num = 121;
let original = num
let reverse = 0;
while (num > 0) {
  let digit = num % 10; // Extract last number 
  reverse = reverse * 10 + digit; // Build reverse numbere
  num = Math.floor(num / 10) // Remove last number
}
document.writeln(original === reverse ? original + " is a Palindrome number" : original + " is not a Palindrome nmber");
document.writeln("</br></br>");

// 4: Remove Duplicate Elements from Array

let array = [1, 2, 3, 3, 4, 5, 5,5, 6, 7, 8, 9, 10];
let uniqueArr = [];

for (let i = 0; i < array.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < uniqueArr.length; j++) {
        if (array[i] === uniqueArr[j]) {
            isDuplicate = true;
            break;
        }
    }
    if (!isDuplicate) {
        uniqueArr.push(array[i]);
    }
}
document.writeln("Original Array: " + array + "<br>");
document.writeln("Unique Array: " + uniqueArr + "<br><br>");

// 4: Remove Duplicate Elements from  Array using Set and Spread Operator

let spreadarray = [1, 2, 3, 3, 4, 5, 5, 5, 6, 7, 8, 8, 9, 10];
let uniqueArray = [...new Set(spreadarray)];
document.writeln("Original Array: " + spreadarray + "<br>");
document.writeln("Unique Array: " + uniqueArray + "<br><br>");

// 4: Remove Duplicate Elements from Array using Object

let arrayObj = [1, 2, 3, 3, 4, 5, 5, 5, 6, 7, 8, 9, 10];

let uniqueArrObj = [];
let seen = {};

for (let i = 0; i < arrayObj.length; i++) {
  if (!seen[arrayObj[i]]) {
    seen[arrayObj[i]] = true;
    uniqueArrObj.push(arrayObj[i]);
  }
}

document.writeln("Original Array: " + arrayObj + "<br>");
document.writeln("Unique Array single loop: " + uniqueArrObj + "<br><br>");

// 5: Find Missing Number in Array

let arrMissing = [1, 2, 3, 5, 6, 7, 8, 9, 10];
let n = 10;   
let expectedSum = (n * (n + 1)) / 2;
let actualSum = 0;  
for (let i = 0; i < arrMissing.length; i++) {
  actualSum += arrMissing[i];
}

let missingNumber = expectedSum - actualSum;
document.writeln("Missing Number is: " + missingNumber + "<br><br>");


// 5: Find Missing Number in Array using Reduce Function
const arrmissing = [1, 2, 4, 5];
const numbr = 5;

const expectedSumNum = (numbr * (numbr + 1)) / 2;
const actualSumNum = arrmissing.reduce((a, b) => a + b, 0);
document.writeln("Missing Number is: " + (expectedSumNum - actualSumNum) + "<br><br>");


// 6: Sort an Array using Bubble Sort

const arrBublesort = [5, 3, 8, 2];

for (let i = 0; i < arrBublesort.length; i++) {
  for (let j = 0; j < arrBublesort.length - i - 1; j++) {
    if (arrBublesort[j] > arrBublesort[j + 1]) {
      [arrBublesort[j], arrBublesort[j + 1]] = [arrBublesort[j + 1], arrBublesort[j]];
    }
  }
}

document.writeln("Sorted Array using Bubble Sort: " + arrBublesort + "<br><br>");

'use strict';


/*
 * Complete the 'romanizer' function below.
 *
 * The function is expected to return a STRING_ARRAY.
 * The function accepts INTEGER_ARRAY numbers as parameter.
 */

function romanizer(num) {

    if(num < 1 || num > 3999){
        return "Number out of range (1 - 3999)";
    }
    
    const romanMap = [
        { value : 1000, symbol : "M" },
        { value : 900, symbol : "CM" },
        { value : 500, symbol : "D" },
        { value : 400, symbol : "CD" },
        { value : 100, symbol : "C" },
        { value : 90, symbol : "XC" },
        { value : 50, symbol : "L" },
        { value : 40, symbol : "XL" },
        { value : 10, symbol : "X" },
        { value : 9, symbol : "IX" },
        { value : 8, symbol : "VIII" },
        { value : 7, symbol : "VII" },
        { value : 6, symbol : "VI" },
        { value : 5, symbol : "V" },
        { value : 4, symbol : "IV" },
        { value : 3, symbol : "III" },
        { value : 2, symbol : "II" },
        { value : 1, symbol : "I" }
    ];
    let result = "";
    
    for (let item of romanMap){
        while (num >= item.value) {
            result += item.symbol;
            num -= item.value;
        }
    }
    
    return result;

}

function romanToArabic(roman) {
   const romanMap = {
    I : 1, II : 2, III : 3, IV : 4, V : 5, VI : 6, VII : 7, VIII : 8, IX : 9, X : 10, XL : 40, L : 50, XC : 90, C : 100, CD: 400, D : 500, CM : 900, M : 1000
   };
   
   let total = 0;
   let Prevalue = 0;
   
   for (let i = roman.length - 1; i >= 0; i--){
    let currentValue = romanMap[roman[i]];
     
    if (currentValue < Prevalue) {
        total -= currentValue;}
        else {
            total += currentValue;
        }
            Prevalue = currentValue;
   }
        return  total; 
}

    document.writeln("Roman Numeral of 1994 is: " + romanizer(1994) + "<br>");
    document.writeln("Arabic Number of XL is: " + romanToArabic("XL") + "<br><br>");


    // 7: Find the length of string without using inbuilt function

    function findStringLength(str) {
        let length = 0;
        for (let i = 0; i < str.length; i++) {
            length++;
        }
        return length;
    }
    findStringLength("Aashish");
    document.writeln("Length of 'Aashish' is: " + "Aashish dfggdsds".length + "<br><br>");


    //  Fibonacci Series using array 

    function fibonacciSeries(n) {
        let fib = [0, 1];
        for (let i = 2; i < n; i++) {
            fib[i] = fib[i - 1] + fib[i - 2];
        }   
        return fib;
    } 
    document.writeln("Fibonacci Series of 10 terms: " + fibonacciSeries(10) + "<br><br>");

    // Fibonacci Series without using array

function fibonacci(n) {
  let a = 0, b = 1;

  document.writeln(a);
  document.writeln(b);
  for (let i = 2; i < n; i++) {
    let next = a + b;
 
    document.writeln(next);
    a = b;
    b = next;
  }
}
fibonacci(10);