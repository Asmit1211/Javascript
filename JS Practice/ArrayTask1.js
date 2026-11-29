
// Array Task 1
/*
const numbers = [
  12, 5, 8, 130, 44, 3, 17, 22, 9, 100, 7, 60
];

Your task:
1. Extract numbers greater than 10.
2. From those numbers, keep only even numbers.
3. Multiply every selected number by 2.
4. Store the final results in a new array.

Expected output:
[24, 16, 260, 88, 44, 200, 120]

*/

// initialize an array of nos
//if no is greater than 10, then seprate
//from the seprated nos, extract even nos
//multiply the even nos by 2
//store the final results in a new array

const numbers = [12, 5, 8, 130, 44, 3, 17, 22, 9, 100, 7, 60];

const result = [];
//chat.disableAIFeatures ai code suggestion in vs code is disabled
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 10 && numbers[i] % 2 === 0) {
    result.push(numbers[i] * 2);
  }
}
console.log(`result: ${result}`);