// Remove duplicate values from an array.

/*
Your rules
1. Use a for loop.
2. Create an empty array to store unique numbers.
3. Use conditional logic to check duplicates.
4. Don't use includes() or Set.
5. Preserve the original order of elements.

*/

// This array contains five duplicates:
// 1, 2, 3, 4, and 5 are all present twice.
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5];

// i represents the index of the value that we keep as the original.
// It starts at index 0 and moves forward through the array.
for (let i = 0; i < arr.length; i++) {
  /* j starts after i because we only need to search for later copies
    of arr[i]. Earlier copies have already been processed. */
  for (let j = i + 1; j < arr.length; j++) {
    // Compare the original value at i with the current value at j.
    if (arr[i] === arr[j]) {
      /*
            arr.splice(j, 1) has two parts:

            1. j is the starting index.
            2. 1 is the number of elements to remove.

            Example:
            Array before splice: [1, 2, 3, 4, 5, 1, 2]
            If j = 5, then:
            arr.splice(5, 1) removes arr[5], which is 1.

            Array after splice: [1, 2, 3, 4, 5, 2]

            splice() changes the original array. It does not create a copy.
            It also shifts every element after the removed element one index
            to the left, so the old j + 1 element becomes the new j element.
            */
      arr.splice(j, 1);

      /*
            j-- is necessary because splice() shortened the array and moved
            the next element into index j.

            Example:
            [1, 2, 1, 2]
                     ^
                     j

            After removing arr[j]:
            [1, 2, 2]
                   ^
                   j

            j-- makes j point to this same index before the loop's j++ runs.
            The loop then performs j++ and returns to j, allowing it to check
            the newly shifted element.

            If we did not decrement j, we could skip that shifted element.
            */
      j--;
    }
  }
}

// Print the final array after all duplicates have been removed.
console.log(arr); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

/*
Code given by copilot. 

Learning Points:
1. **Nested Loops**: The code uses nested loops to compare each element of the array with every other element that comes after it. This is a common technique for finding duplicates.

2. **Array Splice Method**: The `splice()` method is used to remove elements from the array. It modifies the original array and shifts subsequent elements to fill the gap.

3. **Index Management**: After removing an element with `splice()`, the index `j` is decremented to ensure that the next element is not skipped in the next iteration of the loop.

4. **Efficiency Considerations**: While this method works, it has a time complexity of O(n^2) due to the nested loops. For larger arrays, more efficient methods (like using a Set or filtering) may be preferable.

*/





//Optimize approach: Hashmap 

const arr = [1, 2, 3, 1, 2];

const seen = {};
const unique = [];

for (let i = 0; i < arr.length; i++) {

  if (!seen[arr[i]]) {
    seen[arr[i]] = true;
    unique.push(arr[i]);
  }

}

console.log(unique);