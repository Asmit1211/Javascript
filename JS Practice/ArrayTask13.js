//Given an array of numbers and a target sum, find all pairs of elements whose sum equals the target.
const numbers = [2, 4, 3, 5, 7, 8, 1, 8];
const target = 9;

const pairs = [];
const uniquePairs = [];
for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    // Your logic here
    if (numbers[i] + numbers[j] === target) {
      pairs.push([numbers[i], numbers[j]]);
    }
  }
}

console.log(pairs);

// now we have to remove the duplicate pairs from the pairs array, such as [2, 7] and [7, 2] are the same pair. but heres the twist we are not allowed to use sets. we cant use .sort method either. we can only use loops and if statements to remove the duplicates.
console.log(uniquePairs.length);
for (let i = 0; i < pairs.length; i++) {
  let isDuplicate = false;
  for (let j = 0; j < uniquePairs.length; j++) { // on 1st iteration the inner loop will not run because uniquePairs is empty, so we will push the first pair into uniquePairs. on the 2nd iteration we will check if the current pair is already in uniquePairs, if it is we will set isDuplicate to true and break out of the inner loop. if it is not we will push the current pair into uniquePairs.
    if (
      (pairs[i][0] === uniquePairs[j][0] &&
        pairs[i][1] === uniquePairs[j][1]) ||
      (pairs[i][0] === uniquePairs[j][1] && pairs[i][1] === uniquePairs[j][0])
    ) {
      isDuplicate = true;
      break;
    }
    console.log(pairs[i][0]);
  }
  if (!isDuplicate) {
    uniquePairs.push(pairs[i]);
  }
}
// console.log(uniquePairs);




//NOTE : At first youll not understand the logic of the inner loop, but after you read the whole code and write the dryrun on paper youll understand it. the inner loop is checking if the current pair is already in uniquePairs, if it is we will set isDuplicate to true and break out of the inner loop. if it is not we will push the current pair into uniquePairs.






//Optimized Solution: Hashmap 


const numbers = [2, 4, 3, 5, 7, 8, 1, 8];

const target = 9;

const seen = {};
const seenPairs = {};

const uniquePairs = [];

for (let i = 0; i < numbers.length; i++) {

  const current = numbers[i];

  const complement = target - current;

  if (seen[complement] !== undefined) {

    const pairKey =
      `${Math.min(current, complement)},${Math.max(current, complement)}`;

    if (seenPairs[pairKey] === undefined) {

      uniquePairs.push([complement, current]);

      seenPairs[pairKey] = true;

    }

  }

  seen[current] = true;

}

console.log(uniquePairs);
