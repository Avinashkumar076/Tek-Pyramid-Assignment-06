// Challenge 5: Advanced Object Patterns
/*
  Task 5.1: Private Variable Pattern Using Closures

  In JavaScript, there is no native private keyword for object properties
  outside of ES2022 class fields. Closures allow us to simulate private
  variables by keeping them inside a function scope where they are not
  accessible from outside, but the returned object's methods can access
  them through the closure.
*/

function createBankAccount(ownerName, initialBalance) {
  // These variables are private — not accessible from outside
  let owner   = ownerName;
  let balance = initialBalance;

  // Only the returned object's methods can access balance and owner
  return {
    deposit(amount) {
      if (amount <= 0) {
        console.log("Deposit amount must be greater than zero");
        return;
      }
      balance += amount;
      console.log(`Rs.${amount} deposited. New balance: Rs.${balance}`);
    },

    withdraw(amount) {
      if (amount <= 0) {
        console.log("Withdrawal amount must be greater than zero");
        return;
      }
      if (amount > balance) {
        console.log("Insufficient balance");
        return;
      }
      balance -= amount;
      console.log(`Rs.${amount} withdrawn. New balance: Rs.${balance}`);
    },

    getBalance() {
      return balance;
    },

    getOwner() {
      return owner;
    }
  };
}

// Example Usage
const account = createBankAccount("Avinash", 10000);

account.deposit(5000);
// Rs.5000 deposited. New balance: Rs.15000

account.withdraw(3000);
// Rs.3000 withdrawn. New balance: Rs.12000

console.log(account.getBalance()); // 12000
console.log(account.getOwner());   // "Avinash"

// Private variables are NOT accessible from outside
console.log(account.balance); // undefined — balance is private
console.log(account.owner);   // undefined — owner is private

/*
  Task 5.2: Singleton Object Pattern

  The Singleton pattern ensures that only one instance of an object
  can ever be created. If an instance already exists, the same instance
  is returned instead of creating a new one.

  This is useful for things like a global configuration object,
  a database connection, or a logger — where having multiple instances
  would cause inconsistency or waste of resources.
*/

const DatabaseConnection = (function() {
  // Private variable to hold the single instance
  let instance = null;

  // Private function to create the actual connection object
  function createInstance(dbName) {
    return {
      dbName,
      isConnected: true,
      query(sql) {
        console.log(`Running query on "${this.dbName}": ${sql}`);
      },
      disconnect() {
        this.isConnected = false;
        console.log(`Disconnected from "${this.dbName}"`);
      }
    };
  }

  // Public interface — only getInstance is exposed
  return {
    getInstance(dbName) {
      if (!instance) {
        instance = createInstance(dbName);
        console.log(`New connection created for "${dbName}"`);
      } else {
        console.log(`Returning existing connection for "${instance.dbName}"`);
      }
      return instance;
    }
  };
})();

// Example Usage
const db1 = DatabaseConnection.getInstance("ProductionDB");
// New connection created for "ProductionDB"

const db2 = DatabaseConnection.getInstance("TestDB");
// Returning existing connection for "ProductionDB"

console.log(db1 === db2); // true — both are the same instance

db1.query("SELECT * FROM users");
// Running query on "ProductionDB": SELECT * FROM users

db2.query("SELECT * FROM products");
// Running query on "ProductionDB": SELECT * FROM products
// db2 is the same instance as db1

/*
  Task 5.3: Object Inheritance Using Object.create()

  Object.create() allows us to set up prototype-based inheritance
  without using ES6 classes or constructor functions.

  We create a base object (prototype) with shared properties and methods,
  then create child objects that inherit from it while adding their
  own specific properties on top.
*/

// Base prototype — shared by all vehicles
const Vehicle = {
  type: "Vehicle",

  start() {
    console.log(`${this.name} engine started`);
  },

  stop() {
    console.log(`${this.name} engine stopped`);
  },

  getInfo() {
    console.log(`${this.type} — Name: ${this.name}, Speed: ${this.speed} km/h`);
  }
};

// Car inherits from Vehicle
const Car = Object.create(Vehicle);
Car.type = "Car";
Car.drive = function() {
  console.log(`${this.name} is driving at ${this.speed} km/h`);
};

// Bike inherits from Vehicle
const Bike = Object.create(Vehicle);
Bike.type = "Bike";
Bike.wheelie = function() {
  console.log(`${this.name} is doing a wheelie`);
};

// Create specific car instance inheriting from Car
const myCar = Object.create(Car);
myCar.name  = "Honda City";
myCar.speed = 120;

// Create specific bike instance inheriting from Bike
const myBike = Object.create(Bike);
myBike.name  = "Royal Enfield";
myBike.speed = 100;

// Example Usage
myCar.start();    // Honda City engine started   — inherited from Vehicle
myCar.drive();    // Honda City is driving at 120 km/h — own Car method
myCar.getInfo();  // Car — Name: Honda City, Speed: 120 km/h

myBike.start();   // Royal Enfield engine started — inherited from Vehicle
myBike.wheelie(); // Royal Enfield is doing a wheelie — own Bike method
myBike.getInfo(); // Bike — Name: Royal Enfield, Speed: 100 km/h

// Checking prototype chain
console.log(Object.getPrototypeOf(myCar)  === Car);     // true
console.log(Object.getPrototypeOf(Car)    === Vehicle);  // true
console.log(Object.getPrototypeOf(myBike) === Bike);     // true

/*
  Task 5.4: Factory Function With Private and Public Methods

  A factory function is a regular function that returns a new object
  every time it is called, without using the new keyword.

  Private methods are defined inside the factory function scope and
  are not included in the returned object — they are only accessible
  internally by the public methods through closure.

  Public methods are included in the returned object and can be called
  from outside.
*/

