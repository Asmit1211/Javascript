
// Day 18 – Find All Unique Pairs With a Given Sum

const numbers = [2, 4, 3, 5, 7, 8, 1, 9, 6];
const target = 10;

const visited = {};
const foundPairs = {};

// Traverse the array
for (let i = 0; i < numbers.length; i++) {
  const required = target - numbers[i];

  // Check if the required number was previously visited
  if (visited[required]) {
    // Create a consistent key to avoid duplicate pairs
    const pairKey = [
      Math.min(required, numbers[i]),
      Math.max(required, numbers[i])
    ].join(",");

    // Skip if this pair has already been printed
    if (foundPairs[pairKey]) {
      continue;
    }

    // Print and store the unique pair
    console.log(required, numbers[i]);
    foundPairs[pairKey] = true;
  } else {
    // Store the current number for future comparisons
    visited[numbers[i]] = true;
  }
}
