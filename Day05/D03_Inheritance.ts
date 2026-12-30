/*
  DAY 05 - PART 3 : INHERITANCE (single and multilevel)

  DEFINITION:
    Inheritance means a child class can REUSE the variables and methods
    of a parent class. We use the 'extends' keyword.

    Single     -> one parent, one child
    Multilevel -> a chain: grandfather -> father -> son

  SYNTAX:
    class Parent { }
    class Child extends Parent { }

  DESIGN:
      SINGLE                     MULTILEVEL

    +----------+               +---------------+
    |  Animal  |               |  GrandFather  |
    |  eat()   |               |  house()      |
    +----------+               +---------------+
         ^                             ^
         | extends                     | extends
    +----------+               +---------------+
    |   Dog    |               |    Father     |
    |  bark()  |               |    car()      |
    +----------+               +---------------+
                                       ^
    Dog can use:                       | extends
    eat() + bark()             +---------------+
                               |     Son       |
                               |   nothing()   |
                               +---------------+

                               Son can use:
                               house() + car() + nothing()

  How to run (from the project folder):  node Day05/D03_Inheritance.ts
*/

// Example 1: single inheritance
class Animal {                            // parent class
    eat() {
        console.log("Animal is eating");
    }
}

class Dog extends Animal {                // child class: gets eat() from Animal
    bark() {
        console.log("Dog barks");
    }
}

const dog = new Dog();
dog.eat();                                // comes from the parent (Animal)
dog.bark();                               // its own method

// Example 2: multilevel inheritance
class GrandFather {
    house() {
        console.log("Grandfather has a big house");
    }
}

class Father extends GrandFather {        // gets house()
    car() {
        console.log("Father has a car");
    }
}

class Son extends Father {                // gets car() and also house()
    nothing() {
        console.log("Son has nothing");
    }
}

const son = new Son();
son.house();                              // from GrandFather
son.car();                                // from Father
son.nothing();                            // its own method

// Inheritance works only from parent to child:
// const father = new Father();
// father.nothing();
// ERROR: Property 'nothing' does not exist on type 'Father'.

// A class can extend only ONE class. 'class Son extends Father, Mother' is an error.


/*
  RESULT (output in the terminal):

    Animal is eating
    Dog barks
    Grandfather has a big house
    Father has a car
    Son has nothing

  REMEMBER:
    Inheritance --> reusing data from parent class --> extends
*/
