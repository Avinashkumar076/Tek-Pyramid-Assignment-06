# Section D.2 — Arrays Interview Questions & Answers

---

## Basic Level (1-20)

**1. What is an array in JavaScript?**

An array in JavaScript is a special type of object used to store ordered collections of values. Elements are stored at numeric index positions starting from `0`. Arrays are reference types, dynamic in size, and can hold values of any data type including primitives, objects, functions, or other arrays.

---

**2. How do you create an array?**

There are four ways to create an array in JavaScript:

```js
// Method 1: Array literal — most common and recommended
const arr1 = [1, 2, 3];

// Method 2: Array constructor
const arr2 = new Array(1, 2, 3);

// Method 3: Array.of()
const arr3 = Array.of(1, 2, 3);

// Method 4: Array.from()
const arr4 = Array.from("hello"); // ["h", "e", "l", "l", "o"]
```

---

**3. How do you access array elements?**

Array elements are accessed using their numeric index inside square brackets. Arrays are zero-indexed so the first element is at index `0`.

```js
const fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);                 // "apple"
console.log(fruits[2]);                 // "mango"
console.log(fruits[fruits.length - 1]); // "mango" — last element
```

---

**4. What is the length property of an array?**

The `length` property returns the total number of elements in an array. It is not read-only — it can be manually set to truncate or extend the array. Setting it to `0` empties the array in place while keeping the same reference.

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.length); // 5
arr.length = 3;
console.log(arr);        // [1, 2, 3]
```

---

**5. What is the difference between push() and unshift()?**

Both methods add elements to an array and return the new length. The difference is the position where elements are added. `push()` adds elements to the end of the array and is O(1). `unshift()` adds elements to the beginning of the array and is O(n) because all existing elements need to be re-indexed.

```js
const arr = [3, 4, 5];
arr.push(6);       // [3, 4, 5, 6] — added at end
arr.unshift(1, 2); // [1, 2, 3, 4, 5, 6] — added at beginning
```

---

**6. What is the difference between pop() and shift()?**

Both methods remove one element and return the removed element. `pop()` removes the last element and is O(1). `shift()` removes the first element and is O(n) because all remaining elements need to be re-indexed.

```js
const arr = [1, 2, 3];
arr.pop();   // returns 3, arr becomes [1, 2]
arr.shift(); // returns 1, arr becomes [2]
```

---

**7. What does splice() do?**

`splice()` modifies an array in place by removing, replacing, or inserting elements at any position. It takes a start index, a delete count, and optional items to insert. It returns an array of the removed elements.

```js
const arr = [1, 2, 3, 4, 5];
arr.splice(1, 2);         // removes 2 elements from index 1 — arr becomes [1, 4, 5]
arr.splice(1, 0, 10, 20); // inserts without removing — arr becomes [1, 10, 20, 4, 5]
```

---

**8. What is the difference between slice() and splice()?**

`slice()` returns a new array containing a portion of the original without modifying it. `splice()` modifies the original array by removing, replacing, or inserting elements and returns the removed elements. The key distinction is that `slice` is non-destructive while `splice` is destructive.

```js
const arr = [1, 2, 3, 4, 5];
arr.slice(1, 3);  // returns [2, 3], original unchanged
arr.splice(1, 2); // returns [2, 3], original becomes [1, 4, 5]
```

---

**9. What does concat() do?**

`concat()` merges two or more arrays and returns a new combined array. It does not modify the original arrays. It can also accept non-array values and append them to the result.

```js
const arr1   = [1, 2, 3];
const arr2   = [4, 5, 6];
const merged = arr1.concat(arr2);
console.log(merged); // [1, 2, 3, 4, 5, 6]
console.log(arr1);   // [1, 2, 3] — unchanged
```

---

**10. What does join() do?**

`join()` converts all elements of an array into a single string separated by a specified separator. If no separator is provided, a comma is used by default. It does not modify the original array.

```js
const arr = ["Avinash", "Kumar", "Ramgarh"];
console.log(arr.join(" "));  // "Avinash Kumar Ramgarh"
console.log(arr.join(", ")); // "Avinash, Kumar, Ramgarh"
console.log(arr.join(""));   // "AvinashKumarRamgarh"
```

---

**11. What is indexOf()?**

`indexOf()` returns the first index at which a given element is found in the array. Returns `-1` if the element is not found. Uses strict equality (`===`) for comparison so it cannot find `NaN`.

```js
const arr = [10, 20, 30, 20];
console.log(arr.indexOf(20)); // 1 — first occurrence
console.log(arr.indexOf(99)); // -1 — not found
```

---

**12. What is includes()?**

`includes()` returns `true` if the array contains the specified element, otherwise returns `false`. Unlike `indexOf()`, it correctly handles `NaN` comparison.

```js
const arr = [1, 2, 3, NaN];
console.log(arr.includes(2));   // true
console.log(arr.includes(NaN)); // true — indexOf(NaN) would return -1
```

---

**13. What is the difference between indexOf() and includes()?**

`indexOf()` returns the numeric index of the found element or `-1` if not found. `includes()` returns a boolean. The key behavioral difference is that `includes()` correctly identifies `NaN` in an array while `indexOf()` cannot because it uses strict equality and `NaN !== NaN`.

---

**14. What does reverse() do? Does it modify the original array?**

`reverse()` reverses the order of elements in an array and returns the reversed array. Yes, it modifies the original array in place — it is a destructive method.

```js
const arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log(arr); // [5, 4, 3, 2, 1] — original modified
```

---

**15. What does sort() do? Does it modify the original array?**

`sort()` sorts the elements of an array in place and returns the sorted array. Yes, it modifies the original array. By default, it converts elements to strings and sorts them in UTF-16 code unit order which gives incorrect results for numbers. A compare function must be provided for numeric sorting.

```js
const nums = [10, 5, 40, 25];
nums.sort();                // [10, 25, 40, 5] — wrong, sorted as strings
nums.sort((a, b) => a - b); // [5, 10, 25, 40] — correct numeric sort
```

---

**16. What is array destructuring?**

Array destructuring is an ES6 syntax that allows us to unpack values from an array into separate variables in a single statement. The assignment is position-based — the first variable gets the first element, the second gets the second, and so on.

```js
const [a, b, c] = [10, 20, 30];
console.log(a, b, c); // 10 20 30
```

---

**17. How do you swap two variables using array destructuring?**

Array destructuring allows swapping two variables in a single line without needing a temporary variable. JavaScript evaluates the right-hand side completely first, then destructures into the left-hand side.

```js
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1
```

---

**18. What is the spread operator for arrays?**

The spread operator (`...`) expands an array into individual elements. It can be used to combine arrays, copy arrays, pass array elements as function arguments, or insert elements at specific positions in a new array.

```js
const arr1     = [1, 2, 3];
const arr2     = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]
const copy     = [...arr1];          // shallow copy
```

---

**19. How do you copy an array?**

There are multiple ways to copy an array, all producing a shallow copy:

```js
const original = [1, 2, 3];

