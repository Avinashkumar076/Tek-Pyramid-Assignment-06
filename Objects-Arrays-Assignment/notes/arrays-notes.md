# Section B: Arrays — Complete Deep Dive

---

## B.1 What Are Arrays?

### Definition

An Array in JavaScript is a special type of object used to store ordered collections of values. Unlike plain objects where data is accessed using named keys, arrays store data in indexed positions starting from index `0`. Arrays are dynamic in nature — they can grow or shrink in size, and they can hold values of any data type including numbers, strings, booleans, objects, functions, or even other arrays.

Key characteristics of arrays:
- Arrays are reference types, just like objects
- Array elements are accessed using numeric indices starting from `0`
- Arrays are zero-indexed — the first element is at index `0`, the last is at index `length - 1`
- Arrays are dynamic — there is no fixed size, elements can be added or removed at any time
- Arrays can hold mixed data types in the same array
- Arrays in JavaScript are objects internally — `typeof []` returns `"object"`

In JavaScript, arrays are used for:
- Storing lists of items such as users, products, or orders
- Working with API response data which commonly returns arrays
- Performing data transformations using methods like `map`, `filter`, and `reduce`
- Implementing queues, stacks, and other data structures

### Syntax

```js
// Array literal — most common
const arrayName = [value1, value2, value3];

// Array constructor
const arrayName = new Array(value1, value2, value3);
```

### Example

```js
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "hello", true, { name: "Avinash" }, [1, 2]];
```

### Explanation

- `numbers` is an array storing five numeric values
- `mixed` demonstrates that JavaScript arrays can store any combination of data types
- Each element in the array occupies a numeric index position starting from `0`
- The array itself is stored in heap memory and the variable holds a reference to it

### Edge Case

```js
const arr = [1, 2, 3];
console.log(typeof arr);         // "object" — not "array"
console.log(Array.isArray(arr)); // true — correct way to check if something is an array
```

Since `typeof` returns `"object"` for arrays, the correct way to check if a value is an array is to use `Array.isArray()`. This is a very commonly tested interview point.

### Interview Point

Arrays in JavaScript are not true arrays like in lower-level languages such as C or Java. In those languages, arrays are fixed-size, contiguous blocks of memory holding elements of the same type. In JavaScript, arrays are objects with numeric keys and a special `length` property. This means they are more flexible but also have different performance characteristics. For example, accessing an element by index is O(1) but operations like `shift()` and `unshift()` are O(n) because all elements need to be re-indexed.

---

## B.2 Array Creation Methods

### Definition

JavaScript provides multiple ways to create arrays. The appropriate method depends on whether we are creating an array with known values, creating an empty array of a specific size, or converting another data structure into an array.

---

### Method 1 — Array Literal

The most common and recommended way to create arrays. We directly define the array with its values inside square brackets.

```js
const arr = [1, 2, 3];
const fruits = ["apple", "banana", "mango"];
const empty = [];
```

This is the preferred approach in almost all real-world scenarios for its simplicity and readability.

---

### Method 2 — Array Constructor

We use the built-in `Array` constructor with the `new` keyword to create an array.

```js
const arr = new Array(1, 2, 3); // [1, 2, 3]
const empty = new Array(5);     // [ , , , , ] — 5 empty slots, NOT [5]
```

This method has a confusing behavior — when a single numeric argument is passed, it creates an array with that many empty slots rather than an array containing that number as a value.

---

### Method 3 — Array.of()

`Array.of()` was introduced in ES6 to fix the confusing single-argument behavior of the `Array` constructor. It always creates an array with the provided values regardless of the number or type of arguments.

```js
const arr1 = Array.of(3);       // [3] — not 3 empty slots
const arr2 = Array.of(1, 2, 3); // [1, 2, 3]
```

---

### Method 4 — Array.from()

`Array.from()` creates a new array from an array-like or iterable object. It is extremely useful for converting strings, `NodeList`, `Set`, `Map`, or any iterable into a proper array.

```js
const fromString  = Array.from("hello");                           // ["h", "e", "l", "l", "o"]
const fromSet     = Array.from(new Set([1, 2, 3]));                // [1, 2, 3]
const generated   = Array.from({ length: 5 }, (_, i) => i);       // [0, 1, 2, 3, 4]
```

