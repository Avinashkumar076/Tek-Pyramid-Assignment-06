# Section D.1 — Objects Interview Questions & Answers

---

## Basic Level (1-20)

**1. What is an object in JavaScript?**

An object in JavaScript is a non-primitive reference type used to store collections of key-value pairs. Keys are strings or Symbols and values can be any data type. Objects are stored in heap memory and variables hold a reference to that memory location, not the actual value.

---

**2. What are the different ways to create objects?**

There are 5 ways to create objects in JavaScript:
- Object literal: `const obj = { key: value }`
- Object constructor: `const obj = new Object()`
- Object.create(): `const obj = Object.create(prototype)`
- Constructor function: `function Person(name) { this.name = name }`
- ES6 Class: `class Person { constructor(name) { this.name = name } }`

---

**3. What is the difference between dot notation and bracket notation?**

Dot notation is used when the property name is a valid identifier and is known at the time of writing the code. Bracket notation is more flexible and is used when the property name is stored in a variable, contains spaces or special characters, or is being accessed dynamically. Dot notation cannot evaluate expressions but bracket notation can.

---

**4. How do you add a property to an object?**

We can add a property using dot notation or bracket notation after the object is created.

```js
const obj = { name: "Avinash" };
obj.age     = 23;        // dot notation
obj["city"] = "Ramgarh"; // bracket notation
```

---

**5. How do you delete a property from an object?**

We use the `delete` operator to remove a property from an object.

```js
const obj = { name: "Avinash", age: 23 };
delete obj.age;
console.log(obj); // { name: "Avinash" }
```

---

**6. What does the delete operator return?**

The `delete` operator returns `true` in most cases — even if the property does not exist. It returns `false` only when trying to delete a non-configurable property. In strict mode, attempting to delete a non-configurable property throws a TypeError.

---

**7. What is the difference between obj.property and obj["property"]?**

Both access the same property and produce the same result for valid identifiers. The difference is that dot notation is static — the property name must be hardcoded. Bracket notation is dynamic — the property name can be a variable or any expression that evaluates to a string.

```js
const key = "name";
obj.name    // static access
obj[key]    // dynamic access — evaluates key as "name"
obj["name"] // same as obj.name
```

---

**8. Can object keys be numbers? If yes, how do you access them?**

Yes, object keys can be numbers but they are automatically converted to strings internally. They must be accessed using bracket notation since dot notation does not work with numeric keys.

```js
const obj = { 1: "one", 2: "two" };
console.log(obj[1]);   // "one"
console.log(obj["1"]); // "one" — same result, key is stored as string
// console.log(obj.1); — SyntaxError
```

---

**9. What are object methods?**

Object methods are functions stored as property values inside an object. They define the behavior or actions that an object can perform. When a function is called as a property of an object, it is referred to as a method of that object.

```js
const obj = {
  greet() {
    console.log("Hello");
  }
};
obj.greet(); // "Hello"
```

---

**10. What is the this keyword in object methods?**

`this` inside an object method refers to the object that called the method. It gives the method access to the object's own properties. The value of `this` is determined at call time, not at definition time. Arrow functions do not have their own `this` — they inherit it from the surrounding lexical scope.

---

**11. What is Object.keys()? What does it return?**

`Object.keys()` is a static method that returns an array of a given object's own enumerable property names in the same order they were inserted. It does not include inherited properties from the prototype chain.

```js
const obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj)); // ["a", "b", "c"]
```

---

**12. What is Object.values()? What does it return?**

`Object.values()` is a static method that returns an array of a given object's own enumerable property values in the same order as `Object.keys()`.

```js
const obj = { a: 1, b: 2, c: 3 };
console.log(Object.values(obj)); // [1, 2, 3]
```

---

**13. What is Object.entries()? What does it return?**

`Object.entries()` returns an array of a given object's own enumerable `[key, value]` pairs. It is the most convenient method when both the key and value are needed during iteration.

```js
const obj = { a: 1, b: 2 };
console.log(Object.entries(obj)); // [["a", 1], ["b", 2]]
```

---

**14. How do you check if a property exists in an object?**