const copy1 = [...original];        // spread operator
const copy2 = original.slice();     // slice with no arguments
const copy3 = Array.from(original); // Array.from
const copy4 = [].concat(original);  // concat
```

All of the above create shallow copies — nested objects inside the array are still referenced.

---

**20. What are multi-dimensional arrays?**

Multi-dimensional arrays are arrays that contain other arrays as elements. JavaScript implements them as arrays of arrays. The most common form is a two-dimensional array used to represent a grid or matrix structure. Elements are accessed using two index positions — one for the row and one for the column.

```js
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(matrix[1][2]); // 6 — second row, third column
```

---

## Intermediate Level (21-40)

**21. What is map() and how does it work?**

`map()` creates and returns a new array where each element is the result of calling the provided callback function on every element of the original array. It does not modify the original array. The returned array always has the same length as the original. The callback receives the current element, index, and the original array.

```js
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(x => x * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5] — unchanged
```

---

**22. What is filter() and how does it work?**

`filter()` creates and returns a new array containing only the elements for which the callback function returns `true`. It does not modify the original array. The returned array may be shorter than the original depending on how many elements pass the test.

```js
const numbers = [1, 2, 3, 4, 5, 6];
const evens   = numbers.filter(x => x % 2 === 0);
console.log(evens); // [2, 4, 6]
```

---

**23. What is reduce() and how does it work?**

`reduce()` executes a reducer callback on each element of the array and returns a single accumulated result. It takes a callback and an optional initial value. The callback receives the accumulator, current element, current index, and the original array. If no initial value is provided, the first element is used as the initial accumulator.

```js
const numbers = [1, 2, 3, 4, 5];
const sum     = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15
```

---

**24. What is forEach()? How is it different from map()?**

`forEach()` executes a callback for each element purely for side effects. It always returns `undefined` and cannot be chained. `map()` returns a new transformed array of the same length and can be chained with other array methods. We use `forEach()` when we do not need a return value and `map()` when we need a new transformed array.

---

**25. What does find() return?**

`find()` returns the first element in the array that satisfies the provided testing function. If no element passes the test, it returns `undefined`. It stops iterating as soon as a match is found making it more efficient than `filter()` when we only need the first match.

```js
const users = [{ id: 1, name: "Avinash" }, { id: 2, name: "Rahul" }];
console.log(users.find(u => u.id === 2)); // { id: 2, name: "Rahul" }
```

---

**26. What does findIndex() return?**

`findIndex()` returns the index of the first element that satisfies the provided testing function. If no element passes the test, it returns `-1`. It is like `find()` but returns the position instead of the actual element.

```js
const arr = [5, 12, 8, 130, 44];
console.log(arr.findIndex(x => x > 10)); // 1 — index of 12
```

---

**27. What is the difference between find() and filter()?**

`find()` returns a single element — the first one that passes the test — and stops searching immediately after. `filter()` returns a new array of all elements that pass the test and always iterates through the entire array. We use `find()` when we need just one match and `filter()` when we need all matches.

---

**28. What does some() do?**

`some()` returns `true` if at least one element in the array satisfies the provided testing function. It stops iterating as soon as a passing element is found. If no elements pass the test, it returns `false`. It does not modify the original array.

```js
const arr = [1, 2, 3, 4, 5];
console.log(arr.some(x => x > 4));  // true — 5 passes
console.log(arr.some(x => x > 10)); // false — none pass
```

---

**29. What does every() do?**

`every()` returns `true` only if all elements in the array satisfy the provided testing function. It stops iterating as soon as a failing element is found. If any element fails the test, it returns `false` immediately. It does not modify the original array.

```js
const arr = [2, 4, 6, 8];
console.log(arr.every(x => x % 2 === 0)); // true — all are even
console.log(arr.every(x => x > 5));       // false — 2 and 4 fail
```

---

**30. What is the difference between some() and every()?**

`some()` returns `true` if at least one element passes the test — it is like a logical OR across all elements. `every()` returns `true` only if all elements pass the test — it is like a logical AND across all elements. `some()` short-circuits on the first passing element while `every()` short-circuits on the first failing element.

---

**31. How does sort() work for numbers?**

By default `sort()` converts elements to strings and sorts them in UTF-16 code unit order which produces incorrect results for numbers. To sort numbers correctly, a compare function must be provided. If the compare function returns a negative number, `a` comes first. If positive, `b` comes first. If zero, order is unchanged.

```js
const nums = [10, 5, 40, 25, 100];
nums.sort((a, b) => a - b); // ascending  — [5, 10, 25, 40, 100]
nums.sort((a, b) => b - a); // descending — [100, 40, 25, 10, 5]
```

---

**32. How do you sort an array of objects?**

We pass a compare function to `sort()` that compares a specific property of the objects.

```js
const users = [
  { name: "Rahul",   age: 25 },
  { name: "Avinash", age: 23 },
  { name: "Priya",   age: 28 }
];

