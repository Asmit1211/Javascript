// Day 14 – Find the Intersection of Two Arrays
// Given two arrays, find the elements that are present in both arrays.

const arr1 = [1, 2, 3, 4, 5, 6];
const arr2 = [4, 5, 6, 7, 8, 9];

const result = [];

// Outer loop picks each element from arr1
for (let i = 0; i < arr1.length; i++) {

  // Inner loop compares it with every element of arr2
  for (let j = 0; j < arr2.length; j++) {

    // Check if both elements are equal
    if (arr1[i] === arr2[j]) {

      // Store the common element in result
      result.push(arr1[i]);

      // Stop inner loop after finding a match
      break;
    }
  }
}

// Print all common elements
console.log(result); // [4, 5, 6]


// Author: Asmit Anna