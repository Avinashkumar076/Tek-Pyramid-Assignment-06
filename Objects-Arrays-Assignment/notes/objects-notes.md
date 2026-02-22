# Section A: Objects — Complete Deep Dive

---

## A.1 What Are Objects?

### Definition

An Object in JavaScript is a non-primitive, reference type data structure used to store collections of key-value pairs. Unlike primitive data types (string, number, boolean, etc.) which store a single value, objects can store multiple values of different types under named properties.

Key characteristics of objects:
- Keys are either strings or Symbols
- Values can be any data type — primitive, array, function, or another object
- Objects are reference types, meaning variables hold a reference to the memory location, not the actual value
- Objects are mutable — properties can be added, modified, or deleted after creation
- Objects are unordered collections — property order is not guaranteed (though modern engines maintain insertion order for string keys)

In JavaScript, objects are the foundation of:
- JSON data format
- DOM manipulation
- API request and response handling
- Object Oriented Programming patterns
- Configuration and settings management

### Syntax

```js
const objectName = {
  key1: value1,
  key2: value2,
  key3: value3
};
```

### Example

```js
const person = {
  name: "Avinash",
  age: 23,
  city: "Ramgarh"
};
```

### Explanation

- `person` is the object stored in memory as a reference
- `name`, `age`, `city` are the keys also called properties of the object
- `"Avinash"`, `23`, `"Ramgarh"` are the corresponding values
- Keys are internally stored as strings even if we write them without quotes
- The entire object is stored in heap memory and the variable `person` holds a reference to that memory location

### Edge Case

```js
const a = { name: "Avinash" };
const b = a; // b is not a copy, it's the same reference

b.name = "Kumar";
console.log(a.name); // "Kumar" — a is also affected
```

Since objects are reference types, assigning one object to another variable does not create a new object. Both variables point to the same memory location. This is a very common source of bugs.

### Interview Point

When asked "what is an object in JavaScript", the answer should include that objects are reference types, not value types. This distinction matters because two objects with the same content are not equal when compared with `===` since the comparison checks the reference, not the content.

```js
const obj1 = { name: "Avinash" };
const obj2 = { name: "Avinash" };
console.log(obj1 === obj2); // false — different references in memory
```

---

## A.2 Object Creation Methods

### Definition

JavaScript provides multiple ways to create objects. Each method has its own use case depending on the requirement — whether we need a simple one-time object, a reusable blueprint, or an object with a specific prototype chain.

---

### Method 1 — Object Literal

This is the most commonly used and recommended way to create objects. We directly define the object and its properties inside curly braces.

```js
const student = {
  name: "Avinash",
  age: 23,
  course: "MERN Stack"
};
```

This is the preferred approach for creating single, standalone objects in real-world development. Most configuration objects, data objects, and utility objects in React and Node.js projects are created this way.

---

### Method 2 — Object Constructor

We use the built-in `Object` constructor function with the `new` keyword to create an empty object and then add properties to it.

```js
const person = new Object();
person.name = "Avinash";
person.age = 23;
```

This approach is rarely used in modern development because the object literal syntax achieves the same result with cleaner and shorter code. However, it is important to know this exists because it demonstrates that object literals are essentially syntactic sugar over this constructor approach.

---

### Method 3 — Object.create()

`Object.create()` creates a new object with a specified object as its prototype. This gives us direct control over the prototype chain.

```js
const prototype = {
  greet: function() {
    console.log("Hello, I am " + this.name);
  }
};

const obj = Object.create(prototype);
obj.name = "Avinash";
obj.greet(); // "Hello, I am Avinash"
```

The object `obj` does not have `greet` as its own property. It inherits it from the prototype object. This is the foundation of prototypal inheritance in JavaScript.

---

### Method 4 — Constructor Function

Before ES6 classes were introduced, constructor functions were the standard way to create multiple objects with the same structure. The function acts as a blueprint.

```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("Avinash", 23);
const person2 = new Person("Rahul", 25);
```

