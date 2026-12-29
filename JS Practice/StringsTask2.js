//Day 21: Strings Task 2: Reverse String Two Pointers 

const str = "hello";

const chars = [];

for (let i = 0; i < str.length; i++) {
  chars[i] = str[i];
}

let left = 0;
let right = chars.length - 1;

while (left < right) {
  let temp = chars[left];

  chars[left] = chars[right];
  chars[right] = temp;

  left++;
  right--;
}

let reversed = "";

for (let i = 0; i < chars.length; i++) {
  reversed = reversed + chars[i];
}

console.log(reversed);