// Sort by age ascending
users.sort((a, b) => a.age - b.age);

// Sort by name alphabetically
users.sort((a, b) => a.name.localeCompare(b.name));
```

---

**33. What is flat() and what does it do?**

`flat()` creates a new array with all sub-array elements concatenated into it up to a specified depth. The default depth is `1`. It does not modify the original array.

```js
const arr = [1, [2, [3, [4]]]];
console.log(arr.flat());         // [1, 2, [3, [4]]] — depth 1
console.log(arr.flat(2));        // [1, 2, 3, [4]] — depth 2
console.log(arr.flat(Infinity)); // [1, 2, 3, 4] — fully flattened
```

---

**34. What is flatMap()?**

`flatMap()` first maps each element using a mapping function and then flattens the result by exactly one level. It is equivalent to calling `map()` followed by `flat(1)` but is more efficient because it combines both operations in a single pass.

```js
const arr = [1, 2, 3];
console.log(arr.flatMap(x => [x, x * 2]));
// [1, 2, 2, 4, 3, 6]
```

---

**35. What is the difference between flat() and flatMap()?**

`flat()` only flattens an existing nested array to a specified depth without transforming elements. `flatMap()` first transforms each element using a mapping function and then flattens the result by one level only. `flatMap()` cannot flatten more than one level deep — for deeper flattening after mapping, we need to use `map()` followed by `flat(depth)`.

---

**36. How do you remove duplicates from an array?**

Three common approaches:

```js
const arr = [1, 2, 2, 3, 4, 4, 5];

// Method 1: Set — most concise
const unique1 = [...new Set(arr)];

// Method 2: filter with indexOf
const unique2 = arr.filter((x, i) => arr.indexOf(x) === i);