When called with `new`, the function creates a new empty object, sets `this` to that object, and returns it automatically. This pattern is still valid and is commonly asked in interviews.

---

### Method 5 — ES6 Class Syntax

ES6 introduced the `class` keyword which provides a cleaner and more structured syntax for creating objects using a blueprint. Internally, it still uses prototypal inheritance — the class syntax is syntactic sugar over constructor functions.

```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

const person1 = new Person("Avinash", 23);
```

This is the most used pattern in modern JavaScript, especially in React component architecture and Node.js service layers.

### Edge Case

```js
const obj1 = new Object({ name: "Avinash" });
const obj2 = { name: "Avinash" };
console.log(obj1.name); // "Avinash"
console.log(obj2.name); // "Avinash"
// Both behave identically
```

### Interview Point

A common interview question is — "what is the difference between a constructor function and an ES6 class?" The answer is that both achieve the same result using prototypal inheritance, but ES6 classes have stricter behavior. Classes are not hoisted like constructor functions, and they always run in strict mode. Also, class methods are non-enumerable by default, meaning they do not show up in `for...in` loops or `Object.keys()`.

---

## A.3 Accessing Object Properties

### Definition

Once an object is created, its properties can be accessed using two notations — dot notation and bracket notation. Both access the same property but have different use cases depending on the situation.

### Syntax

```js
// Dot Notation
objectName.propertyName

// Bracket Notation
objectName["propertyName"]
objectName[variable]
```

### Example

```js
const user = { name: "Avinash", age: 23 };

// Dot Notation
console.log(user.name); // "Avinash"

// Bracket Notation
console.log(user["age"]); // 23

// Dynamic property access using a variable
const prop = "name";
console.log(user[prop]); // "Avinash"
```

### Explanation

Dot notation is clean and readable and is used in most cases where the property name is known and is a valid identifier. Bracket notation is more flexible and is necessary when the property name is dynamic, stored in a variable, contains spaces or special characters, or starts with a number.

When to use bracket notation:
- Property name has spaces: `obj["my name"]`
- Property name is stored in a variable
- Property name starts with a number or contains special characters
- Property is being accessed dynamically inside a loop or function

### Edge Case

```js
const obj = { "first name": "Avinash" };
console.log(obj["first name"]); // "Avinash" — only bracket notation works here
// console.log(obj.first name); — SyntaxError
```

### Interview Point

A common output-based interview question involves dynamic property access. If a property name is stored in a variable, dot notation will not work because JavaScript will look for a property literally named after the variable name, not its value. Only bracket notation evaluates the variable and uses its value as the property name.

```js
const key = "name";
const user = { name: "Avinash" };

console.log(user.key);  // undefined — looks for property named "key"
console.log(user[key]); // "Avinash" — evaluates key as "name"
```

---

## A.4 Adding, Modifying, and Deleting Properties

### Definition

JavaScript objects are dynamic and mutable by default. This means we can add new properties, update existing property values, or remove properties from an object at any point after it is created, even if the object was declared with `const`.

### Syntax

```js
// Adding
object.newKey = value;
object["newKey"] = value;

// Modifying
object.existingKey = newValue;

// Deleting
delete object.key;
```

### Example

```js
const person = { name: "Avinash" };

// Adding properties
person.age = 23;
person["city"] = "Ramgarh";

// Modifying
person.name = "Avinash Kumar";

// Deleting
delete person.age;

console.log(person); // { name: "Avinash Kumar", city: "Ramgarh" }
```

### Explanation

Even though `person` is declared with `const`, we can still modify its properties. The `const` keyword only prevents reassignment of the variable itself — meaning we cannot do `person = {}` but we can freely add, update, or delete properties inside the object. The `delete` operator completely removes the property and its key from the object.

### Edge Case

```js
const obj = { name: "Avinash" };
console.log(delete obj.name);        // true
console.log(delete obj.nonExistent); // true — returns true even if property doesn't exist
console.log(delete obj);             // false — cannot delete a variable itself
```

