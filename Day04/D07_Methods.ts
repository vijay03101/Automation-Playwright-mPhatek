/*
  DAY 04 - PART 7 : METHODS

  DEFINITION:
    A method is a function written inside a class.
    It tells what the object can DO.
    parameter -> value the method receives (x, y)
    return    -> sends the result back to the place where it was called

  SYNTAX:
    class ClassName {
        methodName(parameter: type) {
            return value;
        }
    }
    objectName.methodName(value);

  How to run (from the project folder):  node Day04/D07_Methods.ts
*/

// CHANGE: 'calculator' -> 'Calculator'. The old name also works, but
//         class names normally start with a capital letter.
class Calculator {
    add(x: number, y: number) {         // takes two numbers
        return x + y;                   // gives back the sum
    }

    subtract(x: number, y: number) {
        return x - y;                   // gives back the difference
    }
}

const calc = new Calculator();          // create the object first

console.log(calc.add(10, 20));          // x = 10, y = 20 -> 10 + 20
console.log(calc.subtract(20, 10));     // x = 20, y = 10 -> 20 - 10


/*
  RESULT (output in the terminal):

    30
    10
*/
