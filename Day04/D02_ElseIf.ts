/*
  DAY 04 - PART 2 : IF - ELSE IF - ELSE

  DEFINITION:
    Used when there are MORE THAN TWO choices.
    Conditions are checked from top to bottom. The first true one runs
    and the rest are skipped. If none is true, 'else' runs.

  SYNTAX:
    if (condition1) {
        // runs when condition1 is true
    } else if (condition2) {
        // runs when condition2 is true
    } else {
        // runs when all conditions are false
    }

  How to run (from the project folder):  node Day04/D02_ElseIf.ts
*/

let marks: number = 40;

if (marks >= 90) {              // 40 >= 90 -> false, check the next one
    console.log("Grade A");
} else if (marks >= 70) {       // 40 >= 70 -> false, check the next one
    console.log("Grade B");
} else if (marks >= 50) {       // 40 >= 50 -> false, go to else
    console.log("Grade C");
} else {                        // no condition was true, so else runs
    console.log("Failed");
}

// Order matters: keep the biggest value first. If (marks >= 50) was first,
// then 95 marks would print "Grade C".


/*
  RESULT (output in the terminal):

    Failed
*/