The `delete` operator always returns `true` except when trying to delete a non-configurable property, in which case it returns `false` in strict mode and silently fails in non-strict mode.

### Interview Point

A commonly asked question is — "can we modify an object declared with `const`?" The answer is yes, because `const` prevents reassignment of the variable binding, not mutation of the value it points to. To prevent modification of properties, we need to use `Object.freeze()`. Another important point is that `delete` only works on own properties of an object. It cannot delete variables, function declarations, or properties inherited from the prototype chain.

---

## A.5 Object Methods

### Definition

An object method is a function stored as a property inside an object. When a function is assigned as the value of an object property, it becomes a method of that object. Methods define the behavior or actions that an object can perform.

### Syntax

```js
const objectName = {
  methodName: function(params) {
    // function body
  },
  // ES6 shorthand
  methodName(params) {
    // function body
  }
};
```

### Example

```js
const calculator = {
  add: function(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log(calculator.add(5, 3));      // 8
console.log(calculator.subtract(5, 3)); // 2
console.log(calculator.multiply(5, 3)); // 15
```

### Explanation

In the example above, `add`, `subtract`, and `multiply` are methods of the `calculator` object. The `add` method uses the traditional function expression syntax while `subtract` and `multiply` use the ES6 shorthand method syntax. Both are functionally equivalent. The shorthand syntax is cleaner and is the recommended approach in modern JavaScript development.

### Edge Case

```js
const obj = {
  value: 10,
  getValue: function() {
    return this.value;
  }
};

const fn = obj.getValue;
console.log(fn()); // undefined — `this` is lost when method is detached from object
```

When a method is extracted from its object and called as a standalone function, it loses its `this` binding. This is a very common bug in JavaScript and a frequent interview question.

### Interview Point

The difference between a function and a method is context. A method is a function that belongs to an object and is called on that object. When we call `obj.getValue()`, the `this` inside the function refers to `obj`. But when the same function is assigned to a standalone variable and called without an object, `this` refers to the global object in non-strict mode or is `undefined` in strict mode. This behavior is called implicit binding of `this` and is a core concept in JavaScript interviews.

---

## A.6 The `this` Keyword in Objects

### Definition

`this` is a special keyword in JavaScript that refers to the execution context of a function — specifically, the object that is currently calling or owning the function. Inside an object method, `this` refers to the object on which the method was called. The value of `this` is determined at the time the function is called, not at the time it is defined.

### Syntax

```js
const objectName = {
  property: value,
  method: function() {
    console.log(this.property); // `this` refers to objectName
  }
};
```

### Example

```js
const person = {
  name: "Avinash",
  greet: function() {
    console.log("Hello, I am " + this.name);
  }
};

person.greet(); // "Hello, I am Avinash"
```

### Explanation

When `person.greet()` is called, JavaScript sets `this` to the object before the dot, which is `person`. So `this.name` resolves to `person.name` which is `"Avinash"`. This is called implicit binding — when a function is called as a method of an object, `this` is implicitly set to that object.

Arrow functions do not have their own `this` binding. They inherit `this` from the surrounding lexical scope at the time of definition.

```js
const person = {
  name: "Avinash",
  greet: () => {
    console.log(this.name); // undefined in strict mode or module
  }
};

person.greet(); // undefined
```

### Edge Case

```js
const person = {
  name: "Avinash",
  greet: function() {
    const inner = () => {
      console.log(this.name); // "Avinash" — arrow fn inherits `this` from greet
    };
    inner();
  }
};

person.greet(); // "Avinash"
```

This is an interesting case where an arrow function inside a regular method correctly inherits `this` from the enclosing regular function. This pattern is useful when we want to preserve `this` inside nested functions.

### Interview Point

There are four rules that determine the value of `this` in JavaScript — default binding, implicit binding, explicit binding (using `call`, `apply`, `bind`), and `new` binding. In the context of objects, implicit binding is the most relevant. The key rule is that `this` is determined by how the function is called, not where it is defined. This is why arrow functions should not be used as object methods when we need access to the object's properties through `this` — because arrow functions capture `this` from the outer scope, which may not be the object itself.