The second argument of `Array.from()` is an optional map function that transforms each element during creation.

### Edge Case

```js
const arr = new Array(3);
console.log(arr.length); // 3
console.log(arr[0]);     // undefined
console.log(arr);        // [ <3 empty items> ]

// map does not work on empty slots
const result = arr.map(() => 1);
console.log(result); // [ <3 empty items> ] — not [1, 1, 1]

// Array.from works correctly
const filled = Array.from({ length: 3 }, () => 1);
console.log(filled); // [1, 1, 1]
```

### Interview Point

`Array.from()` is one of the most practically useful array methods in modern JavaScript. A very common real-world use case is converting a `NodeList` returned by `document.querySelectorAll()` into a proper array so that array methods like `map` and `filter` can be used on it. `NodeList` is array-like — it has numeric indices and a `length` property — but it does not have array methods. `Array.from(document.querySelectorAll("div"))` solves this immediately.

---

## B.3 Accessing Array Elements

### Definition

Array elements are accessed using their numeric index inside square brackets. JavaScript arrays are zero-indexed, meaning the first element is at index `0` and the last element is at index `length - 1`. Accessing an index that does not exist returns `undefined` without throwing an error.

### Syntax

```js
arrayName[index]
arrayName[arrayName.length - 1] // last element
arrayName.at(-1)                // last element using .at() — ES2022
```

### Example

```js
const fruits = ["apple", "banana", "mango", "orange"];

console.log(fruits[0]);                 // "apple"
console.log(fruits[2]);                 // "mango"
console.log(fruits[fruits.length - 1]); // "orange" — last element
console.log(fruits[10]);                // undefined — no error
```

### Explanation

Each element in the array occupies an index starting from `0`. To access the last element without knowing the exact index, we use `fruits.length - 1` because `length` always gives the total number of elements and the last index is always one less than the length. Accessing a non-existent index simply returns `undefined`.

### Edge Case

```js
const arr = [1, 2, 3];
console.log(arr[-1]);    // undefined — negative indices do not work in JavaScript
console.log(arr.at(-1)); // 3 — the .at() method supports negative indexing (ES2022)
```

JavaScript does not support negative indices like Python does. The modern solution is the `.at()` method introduced in ES2022, which accepts negative indices and counts from the end of the array.

### Interview Point

A common interview question is asking for the last element of an array without knowing its length. There are three valid approaches — `arr[arr.length - 1]`, `arr.slice(-1)[0]`, and the modern `arr.at(-1)`. The `at()` method is the cleanest and most readable solution and is now the recommended approach in modern JavaScript.

---

## B.4 Array Properties

### Definition

Arrays in JavaScript have a special built-in property called `length` that always reflects the total number of elements in the array. Unlike most languages, `length` in JavaScript is not read-only — it can be manually set, which directly affects the contents of the array.

### Syntax

```js
array.length        // get the number of elements
array.length = n    // manually set the length
```

### Example

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.length); // 5

// Truncating an array by setting length
arr.length = 3;
console.log(arr); // [1, 2, 3]