There are three ways to check property existence:
- `hasOwnProperty()` — checks only own properties
- `in` operator — checks own and inherited properties
- `undefined` check — unreliable if value is intentionally `undefined`

```js
const obj = { name: "Avinash" };
obj.hasOwnProperty("name"); // true
"name" in obj;              // true
obj.name !== undefined;     // true
```

---

**15. What is the difference between in operator and hasOwnProperty()?**

The `in` operator checks both own properties and all properties inherited through the prototype chain. `hasOwnProperty()` checks only the object's own properties and ignores the prototype chain. For plain data objects they produce the same result, but when prototype properties are involved, `in` returns `true` for inherited properties while `hasOwnProperty()` returns `false`.

---

**16. What are computed property names?**

Computed property names allow us to use an expression as a property key inside an object literal by wrapping it in square brackets. The expression is evaluated at runtime and its result is used as the key name.

```js
const key = "name";
const obj = { [key]: "Avinash" };
console.log(obj.name); // "Avinash"
```

---

**17. What is object destructuring?**

Object destructuring is an ES6 syntax that allows us to extract properties from an object and assign them to variables in a single concise statement. The variable names must match the property names unless we rename them during destructuring.

```js
const { name, age } = { name: "Avinash", age: 23 };
console.log(name); // "Avinash"
```

---

**18. How do you rename variables during object destructuring?**

We use a colon after the property name to assign it to a different variable name during destructuring.

```js
const person = { name: "Avinash", age: 23 };
const { name: fullName, age: years } = person;
console.log(fullName); // "Avinash"
console.log(years);    // 23
```

---

**19. What are default values in object destructuring?**

Default values are assigned using `=` during destructuring. The default is used only when the property does not exist in the object or its value is `undefined`. It does not apply for `null` or other falsy values.

```js
const { name, country = "India" } = { name: "Avinash" };
console.log(country); // "India" — default used since property doesn't exist
```

---

**20. What is the rest operator in object destructuring?**

The rest operator (`...`) in object destructuring collects all remaining properties that were not explicitly destructured into a new plain object.

```js
const { name, ...rest } = { name: "Avinash", age: 23, city: "Ramgarh" };
console.log(rest); // { age: 23, city: "Ramgarh" }
```

---

## Intermediate Level (21-40)

**21. What is the difference between shallow copy and deep copy?**

A shallow copy creates a new object but only copies the first level of properties. Nested objects are still referenced, not duplicated, so changes to nested properties affect both the original and the copy. A deep copy creates a completely independent copy at all levels — no references are shared between the original and the copy.

---

**22. How do you create a shallow copy of an object?**

Two common ways to create a shallow copy:

```js
const original = { a: 1, b: { c: 2 } };

const copy1 = Object.assign({}, original);
const copy2 = { ...original };
```

Both produce the same result — a new object at the top level but shared references for nested objects.

---

**23. How do you create a deep copy of an object?**

Three approaches for deep copying:

```js
// Method 1: JSON trick — simple but does not handle functions, undefined, Date, RegExp
const deep1 = JSON.parse(JSON.stringify(original));

// Method 2: structuredClone — modern native approach, handles most types
const deep2 = structuredClone(original);

// Method 3: Custom recursive function — asked in interviews
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  const clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) clone[key] = deepClone(obj[key]);
  }
  return clone;
}
```

---

**24. What is Object.assign() and how does it work?**

`Object.assign()` copies all enumerable own properties from one or more source objects into a target object. It modifies and returns the target object. If the same key exists in multiple sources, the last source wins. It performs a shallow copy.

```js
const result = Object.assign({}, { a: 1 }, { b: 2 }, { a: 99 });
console.log(result); // { a: 99, b: 2 }
```

---

**25. What is the spread operator for objects?**

The spread operator (`...`) expands an object's own enumerable properties into another object literal. It is a cleaner alternative to `Object.assign()` for merging and copying objects.

```js
const merged  = { ...obj1, ...obj2 };    // merge
const copy    = { ...original };         // shallow copy
const updated = { ...obj, age: 25 };     // override specific property
```

---

**26. What is Object.freeze()? What does it do?**