---

## A.7 Object Built-in Methods

### Definition

JavaScript provides several built-in static methods on the `Object` constructor that allow us to inspect, manipulate, and control objects. These methods are called on `Object` directly, not on individual object instances.

---

### Object.keys()

Returns an array containing all the enumerable property names (keys) of the given object. It only returns own properties, not inherited ones.

```js
const person = { name: "Avinash", age: 23, city: "Ramgarh" };
console.log(Object.keys(person)); // ["name", "age", "city"]
```

Commonly used for iterating over object properties and checking the number of properties using `.length`.

---

### Object.values()

Returns an array containing all the enumerable property values of the given object in the same order as `Object.keys()`.

```js
const person = { name: "Avinash", age: 23, city: "Ramgarh" };
console.log(Object.values(person)); // ["Avinash", 23, "Ramgarh"]
```

---

### Object.entries()

Returns an array of `[key, value]` pairs for all enumerable own properties. Very useful when we need both the key and value during iteration.

```js
const person = { name: "Avinash", age: 23 };
console.log(Object.entries(person));
// [["name", "Avinash"], ["age", 23]]

// Common use case — iterating with for...of
for (let [key, value] of Object.entries(person)) {
  console.log(key + ": " + value);
}
```

---

### Object.assign()

Copies all enumerable own properties from one or more source objects into a target object. It modifies and returns the target object. This performs a shallow copy.

```js
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);
console.log(target); // { a: 1, b: 2, c: 3 }

// To avoid mutating the original, use empty object as target
const merged = Object.assign({}, target, source);
```

If both target and source have the same key, the source value overwrites the target value.

---

### Object.freeze()

Makes an object completely immutable. After freezing, we cannot add new properties, delete existing properties, or modify existing property values. The freeze is shallow — nested objects are not frozen.

```js
const obj = { name: "Avinash" };
Object.freeze(obj);
obj.name = "Kumar"; // silently fails in non-strict, throws error in strict mode
obj.age = 23;       // silently fails
delete obj.name;    // silently fails
console.log(obj);   // { name: "Avinash" }
```

---

### Object.seal()

Prevents adding new properties and prevents deleting existing properties, but allows modification of existing property values. The difference between `freeze` and `seal` is that `seal` still allows value changes while `freeze` does not.

```js
const obj = { name: "Avinash" };
Object.seal(obj);
obj.name = "Avinash Kumar"; // works — modification allowed
obj.age = 23;               // fails — no new properties
delete obj.name;            // fails — no deletion
console.log(obj);           // { name: "Avinash Kumar" }
```

freeze vs seal summary — freeze means nothing changes at all. seal means the structure is locked but values can still be updated.

---

### Object.hasOwnProperty()

Checks whether the object has a specific property as its own property, not inherited through the prototype chain. Returns a boolean.

```js
const person = { name: "Avinash" };
console.log(person.hasOwnProperty("name"));     // true
console.log(person.hasOwnProperty("toString")); // false — inherited from prototype
```

---

### Object.getOwnPropertyNames()

Returns an array of all own property names of an object, including non-enumerable properties. This is different from `Object.keys()` which only returns enumerable properties.

```js
const obj = { a: 1, b: 2 };
Object.defineProperty(obj, "hidden", { value: 3, enumerable: false });
console.log(Object.keys(obj));                // ["a", "b"]
console.log(Object.getOwnPropertyNames(obj)); // ["a", "b", "hidden"]
```

### Edge Case

```js
const obj = { a: 1, b: { c: 2 } };
Object.freeze(obj);
obj.b.c = 99; // This works! freeze is shallow
console.log(obj.b.c); // 99
```

`Object.freeze()` only freezes the first level. Nested objects remain mutable. To achieve a deep freeze, we need to recursively freeze all nested objects.

### Interview Point

