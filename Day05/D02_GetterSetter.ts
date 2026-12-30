/*
  DAY 05 - PART 2 : GETTER AND SETTER (part of Encapsulation)

  DEFINITION:
    getter (get) -> a special method to READ private data.
    setter (set) -> a special method to CHANGE private data.
                    We can check the value before saving it.

  SYNTAX:
    get name() {
        return this.variable;
    }

    set name(value: type) {       // a setter takes exactly one value
        this.variable = value;
    }

  DESIGN:
      outside code                       class Bankacc
    +----------------------+         +-------------------------+
    | account.getBalance   | <-----  | get getBalance()        |
    |                      |         |        ^                |
    |                      |         |  - balance (private)    |
    |                      |         |        ^                |
    | account.deposit = 50 | ----->  | set deposit(amount)     |
    |                      |         |   only if amount > 0    |
    +----------------------+         +-------------------------+

  How to run (from the project folder):  node Day05/D02_GetterSetter.ts
*/

class Bankacc {
    private balance: number = 100000;     // cannot be changed directly from outside

    get getBalance() {                    // getter: gives the balance
        return this.balance;
    }

    set deposit(amount: number) {         // setter: adds money to the balance
        if (amount > 0) {                 // check: only a positive amount is accepted
            this.balance += amount;       // same as this.balance = this.balance + amount
        }
    }
}

const account = new Bankacc();

console.log(account.getBalance);    // getter is used WITHOUT ( ), like a variable
account.deposit = 50000;            // setter is used with =, not deposit(50000)
console.log(account.getBalance);    // 100000 + 50000 = 150000

// Example 2: a wrong value is ignored by the setter
account.deposit = -500;             // -500 > 0 -> false, so the balance is not changed
console.log(account.getBalance);    // still 150000


/*
  RESULT (output in the terminal):

    100000
    150000
    150000

  REMEMBER:
    get --> read private data,  set --> change private data safely
*/
