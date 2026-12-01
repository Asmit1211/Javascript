//Arrays filter odd no.s
var numbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
var FilteredArr = [];

for (var i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    FilteredArr.push(numbers[i]); // Used to skip the current iteration of a loop
  } // return b; return;  Only allowed inside a function   // break;   Used to stop a loop
}

console.log(` odd numbers in array: ${FilteredArr}`);
