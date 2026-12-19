// Day 15: Find a Pair With a Given Difference
// Description: Given an array of integers and a target difference k, find whether there are two distinct elements whose absolute difference is equal to k.

const numbers = [1, 5, 3, 4, 2];
const k = 2;

let found = false;

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] - numbers[j] === k || numbers[j] - numbers[i] === k) {
      found = true;
      break;
    }
  }

  if (found) {
    break;
  }
}

console.log(found); // true