`Object.keys()` vs `for...in` — both iterate over object properties but there is an important difference. `Object.keys()` returns only own enumerable properties as an array. `for...in` iterates over all enumerable properties including those inherited from the prototype chain. In modern development, `Object.keys()` is preferred because it avoids unexpected behavior from inherited properties. This distinction is frequently tested in interviews with questions about what gets logged when a prototype property is added.

---

## A.8 Checking Property Existence

### Definition

In JavaScript, there are multiple ways to check whether a specific property exists in an object. Each method behaves differently depending on whether we want to check own properties only or also include inherited properties from the prototype chain.

### Syntax

```js
object.hasOwnProperty("key")  // own properties only
"key" in object               // own + prototype chain
object.key !== undefined      // risky approach
```

### Example

```js
const person = { name: "Avinash", age: 23 };

console.log(person.hasOwnProperty("name"));    // true
console.log(person.hasOwnProperty("toString")); // false

console.log("name" in person);     // true
console.log("toString" in person); // true — inherited from Object.prototype

console.log(person.name !== undefined);   // true
console.log(person.salary !== undefined); // false
```

### Explanation

`hasOwnProperty()` is the safest method when we strictly want to check if the object itself has a property, ignoring the prototype chain. The `in` operator is broader — it checks both own properties and anything available through the prototype chain, which is why `"toString"` returns `true` even though we never defined it. The `undefined` check is the least reliable because a property could exist with an intentionally assigned value of `undefined`, which would cause a false negative.

### Edge Case

```js
const obj = { score: undefined };
console.log(obj.score !== undefined);     // false — misleading, property exists!
console.log(obj.hasOwnProperty("score")); // true — correct
console.log("score" in obj);             // true — correct
```

This is why the `undefined` check should be avoided for property existence. A property can legitimately hold the value `undefined` and the check would incorrectly indicate the property does not exist.

### Interview Point

The most common interview question on this topic is the difference between `in` operator and `hasOwnProperty()`. The key point is that `in` traverses the entire prototype chain while `hasOwnProperty()` only checks the object's own properties. For most real-world use cases where we are working with plain data objects, either works fine. But when working with objects that have custom prototypes or when inheritance is involved, `hasOwnProperty()` is the more precise choice. In modern JavaScript, `Object.hasOwn(obj, key)` is now the recommended alternative to `obj.hasOwnProperty(key)` because it works correctly even when `hasOwnProperty` has been overridden.

---

## A.9 Object Destructuring

### Definition

Object destructuring is a JavaScript syntax that allows us to extract properties from an object and assign them to variables in a single, concise statement. Instead of accessing each property individually with dot notation, destructuring lets us unpack multiple properties at once. It was introduced in ES6 and is now one of the most used features in modern JavaScript development.

### Syntax

```js
const { key1, key2 } = objectName;
const { key1: newName } = objectName;          // renaming
const { key1 = defaultValue } = objectName;    // default value
const { key1, ...rest } = objectName;          // rest operator
```

### Example

```js
const person = { name: "Avinash", age: 23, city: "Ramgarh" };

// Basic destructuring
const { name, age } = person;
console.log(name); // "Avinash"
console.log(age);  // 23

// Renaming during destructuring
const { name: fullName, age: years } = person;
console.log(fullName); // "Avinash"
console.log(years);    // 23

// Default values — used when property does not exist in object
const { name: n, country = "India" } = person;
console.log(country); // "India" — person has no country property

// Rest operator — collects remaining properties into a new object
const { name: nm, ...rest } = person;
console.log(rest); // { age: 23, city: "Ramgarh" }
```

### Explanation

In basic destructuring, the variable names on the left side must match the property names in the object. When renaming, we specify `propertyName: newVariableName`. The default value syntax with `=` only activates when the property is either absent from the object or explicitly `undefined` — it does not activate for `null` or other falsy values. The rest operator collects all remaining properties that were not explicitly destructured into a new plain object.

### Edge Case

```js
const person = { name: "Avinash", age: null };

const { age = 25 } = person;
console.log(age); // null — default does NOT apply for null, only undefined
```

This is a common misconception. The default value in destructuring only applies when the value is `undefined`. If the value is `null`, `false`, `0`, or an empty string, the default is not used.