// Extending an array by setting length
arr.length = 6;
console.log(arr); // [1, 2, 3, <3 empty items>]
```

### Explanation

When we set `arr.length` to a value smaller than the current length, the array is truncated — elements beyond the new length are removed permanently. When we set it to a larger value, the array is extended with empty slots. This is rarely done intentionally in real-world code but is important to understand for interview questions.

### Edge Case

```js
const arr = [1, 2, 3];
arr.length = 0;
console.log(arr); // [] — this is one way to clear an array in place
```

Setting `length` to `0` is a valid technique to empty an array while keeping the same reference. This is useful when multiple variables point to the same array and we want all of them to see the empty array.

### Interview Point

A commonly asked interview question is — "what are the different ways to empty an array?" There are four approaches: setting `arr.length = 0`, reassigning `arr = []` (creates a new array, old reference is unchanged), using `arr.splice(0)`, or using `arr.pop()` in a loop. The key distinction is that `arr.length = 0` and `arr.splice(0)` modify the original array in place, which means all other variables referencing the same array also see it as empty. Reassigning `arr = []` only affects the local variable.

---

## B.5 Array Methods — Complete Reference

### Definition

JavaScript arrays come with a rich set of built-in methods that make it easy to add, remove, search, transform, and combine array data. These methods are defined on `Array.prototype` and are available on every array. Understanding when to use each method and what it returns is essential for both real-world development and interviews.

---

## B.5.1 Adding and Removing Elements

### push()

Adds one or more elements to the end of an array and returns the new length of the array. It modifies the original array.

```js
const arr = [1, 2, 3];
const newLength = arr.push(4, 5);
console.log(arr);       // [1, 2, 3, 4, 5]
console.log(newLength); // 5
```

---

### pop()

Removes the last element from an array and returns that removed element. It modifies the original array. If the array is empty, it returns `undefined`.

```js
const arr = [1, 2, 3];
const removed = arr.pop();
console.log(arr);     // [1, 2]
console.log(removed); // 3
```

---

### unshift()

Adds one or more elements to the beginning of an array and returns the new length. It modifies the original array. This is an O(n) operation because all existing elements need to be re-indexed.

```js
const arr = [3, 4, 5];
arr.unshift(1, 2);
console.log(arr); // [1, 2, 3, 4, 5]
```

---

### shift()

Removes the first element from an array and returns it. It modifies the original array. Like `unshift`, this is O(n) because all remaining elements need to be re-indexed.

```js
const arr = [1, 2, 3];
const removed = arr.shift();
console.log(arr);     // [2, 3]
console.log(removed); // 1
```

---

### splice()

The most versatile method for modifying arrays. It can add elements, remove elements, or replace elements at any position. It modifies the original array and returns an array of the removed elements.

```js
// Syntax: splice(startIndex, deleteCount, ...itemsToAdd)

const arr = [1, 2, 3, 4, 5];

// Remove 2 elements starting at index 1
const removed = arr.splice(1, 2);
console.log(arr);     // [1, 4, 5]
console.log(removed); // [2, 3]

// Insert elements without removing
arr.splice(1, 0, 10, 20);
console.log(arr); // [1, 10, 20, 4, 5]

// Replace elements
arr.splice(0, 1, 99);
console.log(arr); // [99, 10, 20, 4, 5]
```

---

## B.5.2 Searching Elements

### indexOf()

Returns the first index at which a given element is found. Returns `-1` if the element is not found. Uses strict equality (`===`) for comparison.

```js
const arr = [10, 20, 30, 20, 10];
console.log(arr.indexOf(20));    // 1 — first occurrence
console.log(arr.indexOf(99));    // -1 — not found
console.log(arr.indexOf(20, 2)); // 3 — search starting from index 2
```

---

### lastIndexOf()

Returns the last index at which a given element is found. Returns `-1` if not found. Searches from right to left.

```js
const arr = [10, 20, 30, 20, 10];
console.log(arr.lastIndexOf(20)); // 3
console.log(arr.lastIndexOf(99)); // -1
```

---

### includes()

Returns `true` if the array contains the specified element, otherwise returns `false`. Unlike `indexOf`, it correctly handles `NaN`.

```js
const arr = [1, 2, 3, NaN];
console.log(arr.includes(2));   // true
console.log(arr.includes(99));  // false
console.log(arr.includes(NaN)); // true — indexOf(NaN) would return -1
```

---

### find()

Returns the first element in the array that satisfies the provided testing function. Returns `undefined` if no element passes the test.

```js
const users = [
  { id: 1, name: "Avinash" },
  { id: 2, name: "Rahul" }
];

const user = users.find(u => u.id === 2);
console.log(user); // { id: 2, name: "Rahul" }
```

---

### findIndex()

Returns the index of the first element that satisfies the testing function. Returns `-1` if no element passes the test.

```js
const arr = [5, 12, 8, 130, 44];
const index = arr.findIndex(x => x > 10);
console.log(index); // 1 — index of 12
```

---

### some()

Returns `true` if at least one element in the array satisfies the testing function. Stops iterating as soon as a match is found.

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.some(x => x > 4));  // true — 5 passes
console.log(arr.some(x => x > 10)); // false — none pass
```

---

### every()

Returns `true` only if all elements in the array satisfy the testing function. Stops iterating as soon as a failing element is found.

