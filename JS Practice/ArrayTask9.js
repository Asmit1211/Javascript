/*

Version 1:

// Move all zeros to the end of the array while maintaining the order of non-zero elements

const numbers = [0, 1, 0, 3, 12, 0, 5, 8];
const originalLength = numbers.length;
// const result = [1, 3, 12, 5, 8, 0, 0, 0];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === 0) {
    numbers.splice(i, 1); // Remove the zero from the current index
    // numbers.push(0);
    // numbers.splice(numbers.length, 0, "0");
    i--;
  }
}
const zeroCount = originalLength - numbers.length;
for (let i = 0; i < zeroCount; i++) {
  numbers.push(0);
} // Add zeros at the end of the array
console.log(zeroCount);
console.log(numbers); // Output: [1, 3, 12, 5, 8]

This version has :
Time complexity: O(n^2) because of the splice method inside the loop
Space complexity: O(1) because we are not using any extra space
*/

// Version 2:
const numbers = [0, 1, 0, 3, 12, 0, 5, 8];
let index = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] !== 0) {
    numbers[index] = numbers[i];
    index++;
  }
}
// console.log(numbers); // Output: [1, 3, 12, 5, 8, 0, 0, 0]

while (index < numbers.length) {
  numbers[index] = 0;
  index++;
}

console.log(numbers);

//This is the optimal solution with:

// Time complexity: O(n)
// Space complexity: O(1)
