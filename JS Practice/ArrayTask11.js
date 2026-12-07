// Task 11: Find the First Non-Repeating Element

/*
const numbers = [4, 5, 1, 2, 1, 4, 5, 3];
// let count = 0;

let target = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    count = 0;
    for(let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
            count++;
        }  
    }
    if (count === 1) {
        target = numbers[i];
        break;
    }
}

console.log(`The first non-repeating element is: ${target}`); // Output: 2

// console.log(`The first non-repeating element is: ${target}`); // Output: 2

*/

const numbers = [4, 5, 1, 2, 1, 4, 5, 3];

const frequencyMap = {};

// First loop: Build frequencey map
for (let i = 0; i< numbers.length; i++) {
    const num = numbers[i];
    if (frequencyMap[num]) {
        frequencyMap[num]++;
    } else {
        frequencyMap[num] = 1;
    }
}

// Second loop: Find the first non-repeating element
for (let i = 0; i < numbers.length; i++) {
    const num = numbers[i];
    if (frequencyMap[num] === 1) {
        console.log(`The first non-repeating element is: ${num}`);
        break;
    }
}
