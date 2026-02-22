//Challenge 2: Array Transformation
/*
  Task 2.1: chunk(array, size)

  Splits an array into chunks of the specified size.
  The last chunk may contain fewer elements if the array
  does not divide evenly by the size.

  Example:
  chunk([1, 2, 3, 4, 5, 6, 7], 3)
  Result: [[1, 2, 3], [4, 5, 6], [7]]
*/

function chunk(array, size) {
  const result = [];

  for (let i = 0; i < array.length; i += size) {
    // slice from current index to current index + size
    result.push(array.slice(i, i + size));
  }

  return result;
}

// Example Usage
console.log(chunk([1, 2, 3, 4, 5, 6, 7], 3));
// [[1, 2, 3], [4, 5, 6], [7]]

console.log(chunk([1, 2, 3, 4, 5, 6], 2));
// [[1, 2], [3, 4], [5, 6]]

console.log(chunk([1, 2, 3], 5));
// [[1, 2, 3]] — size bigger than array, returns single chunk

/*
  Task 2.2: unique(array)

  Returns a new array with all duplicate values removed.
  Only unique values are kept, in their original order of appearance.

  Example:
  unique([1, 2, 2, 3, 4, 4, 5])
  Result: [1, 2, 3, 4, 5]
*/

function unique(array) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    // Only add the element if it has not been added before
    if (result.indexOf(array[i]) === -1) {
      result.push(array[i]);
    }
  }

  return result;
}

// Example Usage
console.log(unique([1, 2, 2, 3, 4, 4, 5]));
// [1, 2, 3, 4, 5]

console.log(unique(["apple", "banana", "apple", "mango", "banana"]));
// ["apple", "banana", "mango"]

console.log(unique([1, 1, 1, 1]));
// [1]

/*
  Task 2.3: difference(arr1, arr2)

  Returns a new array containing elements that are present in arr1
  but NOT present in arr2.

  Example:
  difference([1, 2, 3, 4, 5], [2, 4])
  Result: [1, 3, 5]
*/

function difference(arr1, arr2) {
  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    // Only keep elements from arr1 that do not exist in arr2
    if (arr2.indexOf(arr1[i]) === -1) {
      result.push(arr1[i]);
    }
  }

  return result;
}

// Example Usage
console.log(difference([1, 2, 3, 4, 5], [2, 4]));
// [1, 3, 5]

console.log(difference(["apple", "banana", "mango", "orange"], ["banana", "orange"]));
// ["apple", "mango"]

console.log(difference([1, 2, 3], [1, 2, 3]));
// [] — no difference, all elements are in arr2

/*
  Task 2.4: intersection(arr1, arr2)

  Returns a new array containing elements that are common
  in both arr1 and arr2.

  Example:
  intersection([1, 2, 3, 4], [2, 4, 6])
  Result: [2, 4]
*/

function intersection(arr1, arr2) {
  const result = [];

  for (let i = 0; i < arr1.length; i++) {
    // Only keep elements from arr1 that also exist in arr2
    if (arr2.indexOf(arr1[i]) !== -1) {
      result.push(arr1[i]);
    }
  }

  return result;
}

// Example Usage
console.log(intersection([1, 2, 3, 4], [2, 4, 6]));
// [2, 4]

console.log(intersection(["apple", "banana", "mango"], ["banana", "mango", "orange"]));
// ["banana", "mango"]

console.log(intersection([1, 2, 3], [4, 5, 6]));
// [] — no common elements

/*
  Task 2.5: flatten(array, depth)

  Flattens a nested array up to the specified depth.
  Does NOT use the built-in flat() method.
  
  If depth is 1, only the first level of nesting is flattened.
  If depth is Infinity, all levels are flattened completely.

  Example:
  flatten([1, [2, [3, [4]]]], 1)
  Result: [1, 2, [3, [4]]]

  flatten([1, [2, [3, [4]]]], Infinity)
  Result: [1, 2, 3, 4]
*/

function flatten(array, depth = 1) {
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (Array.isArray(array[i]) && depth > 0) {
      // If current element is an array and we still have depth remaining,
      // recursively flatten it with depth reduced by 1
      const flattened = flatten(array[i], depth - 1);

      // Push each element of the flattened result individually
      for (let j = 0; j < flattened.length; j++) {
        result.push(flattened[j]);
      }
    } else {
      // If not an array or depth is 0, push element as it is
      result.push(array[i]);
    }
  }

  return result;
}

// Example Usage
console.log(flatten([1, [2, [3, [4]]]], 1));
// [1, 2, [3, [4]]]

console.log(flatten([1, [2, [3, [4]]]], 2));
// [1, 2, 3, [4]]

console.log(flatten([1, [2, [3, [4]]]], Infinity));
// [1, 2, 3, 4]

console.log(flatten([[1, 2], [3, 4], [5, 6]], 1));
// [1, 2, 3, 4, 5, 6]