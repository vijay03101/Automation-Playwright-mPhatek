/*
  DAY 05 - PART 7 : ABSTRACTION - INTERFACE

  DEFINITION:
    An interface is a RULE LIST (contract) for a class. It only says which
    variables and methods must be there. It has no code inside.
    A class follows it with the 'implements' keyword.

  SYNTAX:
    interface InterfaceName {
        variable: type;
        method(): void;
    }
    class ClassName implements InterfaceName {
        // must have everything from the interface
    }

  DESIGN:
    +---------------------------+
    |     Login (interface)     |
    |  usern : string           |   only rules, no code
    |  passw : string           |
    |  login() : void           |
    +---------------------------+
                  ^
                  : implements
    +---------------------------+
    |     UserLogin (class)     |
    |  usern = "admin"          |   real values and real code
    |  passw = "12345"          |
    |  login() { ... }          |
    +---------------------------+

  ABSTRACT CLASS vs INTERFACE:
    Abstract class -> can have normal methods with code, uses 'extends',
                      a class can extend only one
    Interface      -> only rules, no code, uses 'implements',
                      a class can implement many (implements A, B)

  How to run (from the project folder):  node Day05/D07_Interface.ts
*/

interface Login {
    usern: string;
    passw: string;                      // FIX: "Passw" -> "passw" (variable names start with a small letter)

    login(): void;                      // void means the method returns nothing
}

class UserLogin implements Login {      // must have usern, passw and login()
    usern = "admin";
    passw = "12345";                    // practice value only; never keep a real password in code

    login() {
        console.log("logged in successfully");
    }
}

const user = new UserLogin();
user.login();

// If login() is removed from UserLogin:
// ERROR: Class 'UserLogin' incorrectly implements interface 'Login'.


/*
  RESULT (output in the terminal):

    logged in successfully

  ----------------------------------------------------------
  OOPS SUMMARY (all 4 concepts)
  ----------------------------------------------------------
    Encapsulation --> hiding data                       --> private, public
    Inheritance   --> reusing data from parent class    --> extends
    Polymorphism  --> many forms                        --> override, overload
    Abstraction   --> hiding implementation             --> abstract, interface, implements
*/