// Method 3: reduce
const unique3 = arr.reduce((acc, curr) => {
  if (!acc.includes(curr)) acc.push(curr);
  return acc;
}, []);
```

---

**37. How do you merge two arrays?**

```js
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Method 1: Spread operator — most common
const merged1 = [...arr1, ...arr2];

// Method 2: concat
const merged2 = arr1.concat(arr2);
```

---

**38. What is Array.from() and when would you use it?**

`Array.from()` creates a new array from an array-like or iterable object. It is used when we need to convert a `NodeList`, `Set`, `Map`, `String`, or any iterable into a proper array so that all array methods become available. It also accepts an optional mapping function as the second argument.

```js
Array.from("hello");                          // ["h", "e", "l", "l", "o"]
Array.from(new Set([1, 2, 3]));               // [1, 2, 3]
Array.from({ length: 3 }, (_, i) => i + 1);  // [1, 2, 3]
Array.from(document.querySelectorAll("div")); // proper array from NodeList
```

---

**39. What is Array.of()?**

`Array.of()` creates a new array with the provided arguments as elements regardless of the number or type of arguments. It was introduced to fix the confusing behavior of `new Array()` where passing a single number creates an array of that many empty slots instead of an array containing that number.

```js
Array.of(3);       // [3] — not 3 empty slots
Array.of(1, 2, 3); // [1, 2, 3]
new Array(3);      // [ , , ] — 3 empty slots
```

---

**40. How do you create an array of specific length with default values?**

```js
// Method 1: Array.from with map function
const arr1 = Array.from({ length: 5 }, () => 0);
// [0, 0, 0, 0, 0]

// Method 2: Array fill
const arr2 = new Array(5).fill(0);
// [0, 0, 0, 0, 0]

// Method 3: Spread with keys
const arr3 = [...Array(5).keys()];
// [0, 1, 2, 3, 4]
```

---

## Advanced Level — Output Based (41-60)

**41. What will be the output?**

```js
const arr = [1, 2, 3];
arr.push(4);
console.log(arr);
```

Output: `[1, 2, 3, 4]`

`push()` adds `4` to the end of the array and modifies it in place. The array now has four elements.

---

**42. What will be the output?**

```js
const arr = [1, 2, 3, 4, 5];
const result = arr.map(x => x * 2);
console.log(result);
console.log(arr);
```

Output:
```
[2, 4, 6, 8, 10]
[1, 2, 3, 4, 5]
```

`map()` returns a new array with each element doubled. It does not modify the original array so `arr` remains unchanged.

---

**43. What will be the output?**

```js
const arr = [1, 2, 3, 4, 5];
const result = arr.filter(x => x % 2 === 0);
console.log(result);
```

Output: `[2, 4]`

`filter()` returns a new array containing only the elements that pass the test. Elements `2` and `4` are even so they are included. `1`, `3`, and `5` fail the test and are excluded.

---

**44. What will be the output?**

```js
const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((acc, curr) => acc + curr, 0);
console.log(result);
```

Output: `15`

`reduce()` starts with an accumulator of `0` and adds each element one by one. `0+1=1`, `1+2=3`, `3+3=6`, `6+4=10`, `10+5=15`. The final accumulated value is `15`.

---

**45. What will be the output?**

```js
const arr = [1, 2, 3];
arr[10] = 10;
console.log(arr.length);
console.log(arr[5]);
```

Output:
```
11
undefined
```

When we assign to index `10`, JavaScript automatically sets `length` to `11` (highest index + 1). Indices `3` through `9` become empty slots which return `undefined` when accessed. Index `5` is one of those empty slots.

---

**46. What will be the output?**

```js
const arr = [10, 5, 40, 25, 100];
arr.sort();
console.log(arr);
```

Output: `[10, 100, 25, 40, 5]`

Without a compare function, `sort()` converts elements to strings and sorts them in UTF-16 code unit order. So `"10"` comes before `"100"` which comes before `"25"` and so on. This is why numeric sorting without a compare function produces incorrect results.

---

**47. What will be the output?**

```js
const arr = [1, 2, 3, 4, 5];
const result = arr
  .map(x => x * 2)
  .filter(x => x > 5)
  .reduce((acc, curr) => acc + curr, 0);
