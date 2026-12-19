// Day 14 – Find the Intersection of Two Arrays
// Given two arrays, find the elements that are present in both arrays.


// Day 14 – Find the Intersection of Two Arrays
// Find common elements without duplicates.

const arr1 = [1, 2, 3, 4, 5, 6, 9, 6, 1];
const arr2 = [4, 5, 6, 7, 8, 9];

const result = [];

// Pick each element from arr1
for (let i = 0; i < arr1.length; i++) {

  let isCommon = false;

  // Check whether the current element exists in arr2
  for (let j = 0; j < arr2.length; j++) {
    if (arr1[i] === arr2[j]) {
      isCommon = true;
      break;
    }
  }

  // Only check duplicates if the element is common
  if (isCommon) {

    let isDuplicate = false;

    // Check whether the element already exists in result
    for (let k = 0; k < result.length; k++) {
      if (result[k] === arr1[i]) {
        isDuplicate = true;
        break;
      }
    }

    // Add only if it is not already present
    if (!isDuplicate) {
      result.push(arr1[i]);
    }
  }
}

console.log(result); // [4, 5, 6, 9]
