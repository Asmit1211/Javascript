// Day5
//filter unique elements from an array

const Numbers = [1, 2, 3, 2, 4, 5, 1, 6, 3, 7];
const UniqueNumbers = [];

for (let i = 0; i < Numbers.length; i++) {
  if (!UniqueNumbers.includes(Numbers[i])) {
    UniqueNumbers.push(Numbers[i]);
  }
}
console.log(`Unique numbers: ${UniqueNumbers}`);
