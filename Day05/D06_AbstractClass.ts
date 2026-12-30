/*
  DAY 05 - PART 6 : ABSTRACTION - ABSTRACT CLASS

  DEFINITION:
    Abstraction means HIDING THE IMPLEMENTATION (how it works)
    and showing only WHAT it does.

    An abstract class is an incomplete parent class. It can have:
      abstract method -> only the name, no body. The child MUST write the code.
      normal method   -> has a body. The child can use it directly.

  SYNTAX:
    abstract class Parent {
        abstract method1(): void;     // no body
        method2() { }                 // normal method
    }
    class Child extends Parent {
        method1() { }                 // compulsory
    }

  DESIGN:
    +---------------------------------+
    |       Vehicle (abstract)        |   new Vehicle()  not allowed
    |  start()  -> no body            |
    |  stop()   -> "stop the vehicle" |
    +---------------------------------+
                    ^
                    | extends
    +---------------------------------+
    |              Bike               |   new Bike()  allowed
    |  start()  -> "bike started"     |   (must write start)
    |  stop()   -> from Vehicle       |
    +---------------------------------+

  REAL LIFE EXAMPLE:
    You press the start button of a bike and it starts.
    You do not need to know how the engine works inside.

  How to run (from the project folder):  node Day05/D06_AbstractClass.ts
*/

abstract class Vehicle {
    abstract start(): void;                 // no body: every child must write its own start()

    stop() {                                // normal method: same for every child
        console.log("stop the vehicle");
    }
}

class Bike extends Vehicle {
    start() {                               // compulsory, because start() is abstract in Vehicle
        console.log("bike started");
    }
}

const bike = new Bike();
bike.start();                               // Bike's own code
bike.stop();                                // comes from Vehicle

// const v = new Vehicle();
// ERROR: Cannot create an instance of an abstract class.


/*
  RESULT (output in the terminal):

    bike started
    stop the vehicle

  REMEMBER:
    Abstraction --> hiding implementation --> abstract, interface, implements
*/
