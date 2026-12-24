
// Day 19 – Find the First Repeating Element

const numbers = [5, 3, 4, 3, 2, 5, 6];

const visited = {};
let result = null;

for (let i = 0; i < numbers.length; i++) {

  // Check whether the number was previously visited
  if (visited[numbers[i]]) {
    result = numbers[i];
    break;
  }

  // Mark the current number as visited
  visited[numbers[i]] = true;
}

console.log(result); // 3
