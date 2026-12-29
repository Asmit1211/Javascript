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