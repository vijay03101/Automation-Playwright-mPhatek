
/*
let age : number = 25;
age = 30; // This will cause a TypeScript error because 'age' is inferred as a number type.


//var
var EmployeeName : string = "Rahul";
console.log(EmployeeName);

var EmployeeName : string = "Amit";
console.log(EmployeeName);


//let

let age: number = 25;
console.log(age);

age = 30;
console.log(age); 
*/




/*
==========================================================
  DAY 02 - PART 1 : VARIABLES IN TYPESCRIPT (var & let)
==========================================================

  How to run this file (from the project folder):
      node Day02/var.ts

  ------------------------------------------------------
  1) What is a variable?
  ------------------------------------------------------
  A variable is a NAMED BOX that stores a value.
  We can read the value later and (sometimes) change it.

      let age : number = 25;
       |   |     |       |
       |   |     |       +--> value stored in the box
       |   |     +----------> data type (what kind of value)
       |   +----------------> variable name
       +--------------------> keyword (var / let / const)

  TypeScript has 3 keywords to create a variable:
      var    -> old way (avoid in new code)
      let    -> value CAN change later
      const  -> value can NOT change (see const.ts)
*/


// ======================================================
// 2) var  (old way)
// ======================================================
// - Value can be changed.
// - Same name can be DECLARED AGAIN  -> this can cause bugs.
// - It is "function scoped" (not block scoped).

var EmployeeName: string = "Rahul";
console.log("var  ->", EmployeeName);   // Rahul

var EmployeeName: string = "Amit";      // re-declared again - NO error with var
console.log("var  ->", EmployeeName);   // Amit

// Problem: in a big file you may re-declare by mistake
// and silently overwrite an old value.


// ======================================================
// 3) let  (modern way - use this when value changes)
// ======================================================
// - Value CAN be changed (re-assigned).
// - Same name can NOT be declared again in the same block.

let age: number = 25;
console.log("let  ->", age);            // 25

age = 30;                               // re-assign: allowed
console.log("let  ->", age);            // 30

// let age: number = 40;
// ERROR: Cannot redeclare block-scoped variable 'age'.


// ======================================================
// 4) Type safety - TypeScript checks the data type
// ======================================================
// 'age' is a number, so we can only store numbers in it.

// age = "thirty";
// ERROR: Type 'string' is not assignable to type 'number'.

// Type inference: if we do not write the type,
// TypeScript guesses it from the first value.
let city = "Pune";        // TypeScript understands: city is a string
// city = 100;            // ERROR: Type 'number' is not assignable to type 'string'.
console.log("city ->", city);


// ======================================================
// 5) Block scope : var vs let
// ======================================================
// A "block" is code inside { }  (if, for, etc.)

if (true) {
    var insideVar = "I am var";
    let insideLet = "I am let";
    console.log("inside block ->", insideLet);  // works inside the block
}

console.log("outside block ->", insideVar);     // works - var leaks outside the block
// console.log(insideLet);
// ERROR: Cannot find name 'insideLet'.  (let stays inside its block)


/*
==========================================================
  QUICK SUMMARY
==========================================================
  | Feature                  | var      | let      |
  |--------------------------|----------|----------|
  | Change value (re-assign) | Yes      | Yes      |
  | Declare same name again  | Yes (!)  | No       |
  | Scope                    | Function | Block {} |
  | Use in new code?         | Avoid    | Yes      |

  Rule to remember:
    -> Use const by default.
    -> Use let only when the value must change.
    -> Do not use var.

  PRACTICE:
    1. Create a let variable 'salary' = 50000, then change it to 60000 and print both.
    2. Try storing a string in 'salary' and read the error message.
    3. Create a var inside an if-block and print it outside. Then try the same with let.
==========================================================
*/
