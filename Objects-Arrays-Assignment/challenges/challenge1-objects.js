// Challenge 1: Object Manipulation
/*
  Task 1.1: mergeObjects(obj1, obj2)
  
  Merges two objects into one.
  If both objects have the same key, the value from obj2 overrides obj1.
*/

function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// Example Usage
const obj1 = { name: "Avinash", age: 23, city: "Ramgarh" };
const obj2 = { age: 25, country: "India" };

console.log(mergeObjects(obj1, obj2));
// { name: "Avinash", age: 25, city: "Ramgarh", country: "India" }
// age is overridden by obj2


/*
  Task 1.2: deepEqual(obj1, obj2)

  Checks if two objects are deeply equal, including nested objects and arrays.
  Returns true if both objects have the same keys and values at all levels.
  Returns false if they differ at any level.
*/

function deepEqual(obj1, obj2) {
  // If both values are strictly equal (handles primitives and same reference)
  if (obj1 === obj2) return true;

  // If either value is null or not an object, they are not equal
  if (obj1 === null || obj2 === null) return false;
  if (typeof obj1 !== "object" || typeof obj2 !== "object") return false;

  // Get keys of both objects
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  // If number of keys differ, objects are not equal
  if (keys1.length !== keys2.length) return false;

  // Recursively check each key and value
  for (let key of keys1) {
    // If obj2 doesn't have the key at all
    if (!obj2.hasOwnProperty(key)) return false;

    // Recursively compare the values
    if (!deepEqual(obj1[key], obj2[key])) return false;
  }

  return true;
}

// Example Usage
const a = { name: "Avinash", address: { city: "Ramgarh", pin: 829122 } };
const b = { name: "Avinash", address: { city: "Ramgarh", pin: 829122 } };
const c = { name: "Avinash", address: { city: "Hazaribagh", pin: 825301 } };

console.log(deepEqual(a, b)); // true
console.log(deepEqual(a, c)); // false

/*
  Task 1.3: flattenObject(obj)

  Flattens a deeply nested object into a single-level object.
  Nested keys are joined with a dot (.) to represent their path.

  Example:
  { a: 1, b: { c: 2, d: { e: 3 } } }
  becomes
  { "a": 1, "b.c": 2, "b.d.e": 3 }
*/

function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    if (!obj.hasOwnProperty(key)) continue;

    // Build the new key path by joining with dot
    const newKey = parentKey ? parentKey + "." + key : key;

    if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
      // If value is a nested object, recurse deeper
      flattenObject(obj[key], newKey, result);
    } else {
      // If value is a primitive, assign it to the result
      result[newKey] = obj[key];
    }
  }

  return result;
}

// Example Usage
const nested = {
  a: 1,
  b: {
    c: 2,
    d: {
      e: 3
    }
  }
};

console.log(flattenObject(nested));
// { "a": 1, "b.c": 2, "b.d.e": 3 }

const user = {
  name: "Avinash",
  address: {
    city: "Ramgarh",
    location: {
      state: "Jharkhand",
      country: "India"
    }
  }
};

console.log(flattenObject(user));
// {
//   "name": "Avinash",
//   "address.city": "Ramgarh",
//   "address.location.state": "Jharkhand",
//   "address.location.country": "India"
// }

/*
  Task 1.4: groupBy(array, key)

  Groups an array of objects by a specified key.
  Returns an object where each key is a unique value of the given property,
  and the value is an array of all objects that have that property value.
*/

function groupBy(array, key) {
  return array.reduce((result, currentItem) => {
    // Get the value of the grouping key from current item
    const groupKey = currentItem[key];

    // If this group doesn't exist yet, create an empty array for it
    if (!result[groupKey]) {
      result[groupKey] = [];
    }

    // Push the current item into its group
    result[groupKey].push(currentItem);

    return result;
  }, {});
}

// Example Usage
const users = [
  { name: "Avinash", age: 23 },
  { name: "Rahul",   age: 25 },
  { name: "Priya",   age: 23 },
  { name: "Sneha",   age: 25 },
  { name: "Amit",    age: 30 }
];

console.log(groupBy(users, "age"));
// {
//   23: [{ name: "Avinash", age: 23 }, { name: "Priya", age: 23 }],
//   25: [{ name: "Rahul", age: 25 }, { name: "Sneha", age: 25 }],
//   30: [{ name: "Amit", age: 30 }]
// }

const employees = [
  { name: "Avinash", dept: "IT" },
  { name: "Rahul",   dept: "HR" },
  { name: "Priya",   dept: "IT" },
  { name: "Amit",    dept: "Finance" }
];

console.log(groupBy(employees, "dept"));
// {
//   IT:      [{ name: "Avinash", dept: "IT" }, { name: "Priya", dept: "IT" }],
//   HR:      [{ name: "Rahul", dept: "HR" }],
//   Finance: [{ name: "Amit", dept: "Finance" }]
// }

/*
  Task 1.5: objectDiff(obj1, obj2)

  Compares two objects and returns a new object containing only the properties
  that are different between the two objects.
  
  For each differing key, the result shows:
  { key: { oldValue: ..., newValue: ... } }

  Only checks own enumerable properties of obj1 and obj2.
*/

function objectDiff(obj1, obj2) {
  const diff = {};

  // Get all unique keys from both objects
  const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  for (let key of allKeys) {
    const val1 = obj1[key];
    const val2 = obj2[key];

    // Use JSON.stringify for simple deep comparison of values
    if (JSON.stringify(val1) !== JSON.stringify(val2)) {
      diff[key] = {
        oldValue: val1,
        newValue: val2
      };
    }
  }

  return diff;
}

// Example Usage
const original = {
  name: "Avinash",
  age: 23,
  city: "Ramgarh",
  country: "India"
};

const updated = {
  name: "Avinash",
  age: 25,
  city: "Hyderabad",
  country: "India"
};

console.log(objectDiff(original, updated));
// {
//   age:  { oldValue: 23,        newValue: 25 },
//   city: { oldValue: "Ramgarh", newValue: "Hyderabad" }
// }

// Keys present in one but not the other
const obj3 = { a: 1, b: 2, c: 3 };
const obj4 = { a: 1, b: 99 };

console.log(objectDiff(obj3, obj4));
// {
//   b: { oldValue: 2,         newValue: 99 },
//   c: { oldValue: 3,         newValue: undefined }
// }