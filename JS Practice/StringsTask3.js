//Day 23: Problem 3: Count Character Frequency 
const str = "aabbccaa";

const frequency = {};

for (let i = 0; i < str.length; i++) {
  const current = str[i];

  if (frequency[current]) {
    frequency[current]++;
  } else {
    frequency[current] = 1;
  }
}

console.log(frequency);