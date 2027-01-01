// Task 7 – Remove Duplicate Characters

const str = "programming";

let result = "";
const seen = {};

for (let i = 0; i < str.length; i++) {
  const current = str[i];

  if (!seen[current]) {
    result = result + current;
    seen[current] = true;
  }
}

console.log(result);