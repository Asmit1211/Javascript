



/*
/*
=========================================================
DAY 6: FIND THE MISSING NUMBER IN AN ARRAY
=========================================================

Problem:
We have an array containing numbers from 1 to 10.
One number is missing from the sequence.
Our task is to find that missing number.

Example:
[1, 2, 3, 4, 5, 6, 8, 9, 10]

Missing number = 7
*/


// -------------------------------------------------------
// PART 1: CORRECT APPROACH
// -------------------------------------------------------

const numbers = [1, 2, 3, 4, 5, 6, 8, 9, 10];


/*
STEP 1: Calculate the actual sum of array elements.

We create a function called actualSum().

A function helps us organize reusable logic.
Here, the function calculates the sum of all numbers
present inside the array.
*/

function actualSum(arr) {

    // 'sum' is a local variable.
    // It can only be accessed inside this function.
    // Every time the function is called, sum starts from 0.

    let sum = 0;

    // Loop through every element of the array.
    for (let i = 0; i < arr.length; i++) {

        // Add the current array element to sum.
        sum += arr[i];
    }

    /*
    RETURN STATEMENT:

    return sum sends the final calculated value back
    to the function caller.

    '''return statement function ke execution me jo bhi value aai thi usse function caller(jaha se function call hua tha) ko bhej deta hai aur function ko terminate kar deta hai.'''

   
    Important points:
    1. return sends the value of sum, not the variable itself.
    2. The caller can store that returned value in another variable.
    3. return immediately terminates the function.
    4. Code written after return inside the same function
       will not execute.
    */

    return sum;
}


/*
STEP 2: Store the returned value.

actualSum(numbers) calls the function and passes
the numbers array as an argument.

The function calculates the sum and returns it.

That returned value is stored in the variable result.

For this array:
result = 48
*/

const result = actualSum(numbers);

console.log(`Actual sum: ${result}`);


/*
STEP 3: Calculate the expected sum.

Formula:
n * (n + 1) / 2

Here, n = 10 because our expected sequence is from 1 to 10.

Expected sequence:
1, 2, 3, 4, 5, 6, 7, 8, 9, 10

Expected sum = 55

IMPORTANT:
n does NOT mean the number of elements currently
present in the array.

It represents the upper limit of the expected sequence.
*/

const n = 10;

const expectedSum = (n * (n + 1)) / 2;

console.log(`Expected sum: ${expectedSum}`);


/*
STEP 4: Find the missing number.

Expected sum = 55
Actual sum   = 48

Missing number = 55 - 48 = 7
*/

const missingNumber = expectedSum - result;

console.log(`Missing number: ${missingNumber}`);


// -------------------------------------------------------
// PART 2: UNDERSTANDING THE MISTAKES
// -------------------------------------------------------

/*
MISTAKE 1: Declaring sum outside the function.

let sum = 0;

function actualSum(arr) {
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

actualSum(numbers);
console.log(sum);


WHY DOES THIS WORK?

Because sum is declared outside the function.
The function can access variables from its outer scope.

This is related to JavaScript's lexical scope.

BUT WHY IS IT NOT A GOOD APPROACH HERE?

Because the function depends on an external variable.

Suppose we call actualSum(numbers) twice.

First call:
sum = 48

Second call:
sum starts from 48 instead of 0.
It adds the array values again.

New sum = 96

This creates an unwanted side effect.

BETTER APPROACH:
Declare let sum = 0 inside the function.

This way, every function call gets its own fresh sum variable.
*/


/*
MISTAKE 2: Trying to access a local variable outside its function.

function actualSum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

console.log(sum);


WHY IS THIS WRONG?

The variable sum was declared using let inside actualSum().

It belongs to the function's local scope.

Therefore, JavaScript cannot access it directly outside
the function.

This will cause:

ReferenceError: sum is not defined

IMPORTANT:
return sum does NOT make the local variable sum accessible
outside the function.

It only sends the VALUE stored in sum back to the caller.

To use that value outside, store the function's returned
value in an outside variable.
*/


/*
MISTAKE 3: Calling the function without storing its result.

actualSum(numbers);
console.log(sum);


WHY IS THIS WRONG?

The function executes and calculates the sum.

But we did not store the returned value anywhere.

The function returns 48, but we simply ignore that value.

CORRECT WAY:

const result = actualSum(numbers);

Now result contains the returned value, 48.

We can use result anywhere in its accessible scope.
*/


/*
MISTAKE 4: Calling the function again inside console.log.

const result = actualSum(numbers);

console.log(`Actual sum: ${actualSum(numbers)}`);
console.log(`Actual sum: ${result}`);


WHAT HAPPENS HERE?

Both statements work, but they do different things.

First console.log:
actualSum(numbers) calls the function AGAIN.
It recalculates the sum and prints 48.

Second console.log:
result already contains 48.
It prints the stored value without calling the function again.

BETTER APPROACH:

If you have already stored the returned value in result,
simply use result.

This avoids unnecessary repeated function calls.
*/


/*
MISTAKE 5: Thinking return creates a new function or
returns every calculation separately.

Example:

function calculate() {
    let sum = 0;

    sum += 10;
    sum += 20;

    return sum;
}

const result = calculate();

console.log(result); // 30


WHAT DOES return sum ACTUALLY DO?

It returns the current value of sum.

It does not return:
- The variable itself.
- Every individual addition.
- A history of all calculations.

It returns the final value, which is 30 in this example.

Also, return immediately terminates the function.
*/


/*
=========================================================
FINAL CONCEPTS TO REMEMBER
=========================================================

1. LOCAL SCOPE:
   Variables declared inside a function using let or const
   cannot be accessed directly outside that function.

2. OUTER SCOPE:
   A function can access variables declared in its outer
   scope, but depending on external variables for calculations
   can create unwanted side effects.

3. RETURN:
   Sends a specified value back to the function caller
   and terminates the function.

4. FUNCTION CALL:
   actualSum(numbers) executes the function.
   The expression evaluates to whatever the function returns.

5. STORING A RETURNED VALUE:
   const result = actualSum(numbers);
   Stores the returned value in result.

6. REUSABILITY:
   Keeping sum local means the function can be called
   multiple times without carrying over the previous sum.

7. TIME COMPLEXITY:
   O(n) because we visit each array element once.

8. SPACE COMPLEXITY:
   O(1) auxiliary space because we use a fixed number
   of variables, regardless of array size.
=========================================================
*/

