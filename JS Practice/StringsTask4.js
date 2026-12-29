// Day 22 – Valid Palindrome
// Approach 1: Reverse Traversal


const str = "madam";

let reversed = "";

// STEP 1: Traverse the string backwards
for (let i = str.length - 1; i >= 0; i--) {

  // STEP 2: Add each character to the reversed string
  reversed += str[i];
}

// STEP 3: Compare the original string with the reversed string
if (str === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}



// Day 22 – Valid Palindrome
// Approach 2: Two Pointers (Compare Characters Directly)

const str = "racecar";

let left = 0;
let right = str.length - 1;

let isPalindrome = true;

// STEP 1: Compare characters from opposite ends
while (left < right) {

  // STEP 2: Check whether both characters match
  if (str[left] !== str[right]) {
    isPalindrome = false;
    break;
  }

  // STEP 3: Move both pointers towards the centre
  left++;
  right--;
}

// STEP 4: Display the final result
console.log(isPalindrome);