`Object.freeze()` makes an object immutable at the first level. After freezing, no properties can be added, deleted, or modified. It returns the frozen object. The freeze is shallow — nested objects inside a frozen object are still mutable.

---

**27. What is Object.seal()? What's the difference from Object.freeze()?**

`Object.seal()` prevents adding new properties and deleting existing ones but still allows modification of existing property values. `Object.freeze()` prevents everything — no additions, deletions, or modifications at all. Sealed objects are partially locked while frozen objects are completely locked.

---

**28. What is Object.isFrozen() and Object.isSealed()?**

`Object.isFrozen()` returns `true` if the object cannot be modified in any way. `Object.isSealed()` returns `true` if no properties can be added or deleted. A frozen object is always sealed but a sealed object is not necessarily frozen since values can still be changed.

```js
const obj = Object.freeze({ a: 1 });
console.log(Object.isFrozen(obj)); // true
console.log(Object.isSealed(obj)); // true — frozen implies sealed
```

---

**29. What are property descriptors in JavaScript?**

Property descriptors are metadata objects that describe the behavior of an object property. Every property has an associated descriptor with the following attributes: `value`, `writable`, `enumerable`, and `configurable`. We can read descriptors using `Object.getOwnPropertyDescriptor()` and define them using `Object.defineProperty()`.

---

**30. What is Object.defineProperty()?**

`Object.defineProperty()` defines a new property or modifies an existing property on an object with precise control over its descriptor attributes — whether it can be written to, enumerated in loops, or reconfigured and deleted.

```js
Object.defineProperty(obj, "id", {
  value: 101,
  writable: false,
  enumerable: true,
  configurable: false
});
```

---

**31. What are enumerable properties?**

Enumerable properties are properties that show up during iteration — in `for...in` loops, `Object.keys()`, `Object.values()`, `Object.entries()`, and `JSON.stringify()`. By default, properties created through regular assignment are enumerable. Properties created with `Object.defineProperty()` default to non-enumerable unless explicitly set to `true`.

---

**32. What are writable properties?**

Writable properties are properties whose values can be changed after they are set. When `writable` is set to `false` using `Object.defineProperty()`, the value becomes read-only and any attempt to change it silently fails in non-strict mode or throws a TypeError in strict mode.

---

**33. What are configurable properties?**

Configurable properties are properties that can be deleted using the `delete` operator and whose descriptor can be changed using `Object.defineProperty()` again. When `configurable` is set to `false`, the property becomes permanent — it cannot be deleted and its descriptor attributes cannot be changed.

---

**34. How do you iterate over object properties?**

Three main ways to iterate over object properties:

```js
// for...in — own + inherited enumerable properties
for (let key in obj) { }

// Object.keys() — own enumerable properties only
Object.keys(obj).forEach(key => { });

// Object.entries() — own enumerable [key, value] pairs
for (let [key, value] of Object.entries(obj)) { }
```

---

**35. What is for...in loop for objects?**

`for...in` iterates over all enumerable properties of an object including those inherited from the prototype chain. It is important to use `hasOwnProperty()` inside the loop when we only want to process own properties and avoid unexpected behavior from inherited ones.

---

**36. How do you get only own properties (not inherited)?**

Use `Object.keys()`, `Object.values()`, or `Object.entries()` which all return only own enumerable properties. Alternatively, use `hasOwnProperty()` inside a `for...in` loop to filter out inherited properties.

---

**37. What is Object.getOwnPropertyNames()?**

`Object.getOwnPropertyNames()` returns an array of all own property names including non-enumerable ones. This is different from `Object.keys()` which only returns enumerable properties.

```js
const obj = { a: 1 };
Object.defineProperty(obj, "hidden", { value: 2, enumerable: false });
console.log(Object.keys(obj));                // ["a"]
console.log(Object.getOwnPropertyNames(obj)); // ["a", "hidden"]
```

---

**38. What is Object.getOwnPropertyDescriptor()?**

`Object.getOwnPropertyDescriptor()` returns the property descriptor object for a specific own property of an object. It gives us the `value`, `writable`, `enumerable`, and `configurable` attributes of that property.