```js
const arr = [2, 4, 6, 8];
console.log(arr.every(x => x % 2 === 0)); // true — all are even
console.log(arr.every(x => x > 5));       // false — 2 and 4 fail
```

---

## B.5.3 Transformation Methods

### map()

Creates and returns a new array where each element is the result of calling the provided function on every element of the original array. It does not modify the original array. The returned array always has the same length as the original.

```js
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(x => x * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5] — original unchanged
```

---

### filter()

Creates and returns a new array containing only the elements that pass the test in the provided function. Does not modify the original array. The returned array may be shorter than the original.

```js
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(x => x % 2 === 0);
console.log(evens); // [2, 4, 6]
```

---

### reduce()

Executes a reducer function on each element of the array and returns a single accumulated result. It takes a callback function and an optional initial value as arguments. The callback receives the accumulator and the current element on each iteration.

```js
const numbers = [1, 2, 3, 4, 5];

// Sum of all numbers
const sum = numbers.reduce((accumulator, current) => accumulator + current, 0);
console.log(sum); // 15

// Building an object from an array
const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, mango: 1 }
```

---

### reduceRight()

Works exactly like `reduce()` but processes the array from right to left instead of left to right.

```js
const arr = [[1, 2], [3, 4], [5, 6]];
const flattened = arr.reduceRight((acc, curr) => acc.concat(curr), []);
console.log(flattened); // [5, 6, 3, 4, 1, 2]
```

---

### forEach()

Executes a provided function once for each element. It does not return a new array — it always returns `undefined`. It is used purely for side effects such as logging or updating external variables.

```js
const arr = [1, 2, 3];
arr.forEach((element, index) => {
  console.log(index + ": " + element);
});
// 0: 1
// 1: 2
// 2: 3
```

---

## B.5.4 Sorting and Reversing

### sort()

Sorts the elements of an array in place and returns the sorted array. By default it converts elements to strings and sorts them in UTF-16 code unit order, which gives unexpected results for numbers. A compare function must be provided for numeric sorting.

```js
// Default string sort — wrong for numbers
const nums = [10, 5, 40, 25, 100];
nums.sort();
console.log(nums); // [10, 100, 25, 40, 5] — sorted as strings

// Correct numeric sort — ascending
nums.sort((a, b) => a - b);
console.log(nums); // [5, 10, 25, 40, 100]

// Descending
nums.sort((a, b) => b - a);
console.log(nums); // [100, 40, 25, 10, 5]

// Sorting array of objects
const users = [
  { name: "Rahul", age: 25 },
  { name: "Avinash", age: 23 },
  { name: "Priya", age: 28 }
];
users.sort((a, b) => a.age - b.age);
// sorted by age: Avinash (23), Rahul (25), Priya (28)
```

---

### reverse()

Reverses the elements of an array in place and returns the reversed array. It modifies the original array.

```js
const arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr); // [5, 4, 3, 2, 1]
```

---

## B.5.5 Extraction and Combination

### slice()

Returns a shallow copy of a portion of an array into a new array. It accepts a start index (inclusive) and an end index (exclusive). It does not modify the original array.

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.slice(1, 3)); // [2, 3]
console.log(arr.slice(2));    // [3, 4, 5] — from index 2 to end
console.log(arr.slice(-2));   // [4, 5] — last 2 elements
console.log(arr);             // [1, 2, 3, 4, 5] — original unchanged
```

---

### concat()

Returns a new array formed by merging two or more arrays. It does not modify the original arrays.

```js
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = arr1.concat(arr2, [7, 8]);
console.log(merged); // [1, 2, 3, 4, 5, 6, 7, 8]
console.log(arr1);   // [1, 2, 3] — original unchanged
```

---

### join()

Converts all elements of an array into a string, separated by the specified separator. If no separator is provided, a comma is used by default.

```js
const arr = ["Avinash", "Kumar", "Ramgarh"];
console.log(arr.join(" "));  // "Avinash Kumar Ramgarh"
console.log(arr.join(", ")); // "Avinash, Kumar, Ramgarh"
console.log(arr.join(""));   // "AvinashKumarRamgarh"
console.log(arr.join());     // "Avinash,Kumar,Ramgarh" — default comma
```

---

### flat()

Creates a new array with all sub-array elements concatenated into it up to a specified depth. The default depth is `1`. Does not modify the original array.

```js
const nested = [1, [2, [3, [4]]]];
console.log(nested.flat());           // [1, 2, [3, [4]]] — depth 1
console.log(nested.flat(2));          // [1, 2, 3, [4]] — depth 2
console.log(nested.flat(Infinity));   // [1, 2, 3, 4] — fully flattened
```

---

### flatMap()

First maps each element using a mapping function, then flattens the result by one level. It is equivalent to calling `map()` followed by `flat(1)` but is more efficient.

```js
const arr = [1, 2, 3];
const result = arr.flatMap(x => [x, x * 2]);
console.log(result); // [1, 2, 2, 4, 3, 6]
```

### Edge Case — slice vs splice

```js
const arr = [1, 2, 3, 4, 5];

