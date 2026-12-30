/*
  DAY 05 - PART 1 : ENCAPSULATION (private and public)

  DEFINITION:
    Encapsulation means HIDING DATA inside a class. The data is kept
    private, and outside code can use it only through public methods.

    public  -> can be used anywhere (default, if we write nothing)
    private -> can be used only inside the same class

  SYNTAX:
    class ClassName {
        private variableName: type = value;   // hidden data
        public methodName() {                 // open to everyone
            // use this.variableName here
        }
    }

  DESIGN:
    +--------------------------------+
    |            Employee            |
    +--------------------------------+
    |  - salary : number   (private) |  <--X--  emp.salary     not allowed
    |  + showSal()         (public)  |  <-----  emp.showSal()  allowed
    +--------------------------------+
       - means private,  + means public

  REAL LIFE EXAMPLE:
    ATM: you cannot touch the bank's data directly.
    You can only use the buttons (public methods) on the machine.

  How to run (from the project folder):  node Day05/D01_Encapsulation.ts
*/

class Employee {
    private salary: number = 50000;                       // hidden from outside the class

    public showSal() {                                    // public, so it can be called from outside
        console.log("salary of employee:", this.salary);  // 'this.salary' works because we are inside the class
    }                                                     // FIX: spelling "sallery" -> "salary"
}

const emp = new Employee();     // create the object
emp.showSal();                  // read the private data through the public method

// console.log(emp.salary);
// ERROR: Property 'salary' is private and only accessible within class 'Employee'.
// Note: VS Code shows this error, but 'node' does not check types,
//       so always look for the red underline in the editor.


/*
  RESULT (output in the terminal):

    salary of employee: 50000

  REMEMBER:
    Encapsulation --> hiding data --> private, public
*/
