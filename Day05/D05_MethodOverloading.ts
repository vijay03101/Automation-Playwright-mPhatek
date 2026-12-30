/*
  DAY 05 - PART 5 : POLYMORPHISM - METHOD OVERLOADING

  DEFINITION:
    Method overloading means ONE method name in the SAME class
    that accepts DIFFERENT types (or a different number) of parameters.

  SYNTAX:
    class ClassName {
        methodName(a: number): number;     // signature 1 (no body)
        methodName(a: string): string;     // signature 2 (no body)

        methodName(a: any): any {          // only ONE real method with code
            return a;
        }
    }

  DESIGN:
                          +--------------------------+
    add(10, 20)    ---->  |        Calculator        |  ---->  30
                          |                          |
                          |  add(number, number)     |
                          |  add(string, string)     |
                          |                          |
    add("hello",   ---->  |  one body: return a + b  |  ---->  helloworld
        "world")          +--------------------------+

  OVERRIDING vs OVERLOADING:
    Overriding  -> parent and child class, SAME parameters, new code
    Overloading -> same class, DIFFERENT parameters, one shared body

  How to run (from the project folder):  node Day05/D05_MethodOverloading.ts
*/

class Calculator {                              // FIX: spelling "calcuLator" -> "Calculator"
    add(a: number, b: number): number;          // way 1: two numbers
    add(a: string, b: string): string;          // way 2: two strings

    add(a: any, b: any): any {                  // the real method, used by both ways
        return a + b;                           // numbers are added, strings are joined
    }
}

const calc = new Calculator();
console.log(calc.add(10, 20));                  // way 1 -> 30
console.log(calc.add("hello", "world"));        // way 2 -> helloworld

// calc.add(10, "world");
// ERROR: No overload matches this call. (number + string is not in the list)


/*
  RESULT (output in the terminal):

    30
    helloworld

  REMEMBER:
    Overloading --> same method name, different parameters
*/