function createUserProfile(name, email, role) {
  // Private variables
  let loginCount  = 0;
  let lastLoginAt = null;

  // Private method — not exposed outside
  function validateEmail(email) {
    return email.includes("@") && email.includes(".");
  }

  // Private method — not exposed outside
  function formatDate(date) {
    return date.toLocaleDateString("en-IN", {
      day:   "2-digit",
      month: "short",
      year:  "numeric"
    });
  }

  // Return only public interface
  return {
    getName()  { return name;  },
    getEmail() { return email; },
    getRole()  { return role;  },

    login() {
      if (!validateEmail(email)) {
        console.log("Invalid email — login failed");
        return;
      }
      loginCount++;
      lastLoginAt = new Date();
      console.log(`${name} logged in successfully`);
    },

    getLoginStats() {
      console.log(`Total Logins  : ${loginCount}`);
      console.log(`Last Login    : ${lastLoginAt ? formatDate(lastLoginAt) : "Never"}`);
    },

    updateRole(newRole) {
      role = newRole;
      console.log(`${name}'s role updated to "${newRole}"`);
    },

    getProfile() {
      console.log("===== User Profile =====");
      console.log(`Name  : ${name}`);
      console.log(`Email : ${email}`);
      console.log(`Role  : ${role}`);
      console.log("========================");
    }
  };
}

// Example Usage
const user = createUserProfile("Avinash", "avinash@example.com", "Developer");

user.getProfile();
// ===== User Profile =====
// Name  : Avinash
// Email : avinash@example.com
// Role  : Developer
// ========================

user.login();
// Avinash logged in successfully

user.login();
// Avinash logged in successfully

user.getLoginStats();
// Total Logins  : 2
// Last Login    : 20 Feb 2026

user.updateRole("Senior Developer");
// Avinash's role updated to "Senior Developer"

// Private methods and variables are not accessible from outside
console.log(user.loginCount);     // undefined — private
console.log(user.validateEmail);  // undefined — private method
console.log(user.formatDate);     // undefined — private method

/*
  Task 5.5: Module Pattern With Private and Public Methods

  The Module pattern uses an Immediately Invoked Function Expression (IIFE)
  to create a self-contained module with private state and a public API.

  Unlike the factory function which creates a new object on every call,
  the module pattern creates a single object once — making it suitable
  for utility modules, service layers, and application-wide state.

  Private variables and methods live inside the IIFE scope and are never
  exposed. Only what is returned from the IIFE becomes the public API.
*/

const ShoppingCartModule = (function() {
  // Private state
  let items          = [];
  let totalItemCount = 0;

  // Private method — internal calculation only
  function calculateTotal() {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  // Private method — internal validation only
  function isValidItem(item) {
    return (
      item.name   && typeof item.name   === "string"  &&
      item.price  && typeof item.price  === "number"  &&
      item.price  > 0                                  &&
      item.quantity && typeof item.quantity === "number" &&
      item.quantity > 0
    );
  }

  // Public API — only these are accessible from outside
  return {
    addItem(item) {
      if (!isValidItem(item)) {
        console.log("Invalid item — name, price and quantity are required");
        return;
      }

      const existing = items.find(i => i.name === item.name);
      if (existing) {
        existing.quantity += item.quantity;
        console.log(`Updated quantity of "${item.name}"`);
      } else {
        items.push({ ...item });
        console.log(`"${item.name}" added to cart`);
      }

      totalItemCount++;
    },

    removeItem(name) {
      const index = items.findIndex(i => i.name === name);
      if (index !== -1) {
        console.log(`"${items[index].name}" removed from cart`);
        items.splice(index, 1);
        totalItemCount--;
      } else {
        console.log(`Item "${name}" not found in cart`);
      }
    },

    getTotal() {
      const total = calculateTotal();
      console.log(`Cart Total: Rs.${total}`);
      return total;
    },

    getItemCount() {
      return items.length;
    },

    clearCart() {
      items          = [];
      totalItemCount = 0;
      console.log("Cart cleared");
    },

    getSummary() {
      if (items.length === 0) {
        console.log("Cart is empty");
        return;
      }
      console.log("===== Cart Summary =====");
      items.forEach(item => {
        console.log(`${item.name} x${item.quantity} — Rs.${item.price * item.quantity}`);
      });
      console.log(`Total : Rs.${calculateTotal()}`);
      console.log("========================");
    }
  };
})();

// Example Usage
ShoppingCartModule.addItem({ name: "Laptop",   price: 75000, quantity: 1 });
// "Laptop" added to cart

ShoppingCartModule.addItem({ name: "Mouse",    price: 1500,  quantity: 2 });
// "Mouse" added to cart

ShoppingCartModule.addItem({ name: "Keyboard", price: 2000,  quantity: 1 });
// "Keyboard" added to cart

ShoppingCartModule.addItem({ name: "Laptop",   price: 75000, quantity: 1 });
// Updated quantity of "Laptop"

ShoppingCartModule.getSummary();
// ===== Cart Summary =====
// Laptop   x2 — Rs.150000
// Mouse    x2 — Rs.3000
// Keyboard x1 — Rs.2000
// Total : Rs.155000
// ========================

ShoppingCartModule.removeItem("Mouse");
// "Mouse" removed from cart

ShoppingCartModule.getTotal();
// Cart Total: Rs.152000

console.log(ShoppingCartModule.getItemCount()); // 2

ShoppingCartModule.clearCart();
// Cart cleared

// Private state is not accessible from outside
console.log(ShoppingCartModule.items);          // undefined — private
console.log(ShoppingCartModule.calculateTotal); // undefined — private method
console.log(ShoppingCartModule.isValidItem);    // undefined — private method