// slice — does NOT modify original
const sliced = arr.slice(1, 3);
console.log(arr);    // [1, 2, 3, 4, 5] — unchanged
console.log(sliced); // [2, 3]

// splice — DOES modify original
const spliced = arr.splice(1, 2);
console.log(arr);     // [1, 4, 5] — modified
console.log(spliced); // [2, 3]
```

The most common mistake is confusing `slice` and `splice`. The key distinction is that `slice` never modifies the original array while `splice` always does.

### Interview Point

`map()` vs `forEach()` is one of the most frequently asked JavaScript interview questions. The key differences are: `map()` returns a new array of the same length where each element is the transformed result, while `forEach()` always returns `undefined` and is used only for side effects. We should use `map()` when we need a transformed array back, and `forEach()` when we just need to do something with each element without needing a return value. Another important point is that `forEach()` cannot be stopped with `break` or `return` the way a regular `for` loop can.

---

## B.5.6 String Conversion

### toString()

Converts an array to a comma-separated string. It is equivalent to calling `join()` with no arguments.

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.toString()); // "1,2,3,4,5"
```

---

## B.6 Array Destructuring

### Definition

Array destructuring is a JavaScript syntax that allows us to unpack values from an array into separate variables in a single statement. The assignment is position-based — the first variable receives the first element, the second variable receives the second element, and so on. It was introduced in ES6.

### Syntax

```js
const [first, second, third] = array;
const [first, , third] = array;         // skipping elements
const [first, ...rest] = array;         // rest operator
const [first = defaultValue] = array;   // default value
```

### Example

```js
const numbers = [10, 20, 30, 40, 50];

// Basic destructuring
const [a, b, c] = numbers;
console.log(a, b, c); // 10 20 30

// Skipping elements
const [first, , third] = numbers;
console.log(first, third); // 10 30

// Rest operator
const [head, ...tail] = numbers;
console.log(head); // 10
console.log(tail); // [20, 30, 40, 50]

// Default values
const [x, y, z = 99] = [1, 2];
console.log(z); // 99 — default used because third element is undefined

// Swapping variables — classic interview question
let p = 1, q = 2;
[p, q] = [q, p];
console.log(p, q); // 2 1
```

### Explanation

Array destructuring is position-based unlike object destructuring which is name-based. We can skip elements by leaving an empty slot with just a comma. The rest operator collects all remaining elements into a new array. Swapping two variables using array destructuring is a clean one-liner that avoids the need for a temporary variable.

### Edge Case

```js
const arr = [1, 2];
const [a, b, c = 10] = arr;
console.log(c); // 10 — default used because index 2 does not exist

const [x, y, z] = arr;
console.log(z); // undefined — no default, returns undefined
```

### Interview Point

Variable swapping using array destructuring is very commonly asked in interviews as a "write code to swap two variables without a temp variable" question. The answer `[a, b] = [b, a]` is the modern and clean solution. Understanding that this works because JavaScript first evaluates the right-hand side completely, creating a temporary array `[b, a]`, and then destructures it into `a` and `b` demonstrates a solid understanding of how destructuring evaluation works.

---

## B.7 Spread Operator with Arrays

### Definition

The spread operator (`...`) allows an iterable such as an array to be expanded or spread into individual elements. When used with arrays, it can be used to combine arrays, create copies, pass array elements as function arguments, or insert elements at specific positions. It was introduced in ES6.

### Syntax

