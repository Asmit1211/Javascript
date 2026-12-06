// Find the maximum difference between two elements where the larger element must appear after the smaller element.
/*
Find the maximum difference between two elements where the larger element must appear after the smaller element.

Expected output:
5


Because:
- Buy at 1 (index 1)
- Sell at 6 (index 4)
- Difference = 6 - 1 = 5
Rules
1. Use loops.
2. Don't use Math.max() or Math.min().
3. Don't use sort().
4. The order of elements matters.
5. Try to solve it without creating another array.

*/
// Solution v1 (O(n^2) time complexity):

// const numbers = [7, 1, 5, 3, 6, 4];

// let result = 0;

// for (let i = 0; i < numbers.length; i++) {
//   for (let j = i + 1; j < numbers.length; j++) {
//     if (numbers[j] > numbers[i]) {
//       const difference = numbers[j] - numbers[i];
//       if (difference > result) {
//         result = difference;
//       }
//     }
//   }
// }

// console.log(result); // Output: 5

// Soultion v2 (O(n) time complexity): Optimal solution (Compared to v1) with a single loop and constant space complexity.
const numbers = [7, 1, 5, 3, 6, 4];
let minValue = numbers[0];
let maxDifference = 0;

for (let i = 0; i < numbers.length; i++) {
  if (minValue > numbers[i]) {
    minValue = numbers[i];
  } else {
    const difference = numbers[i] - minValue;
    if (difference > maxDifference) {
      maxDifference = difference;
    }
  }
}

console.log(maxDifference); // Output: 5
