//Find second highest frequency number in an array
const numbers = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 5];
let highestFrequency = 0;
let secondHighestFrequency = 0;

const frequencyMap = {}; // Create an empty object to store the frequency of each number

// First loop: Build frequencey map
for (let i = 0; i < numbers.length; i++) {
  const currentNum = numbers[i];
  if (frequencyMap[currentNum]) {
    //Check if the current number is already in the frequency map
    frequencyMap[currentNum]++;
  } else {
    //If it is not, then add it to the frequency map with a frequency of 1
    frequencyMap[currentNum] = 1;
  }
}

// Second loop: Find the first non-repeating element
for (let i = 0; i < numbers.length; i++) {
  const currentNum = numbers[i];
  if (frequencyMap[currentNum] > highestFrequency) {
    //Check if the current number's frequency is greater than the highest frequency found so far
    secondHighestFrequency = highestFrequency; //If it is, then the current highest frequency becomes the second highest frequency
    highestFrequency = frequencyMap[currentNum];
  }
}

console.log(
  `the second highest frequency number is: ${secondHighestFrequency}`,
);


// Note: We solved this problem by referring to ArrayTask 2 and Array Task 11.
// I used same logic as we did in ArrayTask2 to find the second highest frequency number in an array.
// and I used the same logic as we did in ArrayTask11 to find the first non-repeating element in an array.

// Notes: 
/*
==================================================
JAVASCRIPT OBJECT: KEY-VALUE ACCESS
==================================================

1. An object stores data in KEY-VALUE pairs.

Example:

const frequencyMap = {
  1: 1,
  2: 2,
  3: 7,
  4: 4,
  5: 5
};

KEY   = Original array element
VALUE = Frequency (number of occurrences)


2. HOW TO ACCESS AN OBJECT VALUE?

const currentNum = 3;

frequencyMap[currentNum];

JavaScript evaluates this as:

frequencyMap[3];

Output: 7

WHY?

Because 3 is the KEY, and 7 is its
corresponding VALUE.


3. DIFFERENCE BETWEEN THESE EXPRESSIONS:

currentNum
Output: 3
Meaning: Current array element (KEY).

frequencyMap[currentNum]
Output: 7
Meaning: VALUE associated with key 3.

frequencyMap[5]
Output: 5
Meaning: VALUE associated with key 5.


4. HOW DOES IT WORK INSIDE AN IF CONDITION?

if (frequencyMap[currentNum] > highestFrequency)

Suppose:

currentNum = 3;
frequencyMap[3] = 7;
highestFrequency = 5;

JavaScript evaluates the condition as:

if (7 > 5)

Result: TRUE

IMPORTANT:
We are comparing the VALUE (frequency),
not the KEY (array element).


5. HOW TO COMPARE THE KEY INSTEAD?

if (currentNum > highestFrequency)

Here, JavaScript compares the actual
current array element with highestFrequency.


GOLDEN RULE:

object[key]       -> Returns the associated VALUE.
currentNum        -> Holds the current array element.

Square brackets are used to access an
object property through its KEY.

==================================================
*/