```js
const obj = { name: "Avinash" };
console.log(Object.getOwnPropertyDescriptor(obj, "name"));
// { value: "Avinash", writable: true, enumerable: true, configurable: true }
```

---

**39. What is the prototype chain in objects?**

The prototype chain is a mechanism in JavaScript where every object has an internal link to another object called its prototype. When we access a property that does not exist on the object itself, JavaScript automatically looks up the prototype chain until it finds the property or reaches `null` at the end of the chain. This is the foundation of inheritance in JavaScript.

---

**40. What is Object.create() and how does it work?**

`Object.create()` creates a new object with a specified object as its prototype. This allows us to set up prototype-based inheritance directly without using constructor functions or classes. The newly created object inherits all properties and methods from the prototype object but does not copy them.

```js
const animal = { speak() { console.log("Sound"); } };
const dog    = Object.create(animal);
dog.name     = "Bruno";
dog.speak(); // "Sound" — inherited from animal
```

---

## Advanced Level — Output Based (41-60)

**41. What will be the output?**

```js
const obj = { a: 1, b: 2 };
delete obj.a;
console.log(obj);
```

Output: `{ b: 2 }`

The `delete` operator removes the property `a` completely from the object. Only `b` remains.

---

**42. What will be the output?**

```js
const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123;
a[c] = 456;
console.log(a[b]);
```

Output: `456`

When an object is used as a property key, JavaScript calls `.toString()` on it which returns `"[object Object]"` for both `b` and `c`. So both `a[b]` and `a[c]` refer to the same key `"[object Object]"`. The second assignment `a[c] = 456` overwrites the first, so `a[b]` returns `456`.

---

**43. What will be the output?**

```js
const obj = { x: 1, y: 2, x: 3 };
console.log(obj);
```

Output: `{ x: 3, y: 2 }`

Duplicate keys in an object literal are allowed in JavaScript. The second definition of `x` overwrites the first. The final object contains `x: 3` and `y: 2`.

---

**44. What will be the output?**

```js
const person = {
  name: "John",
  greet: function() {
    console.log(this.name);
  }
};
const greet = person.greet;
greet();
```

Output: `undefined` (or empty string in browser)

When `greet` is extracted from `person` and called as a standalone function, it loses its `this` binding. In non-strict mode, `this` defaults to the global object which does not have a `name` property, so `undefined` is logged. In strict mode, `this` is `undefined` and it throws a TypeError.

---

**45. What will be the output?**

```js
const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };
obj2.b.c = 3;
console.log(obj1.b.c);
```

Output: `3`

The spread operator creates a shallow copy. The top-level property `a` is copied by value but the nested object `b` is still a shared reference. So when `obj2.b.c` is changed to `3`, `obj1.b.c` is also affected.

---

**46. What will be the output?**

```js
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2;
obj.b = 3;
console.log(obj);
```

Output: `{ a: 1 }`

`Object.freeze()` makes the object immutable. Any attempt to modify, add, or delete properties silently fails in non-strict mode. The object remains exactly as it was before freezing.

---

**47. What will be the output?**

```js
const obj = { a: 1, b: 2, c: 3 };
const { a, ...rest } = obj;
console.log(rest);
```

Output: `{ b: 2, c: 3 }`

The rest operator in object destructuring collects all properties that were not explicitly destructured into a new plain object. Since `a` was destructured, the remaining properties `b` and `c` are collected into `rest`.

---

**48. What will be the output?**

```js
const obj = {};
Object.defineProperty(obj, "name", {
  value: "John",
  writable: false
});
obj.name = "Jane";
console.log(obj.name);
```

Output: `"John"`

Since `writable` is set to `false`, the property cannot be changed. The assignment `obj.name = "Jane"` silently fails in non-strict mode and `obj.name` remains `"John"`.

---

**49. What will be the output?**

```js
const obj = { 1: "a", 2: "b" };
console.log(obj[1]);
console.log(obj["1"]);
```

Output:
```
"a"
"a"
```

Numeric keys in objects are automatically converted to strings. So `obj[1]` and `obj["1"]` both access the same property since `1` gets converted to `"1"` when used as a key.

---

**50. What will be the output?**