```js
const combined = [...arr1, ...arr2];
const copy = [...originalArray];
functionName(...array);
```

### Example

```js
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combining arrays
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Adding elements while combining
const withExtra = [0, ...arr1, ...arr2, 7];
console.log(withExtra); // [0, 1, 2, 3, 4, 5, 6, 7]

// Copying an array (shallow copy)
const copy = [...arr1];
copy.push(99);
console.log(arr1); // [1, 2, 3] — original unchanged
console.log(copy); // [1, 2, 3, 99]

// Passing array as function arguments
const nums = [3, 1, 4, 1, 5, 9];
console.log(Math.max(...nums)); // 9
```

### Explanation

The spread operator unpacks the elements of an array into individual values. When used inside another array literal, each element is placed at that position. This is a cleaner alternative to methods like `concat()` for combining arrays. The spread operator creates a shallow copy, so nested objects within the array are still referenced, not deeply copied.

### Edge Case

```js
const original = [1, { a: 2 }, 3];
const copy = [...original];

copy[1].a = 99; // modifies the nested object
console.log(original[1].a); // 99 — affected because spread is a shallow copy
```

### Interview Point

A very common interview question is the difference between spreading an array and using `concat()`. Both produce the same result for combining arrays, but the spread operator is more flexible because it can insert elements at any position in a single expression. Another frequently asked question is whether the spread operator creates a deep or shallow copy. The answer is that it always creates a shallow copy — top-level primitives are copied by value but nested objects and arrays are still referenced.

---

## B.8 Multi-dimensional Arrays

### Definition

A multi-dimensional array is an array that contains other arrays as its elements. The most commonly used form is a two-dimensional array, which represents a matrix or grid structure. JavaScript does not have true built-in multi-dimensional array support — instead, they are implemented as arrays of arrays.

### Syntax

```js
const matrix = [
  [row0col0, row0col1, row0col2],
  [row1col0, row1col1, row1col2],
  [row2col0, row2col1, row2col2]
];
```

### Example

```js
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Accessing elements
console.log(matrix[0][0]); // 1 — first row, first column
console.log(matrix[1][2]); // 6 — second row, third column
console.log(matrix[2][1]); // 8 — third row, second column

// Iterating with nested loops
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    process.stdout.write(matrix[i][j] + " ");
  }
  console.log();
}
// 1 2 3
// 4 5 6
// 7 8 9

// Using forEach
matrix.forEach(row => {
  row.forEach(cell => process.stdout.write(cell + " "));
  console.log();
});
```

### Explanation

To access an element in a 2D array, we use two index positions — the first specifies the row (outer array index) and the second specifies the column (inner array index). Iteration requires nested loops, with the outer loop iterating over rows and the inner loop iterating over columns within each row. Multi-dimensional arrays are used to represent grids, game boards, image pixel data, and tabular data.

### Edge Case

```js
// Rows can have different lengths — jagged arrays
const jagged = [
  [1, 2, 3],
  [4, 5],
  [6]
];
console.log(jagged[1][2]); // undefined — no error, just undefined
```

Unlike some languages, JavaScript does not enforce that all rows have the same length. This can lead to `undefined` values when accessing elements in shorter rows.

### Interview Point

Multi-dimensional array traversal is a common topic in data structures and algorithm interviews. A frequently asked problem is transposing a matrix — converting rows to columns and columns to rows.

```js
function transpose(matrix) {
  return matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));
}

const original = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(transpose(original));
// [[1, 4, 7], [2, 5, 8], [3, 6, 9]]
```

---

## B.9 Array Method Chaining

### Definition

Method chaining is the technique of calling multiple array methods sequentially on the same array, where each method returns a new array that the next method operates on. This creates a readable pipeline of transformations without the need for intermediate variables. It is one of the most powerful and commonly used patterns in modern JavaScript development.

### Syntax

```js
const result = array
  .filter(condition)
  .map(transformation)
  .reduce(accumulator, initialValue);
```

### Example

