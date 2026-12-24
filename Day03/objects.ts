
// const student = {
//     name: "John Doe",
//     age: 20,
//     isEnrolled: true
// };

// console.log(student.name)

// student.age =21;
// console.log(student);


const users = [
    {
    username: "JohnDoe",
    password: "password123",
    canlogin: true
    },
    {
    username: "JaneSmith",
    password: "password123",
    canlogin: true
    },
    {
    username: "AliceJohnson",
    password: "password123",
    canlogin: true
    }
]

console.log(users[0].username);
console.log(users.length)


/*
==========================================================
  DAY 03 - PART 2 : OBJECTS & ARRAY OF OBJECTS  (detailed notes)
  (The code above is from class - it is not changed.
   Everything below is extra explanation + examples.)
==========================================================

  How to run this file (from the project folder):
      node Day03/objects.ts

  ------------------------------------------------------
  1) What is an object?
  ------------------------------------------------------
  An object stores RELATED data about ONE thing
  as  key : value  pairs, inside { }.

      const employee = {
          empName: "Rahul",    <- key: empName   value: "Rahul"
          empId: 101,          <- key: empId     value: 101
          isActive: true       <- key: isActive  value: true
      };

  Array  [ ] -> list of values, read by INDEX  -> browsers[0]
  Object { } -> details of one thing, read by KEY -> employee.empName
*/

console.log("========== OBJECT: READ ==========");
const employee = {
    empName: "Rahul",
    empId: 101,
    isActive: true
};

console.log("employee         ->", employee);            // { empName: 'Rahul', empId: 101, isActive: true }
console.log("employee.empName ->", employee.empName);    // Rahul
console.log("employee.empId   ->", employee.empId);      // 101
console.log("employee.isActive ->", employee.isActive);   // true


// ======================================================
// 2) Change a value
// ======================================================
console.log("========== OBJECT: CHANGE ==========");
employee.empId = 202;
console.log("after empId = 202 ->", employee);           // { empName: 'Rahul', empId: 202, isActive: true }

employee.isActive = false;
console.log("after isActive = false ->", employee.isActive);   // false

// TypeScript remembers the type of each key:
// employee.empId = "two hundred";
// ERROR: Type 'string' is not assignable to type 'number'.

// We cannot add a NEW key that was not there at the start:
// employee.salary = 50000;
// ERROR: Property 'salary' does not exist on type '{ empName: string; empId: number; isActive: boolean; }'.


// ======================================================
// 3) Object with a type written by us
// ======================================================
// We can tell TypeScript the shape (keys + types) of the object.

const trainer: { trainerName: string; experience: number } = {
    trainerName: "Vijay",
    experience: 5
};
console.log("========== OBJECT: WITH TYPE ==========");
console.log("trainer          ->", trainer);              // { trainerName: 'Vijay', experience: 5 }
console.log("experience       ->", trainer.experience);   // 5


// ======================================================
// 4) Array of objects (list where each item is an object)
// ======================================================
// 'users' (created above in class) is an array of 3 objects:
//
//      users[0] -> { username: "JohnDoe",      ... }
//      users[1] -> { username: "JaneSmith",    ... }
//      users[2] -> { username: "AliceJohnson", ... }
//
// To read a value: first INDEX, then KEY  ->  users[1].username

console.log("========== ARRAY OF OBJECTS ==========");
console.log("users[0]          ->", users[0]);            // { username: 'JohnDoe', password: 'password123', canlogin: true }
console.log("users[1].username ->", users[1].username);   // JaneSmith
console.log("users[2].username ->", users[2].username);   // AliceJohnson
console.log("users[0].password ->", users[0].password);   // password123
console.log("users[0].canlogin ->", users[0].canlogin);   // true
console.log("users.length      ->", users.length);        // 3
console.log("last user         ->", users[users.length - 1].username);   // AliceJohnson

// Change a value inside the array of objects
users[2].canlogin = false;
console.log("after users[2].canlogin = false ->", users[2]);   // { username: 'AliceJohnson', password: 'password123', canlogin: false }


// ======================================================
// 5) Where we use this in Playwright
// ======================================================
// Test data (URL, username, password) is kept in an object,
// and many test users are kept in an array of objects.

const loginData = {
    url: "https://example.com/login",
    username: "admin",
    password: "admin123"
};
console.log("========== PLAYWRIGHT STYLE TEST DATA ==========");
console.log("open URL  ->", loginData.url);         // https://example.com/login
console.log("type user ->", loginData.username);    // admin
console.log("type pass ->", loginData.password);    // admin123
// Later in Playwright:  await page.goto(loginData.url);


/*
==========================================================
  QUICK SUMMARY
==========================================================
  Object            : { key: value, key: value }
  Read a value      : obj.key            -> employee.empName
  Change a value    : obj.key = newValue -> employee.empId = 202
  Array of objects  : [ {..}, {..}, {..} ]
  Read from it      : arr[index].key     -> users[1].username

  PRACTICE:
    1. Create an object 'mobile' with brand, price (number) and is5G (boolean). Print each value.
    2. Change the price and print the whole object.
    3. Create an array 'products' with 3 objects (productName, price). Print the 2nd product's name.
    4. Print how many products there are using length.
==========================================================
*/