```js
const person = {
  name: "John",
  getName: () => {
    return this.name;
  }
};
console.log(person.getName());
```

Output: `undefined`

Arrow functions do not have their own `this` binding. They inherit `this` from the surrounding lexical scope at the time of definition. Since the arrow function is defined in the module or global scope, `this` refers to the global object which does not have a `name` property, so `undefined` is returned.

---

**51. What happens when you try to access a non-existent property?**

Accessing a property that does not exist on an object returns `undefined`. JavaScript does not throw an error. However, trying to access a property on `undefined` throws a TypeError.

```js
const obj = { name: "Avinash" };
console.log(obj.age);         // undefined — no error
console.log(obj.age.years);   // TypeError — cannot read property of undefined
console.log(obj?.age?.years); // undefined — safe with optional chaining
```

---

**52. How do you clone an object with nested objects correctly?**

For a correct deep clone that handles nested objects we use `structuredClone()` in modern JavaScript, `JSON.parse(JSON.stringify())` for simple objects without functions or special types, or a custom recursive function for interview scenarios.

---

**53. What is the difference between Object.keys() and for...in?**

`Object.keys()` returns only the object's own enumerable property names as an array and does not traverse the prototype chain. `for...in` iterates over all enumerable properties including inherited ones from the prototype chain. In modern development `Object.keys()` is preferred for safety and predictability.

---

**54. How do you convert an object to an array?**

```js
const obj = { a: 1, b: 2, c: 3 };

Object.keys(obj);    // ["a", "b", "c"] — array of keys
Object.values(obj);  // [1, 2, 3]       — array of values
Object.entries(obj); // [["a",1],["b",2],["c",3]] — array of pairs
```

---

**55. How do you convert an array to an object?**

```js
const entries = [["name", "Avinash"], ["age", 23]];

// Method 1: Object.fromEntries()
const obj1 = Object.fromEntries(entries);

// Method 2: reduce
const obj2 = entries.reduce((acc, [key, val]) => {
  acc[key] = val;
  return acc;
}, {});

console.log(obj1); // { name: "Avinash", age: 23 }
```

---

**56. What are getters and setters in objects?**

Getters and setters are special methods that allow us to define computed properties and intercept property access and assignment.

```js
const person = {
  firstName: "Avinash",
  lastName:  "Kumar",
  get fullName() {
    return this.firstName + " " + this.lastName;
  },
  set fullName(value) {
    const parts    = value.split(" ");
    this.firstName = parts[0];
    this.lastName  = parts[1];
  }
};

console.log(person.fullName);  // "Avinash Kumar"
person.fullName = "Rahul Singh";
console.log(person.firstName); // "Rahul"
```

---

**57. How do you make a property non-enumerable?**

Using `Object.defineProperty()` with `enumerable: false`.

```js
const obj = { a: 1 };
Object.defineProperty(obj, "hidden", { value: 99, enumerable: false });
console.log(Object.keys(obj)); // ["a"] — hidden not included
console.log(obj.hidden);       // 99 — still accessible directly
```

---

**58. What is the difference between obj.prop and obj['prop'] in terms of performance?**

In modern JavaScript engines, there is virtually no performance difference between dot notation and bracket notation for simple string keys. Both are optimized by the engine. The choice between them should be based on readability and use case — dot notation for static known keys and bracket notation for dynamic access.

---

**59. How do you check if an object is empty?**

```js
const obj = {};

// Method 1: Object.keys() length check — most common
console.log(Object.keys(obj).length === 0); // true

// Method 2: JSON.stringify
console.log(JSON.stringify(obj) === "{}"); // true

// Method 3: for...in with hasOwnProperty
function isEmpty(obj) {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) return false;
  }
  return true;
}
```

---

**60. What is Object.is() and how is it different from ===?**

`Object.is()` is similar to `===` but handles two special cases differently. `===` treats `NaN !== NaN` and `-0 === +0`, while `Object.is()` treats `NaN === NaN` as `true` and `-0 === +0` as `false`.

```js
console.log(NaN === NaN);         // false
console.log(Object.is(NaN, NaN)); // true

console.log(-0 === +0);           // true
console.log(Object.is(-0, +0));   // false
```
