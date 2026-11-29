// Reverse The elements of an array
const numbers = [10, 20, 30, 40, 50, 60];
console.log(`Original array: ${numbers}`);
let j = numbers.length - 1;
for (let i = 0; i < j; i++) {
  const temp = numbers[i];
  numbers[i] = numbers[j];
  numbers[j] = temp;
  j--;
}

console.log(`Reversed array: ${numbers}`);
