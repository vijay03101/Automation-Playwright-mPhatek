/*
  DAY 04 - PART 1 : IF and IF ELSE

  DEFINITION:
    if      -> runs the code only when the condition is true.
    if else -> runs the 'if' block when the condition is true,
               and the 'else' block when it is false.

  SYNTAX:
    if (condition) {
        // runs when condition is true
    } else {
        // runs when condition is false
    }

  How to run (from the project folder):  node Day04/D01_IfElse.ts
*/

// Example 1: only if
let age: number = 25;

if (age >= 18) {                              // 25 >= 18 -> true, so the block runs
    console.log("you are eligible to vote");
}

// Example 2: if else
// FIX: 'age' was declared twice. The same name cannot be declared again
//      with 'let' in one file, so the second one is now 'age2'.
let age2: number = 16;

if (age2 >= 18) {                             // 16 >= 18 -> false, so this block is skipped
    console.log("you are eligible to vote");
} else {                                      // else runs because the condition is false
    console.log("not eligible");              // FIX: spelling "eligibel" -> "eligible"
}


/*
  RESULT (output in the terminal):

    you are eligible to vote
    not eligible
*/
