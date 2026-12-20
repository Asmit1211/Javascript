// Day 16 – Two Sum in a Sorted Array

const numbers = [1, 2, 3, 4, 6, 8, 9];
const target = 10;

let left = 0; //0th index of the Array
let right = numbers.length - 1; // last index of the array
let found = false;

while (left < right) {
  // Ensure both pointers are at different valid positions
  // Calculate the current sum
  const sum = numbers[left] + numbers[right]; //Our Movement of two pointers will be Left --> Right & Right --> Left

  // If sum equals target
  if (sum === target) {
    found = true;
    console.log(numbers[left], numbers[right]);
    break; //If the target is found, Break from the loop.
    // continue; This can be create a problem, When we meet our target element will move to next iteration that pair will skip, but our left and right will be same so same pair will print infinite times causing an infinite loop condition!!!
  }
  // If sum is smaller than target
  else if (sum < target) {
    left++; //Agar sum target se small hua to hum left ki value right me move karenege jisse value increase hogi!
  }
  // If sum is greater than target
  else if (sum > target) {
    right--; //Agar sum target se bada hua to hum left ki value left me move karenege jisse value decrease hogi!
  }
}

console.log(found); //Prints True (Value of found variable!!!)

// Time Complexity = O(n).
// Auxiliary Space Complexity = O(1).

// Note: We use break because once we find the target pair, we want to terminate the loop. Using continue would start another iteration without changing either pointer, causing the same pair to be checked repeatedly and potentially creating an infinite loop.
