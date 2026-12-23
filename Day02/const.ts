// //const
// const companyName: string = "mphatek";
// console.log(companyName);

// companyName = "Genasys"

//data

// let personName: string = "Rahul";

// let age : number = 25;

// let isEmployed : boolean = true;

//function

// function greet() {
//     console.log("Hello, welcome to TypeScript!");
// }

// greet();

// function greetUser(name: string) {
//     console.log("Hello " + name);
// }

// greetUser("Rahul"); //argument
// greetUser("Amit");

// function addnum(a: number, b: number) : number {
//     return (a + b);
// }

// let result = addnum(10, 20);
// console.log(result);

// //arrow function

// const greet = () => {
//     console.log("Hello, welcome to TypeScript!");
// }

// greet();





/*
==========================================================
  DAY 02 - PART 2 : const, DATA TYPES & FUNCTIONS
==========================================================

  How to run this file (from the project folder):
      node Day02/const.ts
*/


// ======================================================
// 1) const  (constant - value can NOT change)
// ======================================================
// - Must give a value at the time of declaring.
// - Can NOT re-assign later.
// - Use const for values that stay the same (URL, company name, etc.)

const companyName: string = "mphatek";
console.log("Company ->", companyName);

// companyName = "Genasys";
// ERROR: Cannot assign to 'companyName' because it is a constant.

// const pi: number;
// ERROR: 'const' declarations must be initialized.

// In Playwright tests we often use const, for example:
const baseUrl: string = "https://example.com";
console.log("Base URL ->", baseUrl);


// ======================================================
// 2) Basic data types
// ======================================================
//   string  -> text, written inside " " or ' '
//   number  -> any number (whole or decimal)
//   boolean -> only true or false

let personName: string = "Rahul";
let personAge: number = 25;
let salary: number = 45000.50;
let isEmployed: boolean = true;

console.log("Name     ->", personName);
console.log("Age      ->", personAge);
console.log("Salary   ->", salary);
console.log("Employed ->", isEmployed);

// Joining text and values:
console.log("Name is " + personName + " and age is " + personAge);  // using +
console.log(`Name is ${personName} and age is ${personAge}`);        // template string (backticks)


// ======================================================
// 3) Functions
// ======================================================
// A function is a BLOCK OF CODE with a name.
// Write once -> call (use) many times.
//
//   function functionName(parameters) : returnType {
//       // code
//   }

// 3a) Function without parameters
function greet() {
    console.log("Hello, welcome to TypeScript!");
}

greet();          // calling the function
greet();          // can call again


// 3b) Function with a parameter
//   Parameter = variable in the function definition  (name)
//   Argument  = actual value we pass while calling   ("Rahul")
function greetUser(name: string) {
    console.log("Hello " + name);
}

greetUser("Rahul");   // "Rahul" is the argument
greetUser("Amit");

// greetUser(10);
// ERROR: Argument of type 'number' is not assignable to parameter of type 'string'.


// 3c) Function with parameters and a RETURN value
//   ': number' after ( ) means this function gives back a number.
//   'return' sends the result back to the caller.
function addNum(a: number, b: number): number {
    return a + b;
}

let result = addNum(10, 20);
console.log("Sum ->", result);           // 30
console.log("Sum ->", addNum(5, 7));     // 12


// 3d) void - function that returns nothing
function printLine(): void {
    console.log("----------------------");
}

printLine();


// ======================================================
// 4) Arrow functions  (short way to write a function)
// ======================================================
//   const functionName = (parameters) : returnType => { code }

const greetArrow = () => {
    console.log("Hello from arrow function!");
};

greetArrow();

// Arrow function with parameters and return
const multiply = (a: number, b: number): number => {
    return a * b;
};

console.log("Multiply ->", multiply(4, 5));   // 20

// One-line arrow function: no { } and no 'return' needed
const square = (n: number): number => n * n;

console.log("Square ->", square(6));          // 36


/*
==========================================================
  QUICK SUMMARY
==========================================================
  const    -> value never changes, must be given at start
  string   -> "text"
  number   -> 10, 25.5
  boolean  -> true / false

  Normal function : function add(a: number, b: number): number { return a + b; }
  Arrow function  : const add = (a: number, b: number): number => a + b;

  Parameter -> name in the function definition
  Argument  -> value passed while calling
  return    -> sends a value back
  void      -> function returns nothing

  PRACTICE:
    1. Create a const 'trainerName' and try to change it. Read the error.
    2. Write a function 'subtract(a, b)' that returns a - b.
    3. Write an arrow function 'isAdult(age)' that returns true if age >= 18.
    4. Write a function 'fullName(first, last)' that returns "first last".
==========================================================
*/
