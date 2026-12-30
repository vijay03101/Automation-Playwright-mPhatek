# Playwright with TypeScript: Class Practice

Day-wise TypeScript code, notes and assignments from the Playwright with TypeScript class.
The lessons so far cover TypeScript basics. Playwright itself is not installed in this project yet.

## Requirements

- [Node.js](https://nodejs.org) 22.18 or newer, which can run `.ts` files directly. Check with `node -v`.
- VS Code (recommended)

## Run a lesson file

From the project folder, no install needed:

```bash
node Day04/D01_IfElse.ts
```

## Lessons

### Day 02: Variables and functions

| File | Topic |
|---|---|
| [var.ts](Day02/var.ts) | Variables |
| [const.ts](Day02/const.ts) | const, data types and functions |

### Day 03: Arrays, objects and strings

| File | Topic |
|---|---|
| [array.ts](Day03/array.ts) | Arrays and array methods |
| [objects.ts](Day03/objects.ts) | Objects and array of objects |
| [strings.ts](Day03/strings.ts) | String methods |

### Day 04: Conditions, loops and classes

Each file has the definition, syntax, commented code and the result at the bottom.

| File | Topic |
|---|---|
| [D01_IfElse.ts](Day04/D01_IfElse.ts) | if, if else |
| [D02_ElseIf.ts](Day04/D02_ElseIf.ts) | if, else if, else |
| [D03_ForLoop.ts](Day04/D03_ForLoop.ts) | for loop |
| [D04_WhileLoop.ts](Day04/D04_WhileLoop.ts) | while loop |
| [D05_DoWhileLoop.ts](Day04/D05_DoWhileLoop.ts) | do while loop |
| [D06_Class.ts](Day04/D06_Class.ts) | Class and object |
| [D07_Methods.ts](Day04/D07_Methods.ts) | Methods |
| [D08_Constructor.ts](Day04/D08_Constructor.ts) | Constructor |

## Notes and assignments (PDF)

| Day | Notes | Assignment |
|---|---|---|
| 02 | [Notes](ClassNotes_Assignment/Notes/Day%2002%20Notes.pdf) | [Assignment](ClassNotes_Assignment/Assignment/Day%2002%20Assignment.pdf) |
| 03 | [Notes](ClassNotes_Assignment/Notes/Day%2003%20Notes.pdf) | [Assignment](ClassNotes_Assignment/Assignment/Day%2003%20Assignment.pdf) |
| 04 | [Notes](ClassNotes_Assignment/Notes/Day%2004%20Notes.pdf) | [Assignment](ClassNotes_Assignment/Assignment/Day%2004%20Assignment.pdf) |

Write your answers in a new folder for that day, for example `Day04_Assignment/assignment.ts`.

## Hello World sample

`src/index.ts` is a small sample that is compiled before it runs:

```bash
npm install
npm run dev
```

It prints `Hello, World!`.

- `npm run build`: compile `src/` to `dist/`
- `npm start`: run the compiled code
- `npm run dev`: compile and run
