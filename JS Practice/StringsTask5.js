// Task 5 – Valid Anagram

const s = "listen";
const t = "silent";

let isAnagram = true;

if (s.length !== t.length) {
  isAnagram = false;
} else {
  const frequency = {};

  // Step 1: Count character frequency of first string
  for (let i = 0; i < s.length; i++) {
    const current = s[i];

    if (frequency[current]) {
      frequency[current]++;
    } else {
      frequency[current] = 1;
    }
  }

  // Step 2: Decrease frequency using second string
  for (let i = 0; i < t.length; i++) {
    const current = t[i];

    if (frequency[current] === undefined) {
      isAnagram = false;
      break;
    }

    frequency[current]--;

    if (frequency[current] < 0) {
      isAnagram = false;
      break;
    }
  }
}

console.log(isAnagram);