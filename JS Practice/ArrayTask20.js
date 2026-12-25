
// Day 20 – Maximum Sum Subarray of Size K

const numbers = [2, 1, 5, 1, 3, 2];
const k = 3;

let windowSum = 0;
let maxSum = 0;

// Step 1: Calculate the sum of the first window
for (let i = 0; i < k; i++) {
  windowSum += numbers[i];
}

// Initialize maximum sum with the first window
maxSum = windowSum;

// Step 2: Slide the window
for (let i = k; i < numbers.length; i++) {
  // Remove outgoing element and add incoming element
  windowSum = windowSum - numbers[i - k] + numbers[i];

  // Step 3: Update maximum sum
  if (windowSum > maxSum) {
    maxSum = windowSum;
  }
}

console.log(maxSum); // 9
