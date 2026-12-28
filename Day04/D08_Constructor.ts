/*
  DAY 04 - PART 8 : CONSTRUCTOR

  DEFINITION:
    A constructor is a special method that runs AUTOMATICALLY when an
    object is created with 'new'. It is used to give each object
    its own starting values.
    this -> means the current object

  SYNTAX:
    class ClassName {
        propertyName: type;
        constructor(parameter: type) {
            this.propertyName = parameter;
        }
    }

  How to run (from the project folder):  node Day04/D08_Constructor.ts
*/

class Cars {
    brand: string;                  // no default value, the constructor sets it
    color: string;

    constructor(brand: string, color: string) {
        this.brand = brand;         // this.brand = property, brand = parameter
        this.color = color;
    }
}

const car1 = new Cars("BMW", "Black");      // the constructor runs for car1
const car2 = new Cars("Nissan", "Blue");    // the constructor runs again for car2

console.log(car1.brand);            // brand of the first object
console.log(car2.color);            // color of the second object


/*
  RESULT (output in the terminal):

    BMW
    Blue
*/
