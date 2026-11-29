//Arrays
var Array1 = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
var Array2 = [];

for (var i = 0; i < Array1.length; i++) {
  if (Array1[i] % 2 === 0) {
    Array2.push(Array1[i]); // Continue : Used to skip the current iteration of a loop
  } // return b or return;  Only allowed inside a function   // break;   Used to stop a loop
}
console.log(` Array Of Even nos: ${Array2}`);