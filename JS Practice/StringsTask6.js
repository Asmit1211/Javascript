// Task 6 – First Non-Repeating Character

const str = "loveleetcode";

const frequency = {};

// Step 1: Count character frequency
for (let i = 0; i < str.length; i++) {
  const current = str[i];

  if (frequency[current]) {
    frequency[current]++;
  } else {
    frequency[current] = 1;
  }
}

// Step 2: Find the first non-repeating character
let result = -1;

for (let i = 0; i < str.length; i++) {
  const current = str[i];

  if (frequency[current] === 1) {
    result = current;
    break;
  }
}

console.log(result);