```js
const employees = [
  { name: "Avinash", dept: "IT", salary: 50000 },
  { name: "Rahul",   dept: "HR", salary: 35000 },
  { name: "Priya",   dept: "IT", salary: 60000 },
  { name: "Amit",    dept: "HR", salary: 45000 },
  { name: "Sneha",   dept: "IT", salary: 55000 }
];

// Get the total salary of IT department employees earning more than 50000
const result = employees
  .filter(emp => emp.dept === "IT")
  .filter(emp => emp.salary > 50000)
  .map(emp => emp.salary)
  .reduce((total, salary) => total + salary, 0);

console.log(result); // 115000 — (60000 + 55000)
```

### Explanation

In the example above, the first `filter` narrows down to IT department employees, the second `filter` further narrows to those earning more than 50000, `map` extracts the salary values, and `reduce` sums them all. Each method in the chain receives the array returned by the previous method. The order of methods matters — applying `map` before `filter` would mean we transform values and then try to filter by department which no longer exists in the mapped result.

### Edge Case

```js
// reduce does not return an array — it must be the last in the chain
const arr = [1, 2, 3, 4, 5];

// This will throw an error
// arr.reduce((acc, curr) => acc + curr, 0).filter(x => x > 2)
// TypeError: .filter is not a function — result of reduce is a number

// Correct approach — reduce at the end
const correct = arr
  .filter(x => x > 2)
  .map(x => x * 2)
  .reduce((acc, curr) => acc + curr, 0);

console.log(correct); // 24 — (3*2) + (4*2) + (5*2)
```

### Interview Point

Method chaining is frequently discussed in interviews both as a concept and in output-based questions. A key point to understand is that every method in the chain except `reduce` and `forEach` returns a new array. The chain does not mutate the original array at any point. Another important optimization tip is to put `filter` before `map` in a chain whenever possible — this reduces the number of elements that need to be processed by `map`, improving performance. If we `map` first and then `filter`, we do unnecessary transformation work on elements that will be discarded.

---

## B.10 Array Performance Considerations

### Definition

Different array methods have different time complexities based on how they operate internally. Understanding these complexities helps us write more efficient code and make better decisions about which method to use in performance-sensitive scenarios.

### Performance Table

| Method     | Time Complexity | Notes                                          |
|------------|----------------|------------------------------------------------|
| push()     | O(1)           | Adds to end, no re-indexing needed             |
| pop()      | O(1)           | Removes from end, no re-indexing needed        |
| shift()    | O(n)           | Removes from front, all elements re-indexed    |
| unshift()  | O(n)           | Adds to front, all elements re-indexed         |
| splice()   | O(n)           | Elements after insertion point are re-indexed  |
| indexOf()  | O(n)           | Linear search through elements                 |
| includes() | O(n)           | Linear search through elements                 |
| find()     | O(n)           | Linear search, stops at first match            |
| map()      | O(n)           | Processes every element once                   |
| filter()   | O(n)           | Processes every element once                   |
| reduce()   | O(n)           | Processes every element once                   |
| sort()     | O(n log n)     | Based on comparison sort algorithm             |

### Explanation

The most important performance distinction is between `push`/`pop` which are O(1) operations and `shift`/`unshift` which are O(n) operations. When we `push` or `pop`, we only touch the end of the array and no re-indexing is needed. When we `shift` or `unshift`, we add or remove from the front, which forces JavaScript to update the index of every single element in the array.

This means that if we are implementing a queue data structure (first in, first out) and we use `push` to add and `shift` to remove, the removal operation becomes O(n). A more efficient approach for large datasets is to use a different data structure or implement a pointer-based queue.

### Edge Case

```js
// Avoid shift/unshift in loops for large arrays
const arr = Array.from({ length: 100000 }, (_, i) => i);

// Slow — O(n) per operation, O(n^2) total
for (let i = 0; i < 1000; i++) {
  arr.shift();
}

// Fast alternative — slice creates new array without re-indexing in a loop
const result = arr.slice(1000);
```

### Interview Point

A frequently asked interview question is — "what is the most efficient way to implement a stack and queue using JavaScript arrays?" For a stack (last in, first out), we use `push` to add and `pop` to remove, both O(1). For a queue (first in, first out), we use `push` to enqueue and `shift` to dequeue — but `shift` is O(n). If performance is critical for large queues, the recommended approach is to use an object with two pointers (head and tail) to simulate a queue in O(1) time. This demonstrates awareness of performance trade-offs beyond just knowing which method to use.
