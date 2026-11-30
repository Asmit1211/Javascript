//Find The missing no from an array

// Given:

const numbers = [1, 2, 3, 5, 6, 7, 8, 9, 10];
let sum = 0; //here we can also define the sum outside the function but that is not a good practice!
function ActualSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum; //This return statement means retun the value to the function caller and terminate the function...
}

// log the ActualSum results:
const result = ActualSum(numbers);
console.log(`Actual sum: ${ActualSum(numbers)}`);
console.log(`Actual sum: ${result}`);

// Expected sum of the array
const n = numbers.length + 1; //Here we are adding 1 because the missing number is not included in the array so we need to add 1 to the length of the array to get the correct value of n...
const expectedSum = (n * (n + 1)) / 2;

//Missing number
const missingNumber = expectedSum - result;

console.log("The Missing number is : ", missingNumber);
