/*
  DAY 04 - PART 6 : CLASS and OBJECT

  DEFINITION:
    class    -> a blueprint (template) used to create objects.
    object   -> the real thing created from a class using 'new'.
    property -> a variable that belongs to a class (brand, color).

  SYNTAX:
    class ClassName {
        propertyName: type = value;
    }
    const objectName = new ClassName();

  How to run (from the project folder):  node Day04/D06_Class.ts
*/

class Car {
    brand: string = "Suzuki";   // property with a default value
    color: string = "Black";    // property with a default value
}

const myCar = new Car();        // 'new' creates an object from the class

console.log(myCar.brand);       // read a property: object.property
console.log(myCar.color);


/*
  RESULT (output in the terminal):

    Suzuki
    Black
*/
