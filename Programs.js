//  1: Reverse Array using inbuilt function

const arrrev = [1, 2, 3, 4, 5];
const reverse_arr = arrrev.slice().reverse();

document.getElementById("output").innerHTML =
  "Original: " + arrrev + "<br> Reversed: " + reverse_arr;

document.writeln("Original Array: " + arrrev + "<br> ");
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
console.log(expectedSumNum - actualSumNum); // 3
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