### Interview Point

Object destructuring is heavily used in React development — specifically in functional components where we destructure `props`, in custom hooks, and when working with API response data. A common interview question involves function parameter destructuring, where an object is directly destructured in the function signature itself.

```js
function greet({ name, age }) {
  console.log("Hello " + name + ", you are " + age + " years old.");
}

greet({ name: "Avinash", age: 23 });
// "Hello Avinash, you are 23 years old."
```

This is a cleaner alternative to accessing `props.name` and `props.age` and is standard practice in React component development.

---

## A.10 Nested Objects

### Definition

A nested object is an object that contains one or more other objects as property values. JavaScript allows objects to be nested to any depth, which makes them suitable for representing complex, hierarchical data structures such as user profiles, API responses, and configuration objects.

### Syntax

```js
const objectName = {
  key1: value1,
  key2: {
    nestedKey1: value,
    nestedKey2: value
  }
};
```

### Example

```js
const user = {
  name: "Avinash",
  address: {
    street: "Main Road",
    city: "Ramgarh",
    pincode: 829122
  },
  education: {
    degree: "BCA",
    university: "AISECT University"
  }
};

// Accessing nested properties
console.log(user.address.city);     // "Ramgarh"
console.log(user.education.degree); // "BCA"

// Nested destructuring
const { address: { city, pincode } } = user;
console.log(city);    // "Ramgarh"
console.log(pincode); // 829122
```

### Explanation

To access a nested property, we chain dot notation or bracket notation through each level. In the example above, `user.address.city` first accesses the `address` property which is itself an object, and then accesses the `city` property of that inner object. Nested destructuring allows us to go multiple levels deep in a single destructuring statement. When we write `const { address: { city, pincode } } = user`, we are saying — take the `address` property of `user`, and from that object destructure `city` and `pincode`.

### Edge Case

```js
const user = { name: "Avinash" };
// console.log(user.address.city); — TypeError: Cannot read properties of undefined

// Safe access using optional chaining
console.log(user?.address?.city); // undefined — no error
```

If an intermediate property does not exist, accessing a property on it throws a TypeError. To safely access deeply nested properties, we use optional chaining (`?.`) which short-circuits and returns `undefined` if any part of the chain is `null` or `undefined`.

### Interview Point

A very common real-world and interview scenario involves safely accessing deeply nested data from API responses. The optional chaining operator (`?.`) combined with the nullish coalescing operator (`??`) provides a clean and safe way to handle this.

```js
const apiResponse = {
  data: {
    user: null
  }
};

const city = apiResponse?.data?.user?.address?.city ?? "City not available";
console.log(city); // "City not available"
```

This pattern avoids a chain of `if` checks and is considered best practice in modern JavaScript and React development.

---

## A.11 Shallow Copy vs Deep Copy

### Definition

When we copy an object in JavaScript, the behavior depends on the method used. A shallow copy creates a new object but only copies the first level of properties. If any property value is itself an object or array, the copied object still holds a reference to the same nested object in memory. A deep copy creates a completely independent copy of the object at all levels, so changes to the copy do not affect the original in any way.

### Syntax

```js
// Shallow copy
const copy1 = Object.assign({}, original);
const copy2 = { ...original };

// Deep copy
const deepCopy = JSON.parse(JSON.stringify(original));
const deepCopy2 = structuredClone(original); // modern approach
```

### Example

```js
const original = { a: 1, b: { c: 2 } };

// Shallow copy
const shallow = { ...original };
shallow.a = 99;   // does not affect original
shallow.b.c = 99; // affects original because b is still a shared reference

console.log(original.a);   // 1  — not affected
console.log(original.b.c); // 99 — affected

// Deep copy using JSON
const deep = JSON.parse(JSON.stringify(original));
deep.b.c = 0;
console.log(original.b.c); // 99 — not affected
```

### Explanation

