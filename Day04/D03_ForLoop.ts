/*
  DAY 04 - PART 3 : FOR LOOP

  DEFINITION:
    A for loop repeats a block of code. Use it when you KNOW
    how many times the code should run.

  SYNTAX:
    for (initialization; condition; increment) {
        // code to execute
    }

    initialization -> start value, runs only once
    condition      -> checked before every round; loop stops when false
    increment      -> runs after every round (i++ means i = i + 1)

  How to run (from the project folder):  node Day04/D03_ForLoop.ts
*/

// Example 1: print numbers 1 to 5
for (let i = 1; i <= 5; i++) {      // start at 1, stop when i becomes 6
    console.log(i);
}

// Example 2: print every value of an array
const flower = ["roses", "lotus", "jasmin"];

for (let i = 0; i < flower.length; i++) {   // index starts from 0, length is 3, so i = 0, 1, 2
    console.log(flower[i]);                 // flower[0], flower[1], flower[2]
}

// 'let i' is used twice here without an error, because each 'i'
// lives only inside its own for loop.


/*
  RESULT (output in the terminal):

    1
    2
    3
    4
    5
    roses
    lotus
    jasmin
*/
