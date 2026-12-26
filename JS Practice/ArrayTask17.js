// Day 17 – Two Sum in an Unsorted Array

const numbers = [7, 2, 11, 5, 3, 9];
const target = 14;

let found = false;

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    // Your condition here
    if (numbers[i] + numbers[j] === target) {
      found = true;
      console.log(numbers[i], numbers[j]);
      // break;//We can chck all the possible pairs
    }
  }
  // if (found) {
  //   //End the loop just after atleast one valid pair is found!!
  //   break;
}

console.log(found);





//Optimised Solution With Hashmap:
//improved Time and space complexity Than brute force;

const numbers = [7, 2, 11, 5, 3, 9];

const target = 14;

const seen = {};

let found = false;

for (let i = 0; i < numbers.length; i++) {

  const current = numbers[i];

  const complement = target - current;

  if (seen[complement] !== undefined) {

    found = true;

    console.log(seen[complement], current);

  }

  seen[current] = current;

}

console.log(found);