In a shallow copy, the top-level primitive properties are copied by value, so changing `shallow.a` does not affect `original.a`. However, the nested object `b` is not copied — both `original.b` and `shallow.b` point to the same object in memory. So modifying `shallow.b.c` also modifies `original.b.c`. In a deep copy, every level is independently duplicated in memory, so there is no shared reference between the original and the copy at any depth.

### Edge Case

```js
// JSON deep copy limitations
const obj = {
  name: "Avinash",
  fn: function() {},  // lost — functions are not JSON serializable
  date: new Date(),   // becomes a string, not a Date object
  undef: undefined,   // lost — undefined is not JSON serializable
  reg: /pattern/      // becomes an empty object {}
};

const copy = JSON.parse(JSON.stringify(obj));
console.log(copy);
// { name: "Avinash", date: "2024-...", reg: {} }
// fn and undef are completely missing
```

`JSON.parse(JSON.stringify())` is a quick solution but it has significant limitations. It does not handle functions, `undefined`, `Date` objects, `RegExp`, `Symbol`, circular references, or `Infinity`/`NaN` values correctly.

### Interview Point

In modern JavaScript, the recommended method for deep cloning is `structuredClone()` which was added natively to JavaScript and handles most data types including `Date`, `RegExp`, `Map`, `Set`, `ArrayBuffer`, and recursive structures. For environments where `structuredClone` is not available, lodash's `_.cloneDeep()` is the industry standard alternative. The custom recursive deepClone function is commonly asked in interviews to test understanding of recursion and how object references work.

```js
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  const clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
  return clone;
}
```

---

## A.12 Computed Property Names

### Definition

Computed property names allow us to dynamically set the key of a property inside an object literal using an expression wrapped in square brackets `[]`. Instead of using a fixed, hardcoded string as the property name, the key is evaluated at runtime from a variable or expression. This feature was introduced in ES6.

### Syntax

```js
const key = "propertyName";
const obj = {
  [key]: value,
  [expression]: value
};
```

### Example

```js
const propName = "age";
const prefix = "user";

const person = {
  name: "Avinash",
  [propName]: 23,
  [prefix + "City"]: "Ramgarh",
  ["full" + "Name"]: "Avinash Kumar"
};

console.log(person.age);      // 23
console.log(person.userCity); // "Ramgarh"
console.log(person.fullName); // "Avinash Kumar"
```

### Explanation

When JavaScript encounters `[propName]` inside an object literal, it evaluates the expression inside the brackets and uses the resulting value as the property key. In the example above, `[propName]` evaluates to `"age"`, so a property named `age` is created. The expression `[prefix + "City"]` evaluates to `"userCity"`. This is evaluated once at the time the object is created and results in a static property name.

### Edge Case

```js
const key = { toString() { return "dynamicKey"; } };

const obj = {
  [key]: "value"
};

console.log(obj.dynamicKey); // "value"
```

When an object is used as a computed property key, JavaScript calls `.toString()` on it to convert it to a string. This is an unusual edge case but demonstrates that any expression can be used inside the brackets.

### Interview Point

Computed property names are practically very useful in React and form handling scenarios. A very common pattern in React is handling multiple form inputs with a single `onChange` handler by dynamically setting the state key using the input's `name` attribute.

```js
const handleChange = (e) => {
  setFormData(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));
};
```

This is a real-world use case that demonstrates understanding of computed property names in a practical context and is frequently discussed in React interviews.

---

## A.13 Object.defineProperty()

### Definition

`Object.defineProperty()` is a method that allows us to define a new property or modify an existing property on an object with precise control over its behavior through property descriptors. Unlike regular property assignment, this method lets us control whether a property can be written to, enumerated, or reconfigured.

### Syntax

```js
Object.defineProperty(object, "propertyName", {
  value: value,
  writable: true | false,
  enumerable: true | false,
  configurable: true | false
});
```

### Example

```js
const obj = {};

Object.defineProperty(obj, "name", {
  value: "Avinash",
  writable: false,
  enumerable: true,
  configurable: false
});

obj.name = "Kumar"; // silently fails in non-strict mode
console.log(obj.name); // "Avinash"

delete obj.name; // silently fails — configurable is false
console.log(obj.name); // "Avinash"
```

