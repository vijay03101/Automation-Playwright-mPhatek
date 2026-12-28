/*
  DAY 04 - PART 5 : DO WHILE LOOP

  DEFINITION:
    A do while loop runs the code FIRST and checks the condition AFTER.
    So the code always runs AT LEAST ONCE, even if the condition is false.

  SYNTAX:
    do {
        // code to execute
    } while (condition);

  How to run (from the project folder):  node Day04/D05_DoWhileLoop.ts
*/

// Example 1: print numbers 1 to 5
let i = 1;

do {
    console.log(i);         // runs first
    i++;                    // then i increases
} while (i <= 5);           // then the condition is checked

// Example 2: condition is false from the start
// FIX: 'i' was declared twice in the same file, so the second one is now 'j'.
let j = 10;

do {
    console.log("Hello");   // still runs one time
} while (j <= 5);           // 10 <= 5 -> false, so the loop stops

// Note: there is no j++ here. It is safe only because the condition is
// already false. If j started at 1, this loop would never stop.


/*
  RESULT (output in the terminal):

    1
    2
    3
    4
    5
    Hello
*/
