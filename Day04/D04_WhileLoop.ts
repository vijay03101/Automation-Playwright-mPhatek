/*
  DAY 04 - PART 4 : WHILE LOOP

  DEFINITION:
    A while loop repeats a block of code AS LONG AS the condition is true.
    The condition is checked BEFORE each round, so if it is false
    at the start, the code never runs.

  SYNTAX:
    while (condition) {
        // code to execute
    }

  How to run (from the project folder):  node Day04/D04_WhileLoop.ts
*/

// Example 1: print numbers 1 to 5
let i = 1;                  // start value

while (i <= 5) {            // checked before every round
    console.log(i);
    i++;                    // increase i; without this the loop never stops
}

// Example 2: print "Hello" 3 times
// FIX: 'i' was declared twice in the same file, so the second one is now 'j'.
let j = 1;

while (j <= 3) {            // runs for j = 1, 2, 3
    console.log("Hello");
    j++;
}


/*
  RESULT (output in the terminal):

    1
    2
    3
    4
    5
    Hello
    Hello
    Hello
*/