### Explanation

The three descriptor flags control the following behavior:

- `writable: false` — the property value cannot be changed after it is defined
- `enumerable: false` — the property will not show up in `for...in` loops, `Object.keys()`, or `JSON.stringify()`
- `configurable: false` — the property cannot be deleted and its descriptor cannot be changed

When a property is created using regular assignment like `obj.name = "Avinash"`, all three flags default to `true`. When a property is created using `Object.defineProperty()`, all three flags default to `false` unless explicitly set.

### Edge Case

```js
const obj = {};
Object.defineProperty(obj, "id", {
  value: 101,
  enumerable: false
});

console.log(obj.id);              // 101 — accessible directly
console.log(Object.keys(obj));    // [] — not visible in keys
console.log(JSON.stringify(obj)); // {} — not included in JSON output
```

Non-enumerable properties are hidden from most iteration and serialization methods but are still accessible through direct property access. This is how many built-in JavaScript methods are defined on prototypes — they are non-enumerable so they do not appear when we iterate over arrays or objects.

### Interview Point

`Object.defineProperty()` is the mechanism behind many advanced JavaScript patterns. JavaScript libraries and frameworks use it to create read-only properties, computed getters and setters, and reactive data systems. Vue.js 2 used `Object.defineProperty()` internally to implement its reactivity system — by defining getter and setter for each data property so that Vue could track when data was accessed or changed and update the DOM accordingly. Understanding this method demonstrates a deeper knowledge of JavaScript internals.

---

## A.14 Iterating Over Objects

### Definition

JavaScript provides several ways to loop through or iterate over the properties of an object. Each approach has different behavior in terms of which properties it includes — own vs inherited, enumerable vs non-enumerable. Choosing the right iteration method is important for predictable behavior.

### Syntax

```js
// for...in loop
for (let key in object) { }

// Object.keys() with forEach
Object.keys(object).forEach(key => { });

// Object.entries() with for...of
for (let [key, value] of Object.entries(object)) { }
```

### Example

```js
const person = { name: "Avinash", age: 23, city: "Ramgarh" };

// Method 1: for...in
for (let key in person) {
  console.log(key + ": " + person[key]);
}
// name: Avinash
// age: 23
// city: Ramgarh

// Method 2: Object.keys() with forEach
Object.keys(person).forEach(key => {
  console.log(key + ": " + person[key]);
});

// Method 3: Object.entries() with for...of — cleanest approach
for (let [key, value] of Object.entries(person)) {
  console.log(key + ": " + value);
}
```

### Explanation

All three methods produce the same output for a plain object but there is a meaningful difference in what they iterate over. `for...in` iterates over all enumerable properties including those inherited from the prototype chain. `Object.keys()` returns only the object's own enumerable property names as an array, so the prototype chain is not traversed. `Object.entries()` similarly returns only own enumerable properties but as `[key, value]` pairs, making it the most convenient when both the key and value are needed simultaneously.

### Edge Case

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.type = "mammal";

const dog = new Animal("Bruno");

// for...in includes prototype properties
for (let key in dog) {
  console.log(key); // name, type
}

// Object.keys() only own properties
console.log(Object.keys(dog)); // ["name"]
```

When using `for...in` on objects created from constructor functions or classes, prototype properties also get iterated. To avoid this, we should either use `Object.keys()` instead or add a `hasOwnProperty` check inside the `for...in` loop.

### Interview Point

A common interview question is — "when should we use `for...in` vs `Object.keys()`?" The recommended answer for modern JavaScript development is to prefer `Object.keys()`, `Object.values()`, or `Object.entries()` because they always return only own properties and return arrays, which means all array methods like `map`, `filter`, and `reduce` can be chained on the result. `for...in` is generally avoided in production code on objects unless a `hasOwnProperty` guard is used, because iterating over inherited properties unintentionally is a common source of bugs. `for...in` is primarily useful today for iterating over plain data objects in older codebases.
