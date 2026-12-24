
//String methods


const str: string = " Hello, World!";
const trimstr = str.trim();

// console.log(trimstr);
console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.includes("World"));
console.log(str.startsWith("Hello"));
console.log(str.endsWith("World!"));
console.log(trimstr.indexOf("World"));
console.log(str.slice(0,5));
console.log(str.replace("Welcome","Hello"));
console.log(str.split(" "));





// toUpperCase();
// toLowerCase();
// includes()
// startsWith()
// endsWith()

// replace()
// slice()
// indexOf()
// split()



/*
==========================================================
  DAY 03 - PART 3 : STRING METHODS  (detailed notes)
  (The code above is from class - it is not changed.
   Everything below is extra explanation + examples.)
==========================================================

  How to run this file (from the project folder):
      node Day03/strings.ts

  ------------------------------------------------------
  What are string methods?
  ------------------------------------------------------
  Ready-made functions to CHECK or CHANGE text.
  They do NOT change the original string - they give back a NEW result.

  NOTE: str = " Hello, World!"  starts with a SPACE.
        That space changes some results below - watch carefully!

  Position (index) of each character in trimstr = "Hello, World!":
        H  e  l  l  o  ,     W  o  r  l  d  !
        0  1  2  3  4  5  6  7  8  9  10 11 12
*/

console.log("========== 1) length & trim() ==========");
console.log("str              ->", "[" + str + "]");          // [ Hello, World!]   (space at start)
console.log("trimstr          ->", "[" + trimstr + "]");      // [Hello, World!]    (space removed)
console.log("str.length       ->", str.length);               // 14 (space is also counted)
console.log("trimstr.length   ->", trimstr.length);           // 13

console.log("========== 2) toUpperCase() & toLowerCase() ==========");
console.log("toUpperCase()    ->", trimstr.toUpperCase());    // HELLO, WORLD!
console.log("toLowerCase()    ->", trimstr.toLowerCase());    // hello, world!
console.log("original same?   ->", trimstr);                  // Hello, World!  (not changed)

console.log("========== 3) includes() - is this text inside? ==========");
console.log("includes('World') ->", trimstr.includes("World"));   // true
console.log("includes('world') ->", trimstr.includes("world"));   // false (case-sensitive: w is small)
console.log("includes('Java')  ->", trimstr.includes("Java"));    // false

console.log("========== 4) startsWith() & endsWith() ==========");
console.log("str.startsWith('Hello')     ->", str.startsWith("Hello"));       // false  <- because of the SPACE at start
console.log("trimstr.startsWith('Hello') ->", trimstr.startsWith("Hello"));   // true   <- after trim()
console.log("endsWith('World!')          ->", trimstr.endsWith("World!"));    // true
console.log("endsWith('World')           ->", trimstr.endsWith("World"));     // false  (missing '!')

console.log("========== 5) indexOf() - position of text ==========");
console.log("trimstr.indexOf('World') ->", trimstr.indexOf("World"));   // 7
console.log("str.indexOf('World')     ->", str.indexOf("World"));       // 8 (one more because of the space)
console.log("indexOf('Java')          ->", trimstr.indexOf("Java"));    // -1 (-1 means NOT found)

console.log("========== 6) slice(start, end) - cut a part ==========");
// slice(start, end): takes from 'start' up to 'end' (end is NOT included)
console.log("trimstr.slice(0, 5) ->", trimstr.slice(0, 5));   // Hello
console.log("trimstr.slice(7)    ->", trimstr.slice(7));      // World!  (from 7 till the end)
console.log("str.slice(0, 5)     ->", "[" + str.slice(0, 5) + "]");   // [ Hell]  (space is index 0)

console.log("========== 7) replace(old, new) ==========");
console.log("replace('World','Playwright') ->", trimstr.replace("World", "Playwright"));   // Hello, Playwright!
console.log("replace('Welcome','Hello')    ->", trimstr.replace("Welcome", "Hello"));      // Hello, World!  (no change - 'Welcome' is not in the text)

console.log("========== 8) split(separator) - break into an array ==========");
console.log("trimstr.split(' ') ->", trimstr.split(" "));   // [ 'Hello,', 'World!' ]
console.log("str.split(' ')     ->", str.split(" "));       // [ '', 'Hello,', 'World!' ]  (empty '' because of the space at start)
console.log("trimstr.split(',') ->", trimstr.split(","));   // [ 'Hello', ' World!' ]

console.log("========== 9) Chaining - use 2 methods together ==========");
console.log("str.trim().toUpperCase() ->", str.trim().toUpperCase());   // HELLO, WORLD!


// ======================================================
// 10) Where we use string methods in Playwright
// ======================================================
// We read text from the web page, then check it with string methods.

const pageTitle: string = "  Dashboard - My App  ";     // text read from a page
const currentUrl: string = "https://example.com/dashboard";

console.log("========== PLAYWRIGHT STYLE CHECKS ==========");
console.log("clean title         ->", pageTitle.trim());                       // Dashboard - My App
console.log("title has Dashboard ->", pageTitle.includes("Dashboard"));        // true
console.log("URL is secure       ->", currentUrl.startsWith("https"));         // true
console.log("on dashboard page   ->", currentUrl.endsWith("/dashboard"));      // true


/*
==========================================================
  QUICK SUMMARY
==========================================================
  | Method          | What it does               | Example result        |
  |-----------------|----------------------------|-----------------------|
  | length          | count characters           | 13                    |
  | trim()          | remove spaces start/end    | "Hello, World!"       |
  | toUpperCase()   | all capital                | "HELLO, WORLD!"       |
  | toLowerCase()   | all small                  | "hello, world!"       |
  | includes(x)     | is x inside?               | true / false          |
  | startsWith(x)   | starts with x?             | true / false          |
  | endsWith(x)     | ends with x?               | true / false          |
  | indexOf(x)      | position of x (-1 = none)  | 7                     |
  | slice(s, e)     | cut from s to e (e not in) | "Hello"               |
  | replace(a, b)   | replace a with b           | "Hello, Playwright!"  |
  | split(x)        | break into array at x      | [ 'Hello,', 'World!' ]|

  Remember:
    -> Methods are case-sensitive ("World" is not "world").
    -> Spaces count! Use trim() first when text comes from a web page.

  PRACTICE:
    1. Create const course = "  Playwright Automation  ". Print it trimmed and in uppercase.
    2. Check if it includes "Automation" and starts with "Play" (after trim).
    3. Print the position of "Automation" using indexOf.
    4. Use split(" ") on the trimmed text and print the array.
==========================================================
*/