console.log(result);
```

Output: `24`

Step 1 — `map`: `[2, 4, 6, 8, 10]`
Step 2 — `filter` (keep values greater than 5): `[6, 8, 10]`
Step 3 — `reduce` (sum): `6 + 8 + 10 = 24`

---

**48. What will be the output?**

```js
const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log(arr1);
```

Output: `[1, 2, 3, 4]`

Arrays are reference types. `arr2 = arr1` does not create a copy — both variables point to the same array in memory. So when `arr2.push(4)` is called, it modifies the same array that `arr1` refers to.

---

**49. What will be the output?**

```js
const arr = [1, [2, [3, [4]]]];
console.log(arr.flat());
console.log(arr.flat(2));
```

Output:
```
[1, 2, [3, [4]]]
[1, 2, 3, [4]]
```

`flat()` with default depth `1` flattens only the first level — `[2, [3, [4]]]` becomes `2, [3, [4]]`. `flat(2)` flattens two levels deep — the second level `[3, [4]]` becomes `3, [4]`.

---

**50. What will be the output?**

```js
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 }
];
const result = users.reduce((acc, curr) => {
  acc[curr.age] = curr.name;
  return acc;
}, {});
console.log(result);
```

Output: `{ 25: "John", 30: "Jane" }`

`reduce()` starts with an empty object. For each user, it creates a property where the key is the user's age and the value is the user's name. After both iterations, the result is an object mapping ages to names.

---

**51. Write a polyfill for map().**

```js
Array.prototype.myMap = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};
```

The polyfill iterates over each element, calls the callback with the element, its index, and the original array, and pushes the returned value into a new result array.

---

**52. Write a polyfill for filter().**

```js
Array.prototype.myFilter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
```

The polyfill iterates over each element, calls the callback, and only pushes the element into the result if the callback returns a truthy value.

---

**53. Write a polyfill for reduce().**

```js
Array.prototype.myReduce = function(callback, initialValue) {
  const hasInitialValue = arguments.length >= 2;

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
```

The polyfill handles the case where no initial value is provided by using the first element as the accumulator and starting iteration from index `1`.

---

**54. What is the time complexity of array methods like map, filter, reduce?**

`map()`, `filter()`, `reduce()`, `forEach()`, `find()`, `some()`, `every()` are all O(n) because they iterate through every element once. `sort()` is O(n log n). `push()` and `pop()` are O(1). `shift()` and `unshift()` are O(n) because all elements need to be re-indexed after the operation.

---

**55. How do you flatten a deeply nested array without using flat()?**

```js
function flatten(array, depth = 1) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (Array.isArray(array[i]) && depth > 0) {
      const flattened = flatten(array[i], depth - 1);
      for (let j = 0; j < flattened.length; j++) {
        result.push(flattened[j]);
      }
    } else {
      result.push(array[i]);
    }
  }

  return result;
}

// For complete flattening
function flattenDeep(array) {
  return array.reduce((acc, curr) =>
    Array.isArray(curr) ? acc.concat(flattenDeep(curr)) : acc.concat(curr), []
  );
}
```

---

**56. How do you find the maximum value in an array of numbers?**

```js
const arr = [3, 1, 4, 1, 5, 9, 2, 6];

// Method 1: Math.max with spread
const max1 = Math.max(...arr); // 9

// Method 2: reduce
const max2 = arr.reduce((max, curr) => curr > max ? curr : max, arr[0]);

// Method 3: sort descending and take first
const max3 = [...arr].sort((a, b) => b - a)[0];
```

---

**57. How do you find the minimum value in an array of numbers?**

```js
const arr = [3, 1, 4, 1, 5, 9, 2, 6];

// Method 1: Math.min with spread
const min1 = Math.min(...arr); // 1

// Method 2: reduce
const min2 = arr.reduce((min, curr) => curr < min ? curr : min, arr[0]);
```

---

**58. How do you sum all numbers in an array using reduce()?**

```js
const arr = [1, 2, 3, 4, 5];

const sum = arr.reduce((accumulator, current) => accumulator + current, 0);
console.log(sum); // 15
```

Always provide `0` as the initial value to avoid incorrect results when the array is empty or has only one element.

---

**59. How do you count occurrences of each element in an array?**

```js
const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);
// { apple: 3, banana: 2, mango: 1 }
```

`reduce()` builds an object where each key is an element and the value is how many times it appears. The `|| 0` ensures that if the key does not exist yet, it starts from `0` before incrementing.

---

**60. How do you remove falsy values from an array?**

```js
const arr = [0, 1, false, 2, "", 3, null, undefined, NaN, 4];

// Method 1: filter with Boolean constructor — most concise
const clean1 = arr.filter(Boolean);
// [1, 2, 3, 4]

// Method 2: filter with explicit check
const clean2 = arr.filter(x => !!x);
// [1, 2, 3, 4]
```

`filter(Boolean)` passes each element to the `Boolean` function which converts it to `true` or `false`. All falsy values (`0`, `false`, `""`, `null`, `undefined`, `NaN`) are filtered out.
