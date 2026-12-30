/*
  DAY 05 - PART 4 : POLYMORPHISM - METHOD OVERRIDING

  DEFINITION:
    Polymorphism means MANY FORMS: the same method name works in different ways.
    There are two types: overriding (this file) and overloading (next file).

    Method overriding -> the child class writes its OWN version of a method
                         that already exists in the parent class.

  SYNTAX:
    class Parent {
        methodName() { }
    }
    class Child extends Parent {
        override methodName() { }     // same name, new code
    }

  DESIGN:
                 +------------------+
                 |       Bank       |
                 |  ROI() -> 6%     |
                 +------------------+
                    ^            ^
            extends |            | extends
        +----------------+   +------------------+
        |      SBI       |   |      ICICI       |
        |  ROI() -> 7%   |   |  ROI() -> 7.5%   |
        +----------------+   +------------------+

    Same method ROI(), but a different answer from each class.

  How to run (from the project folder):  node Day05/D04_MethodOverriding.ts
*/

class Bank {
    ROI() {                                       // ROI = Rate Of Interest
        console.log("General ROI is 6%");
    }
}

class SBI extends Bank {
    override ROI() {                              // replaces the parent's ROI() for SBI
        console.log("SBI ROI is 7%");
    }
}

class ICICI extends Bank {
    override ROI() {                              // replaces the parent's ROI() for ICICI
        console.log("ICICI ROI is 7.5%");
    }
}

const bank = new Bank();
const sbi = new SBI();
const icici = new ICICI();

bank.ROI();       // parent's own version
sbi.ROI();        // SBI version
icici.ROI();      // ICICI version

// Why write 'override'? If the method name is spelled wrong, for example
// 'override RIO()', VS Code shows an error because Bank has no RIO().


/*
  RESULT (output in the terminal):

    General ROI is 6%
    SBI ROI is 7%
    ICICI ROI is 7.5%

  REMEMBER:
    Polymorphism --> many forms --> override, overload
    Overriding   --> same method, parent and child class
*/
