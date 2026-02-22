// Challenge 3: Array Methods - Polyfill Implementation
/*
  Task 3.1: Array.prototype.myMap()

  Custom implementation of the built-in map() method.
  
  - Iterates over each element of the array
  - Calls the callback with (element, index, array)
  - Pushes the returned value into a new array
  - Returns the new array without modifying the original
*/

Array.prototype.myMap = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    // Call the callback with current element, index, and original array
    result.push(callback(this[i], i, this));
  }

  return result;
};

// Example Usage
const numbers1 = [1, 2, 3, 4, 5];

const doubled = numbers1.myMap(x => x * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

const squared = numbers1.myMap(x => x * x);
console.log(squared); // [1, 4, 9, 16, 25]

const withIndex = numbers1.myMap((x, i) => `${i}:${x}`);
console.log(withIndex); // ["0:1", "1:2", "2:3", "3:4", "4:5"]

// Original array should not be modified
console.log(numbers); // [1, 2, 3, 4, 5]

/*
  Task 3.2: Array.prototype.myFilter()

  Custom implementation of the built-in filter() method.

  - Iterates over each element of the array
  - Calls the callback with (element, index, array)
  - If callback returns true, the element is included in the result
  - Returns a new array of only the elements that passed the test
  - Does not modify the original array
*/

Array.prototype.myFilter = function(callback) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    // If the callback returns true for this element, include it
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }

  return result;
};

// Example Usage
const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evens = numbers2.myFilter(x => x % 2 === 0);
console.log(evens); // [2, 4, 6, 8, 10]

const greaterThanFive = numbers2.myFilter(x => x > 5);
console.log(greaterThanFive); // [6, 7, 8, 9, 10]

const users = [
  { name: "Avinash", active: true  },
  { name: "Rahul",   active: false },
  { name: "Priya",   active: true  },
  { name: "Amit",    active: false }
];

const activeUsers = users.myFilter(user => user.active);
console.log(activeUsers);
// [{ name: "Avinash", active: true }, { name: "Priya", active: true }]

// Original array should not be modified
console.log(numbers); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

/*
  Task 3.3: Array.prototype.myReduce()

  Custom implementation of the built-in reduce() method.

  - Accepts a callback and an optional initial value
  - If initial value is provided, accumulator starts with that value
    and iteration starts from index 0
  - If no initial value is provided, accumulator starts with the first
    element and iteration starts from index 1
  - Calls the callback with (accumulator, currentElement, index, array)
  - Returns the final accumulated value
*/

Array.prototype.myReduce = function(callback, initialValue) {
  // Check if an initial value was provided
  const hasInitialValue = arguments.length >= 2;

  // Throw error if array is empty and no initial value is provided
  if (!hasInitialValue && this.length === 0) {
    throw new TypeError("myReduce of empty array with no initial value");
  }

  let accumulator = hasInitialValue ? initialValue : this[0];
  let startIndex  = hasInitialValue ? 0 : 1;

  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }

  return accumulator;
};

// Example Usage
const numbers3 = [1, 2, 3, 4, 5];

// Sum of all numbers
const sum = numbers3.myReduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15

// Product of all numbers
const product = numbers3.myReduce((acc, curr) => acc * curr, 1);
console.log(product); // 120

// Without initial value
const sumNoInit = numbers3.myReduce((acc, curr) => acc + curr);
console.log(sumNoInit); // 15

// Flatten array of arrays
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.myReduce((acc, curr) => acc.concat(curr), []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

// Count occurrences
const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];
const count = fruits.myReduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, mango: 1 }

/*
  Task 3.4: Array.prototype.myForEach()

  Custom implementation of the built-in forEach() method.

  - Iterates over each element of the array
  - Calls the callback with (element, index, array) for each element
  - Does NOT return anything — always returns undefined
  - Does not modify the original array
  - Used only for side effects like logging or updating external state
*/

Array.prototype.myForEach = function(callback) {
  for (let i = 0; i < this.length; i++) {
    // Call the callback with current element, index, and original array
    callback(this[i], i, this);
  }
  // No return statement — returns undefined just like the original forEach
};

// Example Usage
const numbers4 = [1, 2, 3, 4, 5];

// Logging each element
numbers4.myForEach((element, index) => {
  console.log(`Index ${index}: ${element}`);
});
// Index 0: 1
// Index 1: 2
// Index 2: 3
// Index 3: 4
// Index 4: 5

// Accumulating into an external variable (side effect)
let total = 0;
numbers.myForEach(x => total += x);
console.log(total); // 15

// Return value is always undefined
const returnVal = numbers.myForEach(x => x * 2);
console.log(returnVal); // undefined

// Original array should not be modified
console.log(numbers); // [1, 2, 3, 4, 5]

/*
  Task 3.5: Array.prototype.myFind()

  Custom implementation of the built-in find() method.

  - Iterates over each element of the array
  - Calls the callback with (element, index, array)
  - Returns the FIRST element for which the callback returns true
  - If no element passes the test, returns undefined
  - Stops iteration as soon as a match is found
*/

Array.prototype.myFind = function(callback) {
  for (let i = 0; i < this.length; i++) {
    // If the callback returns true, return the current element immediately
    if (callback(this[i], i, this)) {
      return this[i];
    }
  }

  // No match found
  return undefined;
};

// Example Usage
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const firstEven = numbers.myFind(x => x % 2 === 0);
console.log(firstEven); // 2

const firstGreaterThanFive = numbers.myFind(x => x > 5);
console.log(firstGreaterThanFive); // 6

// With array of objects
const users2 = [
  { id: 1, name: "Avinash" },
  { id: 2, name: "Rahul"   },
  { id: 3, name: "Priya"   }
];

const user = users2.myFind(u => u.id === 2);
console.log(user); // { id: 2, name: "Rahul" }

// No match found — returns undefined
const notFound = numbers.myFind(x => x > 100);
console.log(notFound); // undefined

// Original array should not be modified
console.log(numbers); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]