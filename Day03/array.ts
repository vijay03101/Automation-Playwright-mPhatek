
//array

const browser1 = "Chrome"  //[0]
const browser2 = "Firefox" //[1]
const browser3 = "Safari" //[2]

const browsers : string[] = ["Chrome", "Firefox", "Safari"];

// Push
// Pop
// unshift
// shift
// array index value

const cart: string[]= ["Laptop", "Mouse"]

cart.push("Bag");
console.log(cart);

cart.pop()
console.log(cart);

cart.unshift("Keyboard")
console.log(cart);

cart.shift()
console.log(cart);

cart[1] = "Headphones"
console.log(cart);











/*
==========================================================
  DAY 03 - PART 1 : ARRAYS  (detailed notes)
  (The code above is from class - it is not changed.
   Everything below is extra explanation + examples.)
==========================================================

  How to run this file (from the project folder):
      node Day03/array.ts

  ------------------------------------------------------
  1) What is an array?
  ------------------------------------------------------
  An array is a LIST of values stored in ONE variable.
  Values are written inside [ ] and separated by commas.

      Without array -> 3 variables : browser1, browser2, browser3
      With array    -> 1 variable  : browsers = ["Chrome", "Firefox", "Safari"]

  string[]  means "array of strings"
  number[]  means "array of numbers"
  boolean[] means "array of true/false values"

  ------------------------------------------------------
  2) Index = position of each value (starts from 0)
  ------------------------------------------------------
        "Chrome"   "Firefox"   "Safari"
          [0]         [1]         [2]
*/

console.log("========== ARRAY: INDEX ==========");
console.log("browsers        ->", browsers);          // [ 'Chrome', 'Firefox', 'Safari' ]
console.log("browsers[0]     ->", browsers[0]);       // Chrome   (first value)
console.log("browsers[1]     ->", browsers[1]);       // Firefox
console.log("browsers[2]     ->", browsers[2]);       // Safari   (last value)
console.log("browsers.length ->", browsers.length);   // 3        (how many values)

// Last value = index (length - 1)
console.log("last value      ->", browsers[browsers.length - 1]);   // Safari

// Index that does not exist gives 'undefined' (no value)
console.log("browsers[5]     ->", browsers[5]);       // undefined


// ======================================================
// 3) Array methods (step by step, with return values)
// ======================================================
//   push()    -> add at the END        -> returns the new length
//   pop()     -> remove from the END   -> returns the removed value
//   unshift() -> add at the START      -> returns the new length
//   shift()   -> remove from the START -> returns the removed value

console.log("========== ARRAY: METHODS ==========");
const shoppingList: string[] = ["Laptop", "Mouse"];
console.log("start           ->", shoppingList);          // [ 'Laptop', 'Mouse' ]

const newLength = shoppingList.push("Bag");
console.log("push('Bag')     ->", shoppingList);          // [ 'Laptop', 'Mouse', 'Bag' ]
console.log("push returned   ->", newLength);             // 3

const removedLast = shoppingList.pop();
console.log("pop()           ->", shoppingList);          // [ 'Laptop', 'Mouse' ]
console.log("pop removed     ->", removedLast);           // Bag

shoppingList.unshift("Keyboard");
console.log("unshift('Keyboard') ->", shoppingList);      // [ 'Keyboard', 'Laptop', 'Mouse' ]

const removedFirst = shoppingList.shift();
console.log("shift()         ->", shoppingList);          // [ 'Laptop', 'Mouse' ]
console.log("shift removed   ->", removedFirst);          // Keyboard

// Change a value using its index
shoppingList[1] = "Headphones";
console.log("[1] = 'Headphones' ->", shoppingList);       // [ 'Laptop', 'Headphones' ]

// We can push more than one value at once
shoppingList.push("Charger", "Pendrive");
console.log("push 2 values   ->", shoppingList);          // [ 'Laptop', 'Headphones', 'Charger', 'Pendrive' ]
console.log("length now      ->", shoppingList.length);   // 4


// ======================================================
// 4) Array of numbers
// ======================================================
console.log("========== ARRAY: NUMBERS ==========");
const marks: number[] = [78, 85, 92];
console.log("marks           ->", marks);                 // [ 78, 85, 92 ]
console.log("first mark      ->", marks[0]);              // 78
console.log("marks[0] + marks[1] ->", marks[0] + marks[1]);   // 163


// ======================================================
// 5) Type safety with arrays
// ======================================================
// shoppingList is string[], so only strings are allowed:

// shoppingList.push(10);
// ERROR: Argument of type 'number' is not assignable to parameter of type 'string'.


// ======================================================
// 6) const array - why can we still change it?
// ======================================================
// const means: we cannot give the variable a NEW array.
// But we CAN add, remove and change the items inside it.

// shoppingList = ["Phone"];
// ERROR: Cannot assign to 'shoppingList' because it is a constant.


/*
==========================================================
  QUICK SUMMARY
==========================================================
  | Method     | Where   | Action  | Returns         |
  |------------|---------|---------|-----------------|
  | push()     | END     | add     | new length      |
  | pop()      | END     | remove  | removed value   |
  | unshift()  | START   | add     | new length      |
  | shift()    | START   | remove  | removed value   |
  | arr[i] = x | index i | change  | -               |

  Index starts from 0.  Last index = length - 1.

  PRACTICE:
    1. Create colors: string[] = ["Red", "Green", "Blue"] and print the 2nd color.
    2. push "Yellow", then pop it, and print the array after each step.
    3. Change "Green" to "Black" using its index.
    4. Print the last color using length - 1.
==========================================================
*/
