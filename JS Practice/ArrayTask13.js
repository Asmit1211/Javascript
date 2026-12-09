//Given an array of numbers and a target sum, find all pairs of elements whose sum equals the target.
const numbers = [2, 4, 3, 5, 7, 8, 1, 8];
const target = 9;

const pairs = [];
const uniquePairs = [];
for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    // Your logic here
    if (numbers[i] + numbers[j] === target) {
      pairs.push([numbers[i], numbers[j]]);
    }
  }
}

// now we have to remove the duplicate pairs from the pairs array, such as [2, 7] and [7, 2] are the same pair. but heres the twist we are not allowed to use sets.
