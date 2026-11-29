//Find the second largest unique element in an array,

const numbers = [1, 12, 5, 8, 131, 130, 110, 44, 3, 17, 22, 9, 100, 7, 135, 60];

let largest = -Infinity; // Initialize largest to negative infinity to handle cases where all numbers are negative

let secondLargest = -Infinity; // Initialize secondLargest to negative infinity to handle cases where all numbers are negative

for (let i = 0; i < numbers.length; i++) {
  let current_number = numbers[i];
  if (current_number > largest) {
    secondLargest = largest;
    largest = current_number;
  } else if (current_number < largest && current_number > secondLargest) {
    secondLargest = current_number;
  }
}

console.log(`largest: ${largest}`);
console.log(`second largest: ${secondLargest}`);
