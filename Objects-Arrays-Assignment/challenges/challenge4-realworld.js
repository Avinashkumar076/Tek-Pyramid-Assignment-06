// Challenge 4: Real-world Scenarios
/*
  Task 4.1: Shopping Cart System

  A complete shopping cart with the following functionality:
  - Add items with name, price, quantity
  - Remove items
  - Update quantity
  - Calculate total price
  - Apply discount code
  - Get cart summary
*/

const cart = {
  items: [],

  discountCodes: {
    SAVE10: 10,
    SAVE20: 20,
    FLAT50: 50
  },

  appliedDiscount: 0,

  // Add item to cart
  // If item already exists, increase the quantity
  addItem(name, price, quantity) {
    const existingItem = this.items.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity += quantity;
      console.log(`Updated quantity of "${name}" to ${existingItem.quantity}`);
    } else {
      this.items.push({ name, price, quantity });
      console.log(`Added "${name}" to cart`);
    }
  },

  // Remove item from cart by name
  removeItem(name) {
    const index = this.items.findIndex(item => item.name === name);

    if (index !== -1) {
      this.items.splice(index, 1);
      console.log(`Removed "${name}" from cart`);
    } else {
      console.log(`Item "${name}" not found in cart`);
    }
  },

  // Update quantity of an existing item
  updateQuantity(name, quantity) {
    const item = this.items.find(item => item.name === name);

    if (item) {
      if (quantity <= 0) {
        // If quantity is 0 or less, remove the item
        this.removeItem(name);
      } else {
        item.quantity = quantity;
        console.log(`Updated "${name}" quantity to ${quantity}`);
      }
    } else {
      console.log(`Item "${name}" not found in cart`);
    }
  },

  // Calculate total price before discount
  calculateTotal() {
    return this.items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  },

  // Apply a discount code
  applyDiscount(code) {
    if (this.discountCodes[code]) {
      this.appliedDiscount = this.discountCodes[code];
      console.log(`Discount code "${code}" applied — ${this.appliedDiscount}% off`);
    } else {
      console.log(`Invalid discount code "${code}"`);
    }
  },

  // Get full cart summary
  getSummary() {
    const total          = this.calculateTotal();
    const discountAmount = (total * this.appliedDiscount) / 100;
    const finalTotal     = total - discountAmount;

    console.log("===== Cart Summary =====");
    this.items.forEach(item => {
      console.log(`${item.name} x${item.quantity} — Rs.${item.price * item.quantity}`);
    });
    console.log("------------------------");
    console.log(`Subtotal         : Rs.${total}`);
    console.log(`Discount (${this.appliedDiscount}%)   : Rs.${discountAmount}`);
    console.log(`Final Total      : Rs.${finalTotal}`);
    console.log("========================");
  }
};

// Example Usage
cart.addItem("Laptop",   75000, 1);
cart.addItem("Mouse",    1500,  2);
cart.addItem("Keyboard", 2000,  1);
cart.addItem("Mouse",    1500,  1); // increases quantity to 3

cart.updateQuantity("Keyboard", 2);
cart.removeItem("Mouse");

cart.applyDiscount("SAVE10");
cart.getSummary();

// ===== Cart Summary =====
// Laptop x1   — Rs.75000
// Keyboard x2 — Rs.4000
// ------------------------
// Subtotal         : Rs.79000
// Discount (10%)   : Rs.7900
// Final Total      : Rs.71100
// ========================

/*
  Task 4.2: Student Grade Management System

  A system that:
  - Stores students with their subject marks
  - Calculates average marks for each student
  - Finds topper in each subject
  - Generates report cards
  - Filters students based on pass/fail (passing marks: 40)
*/

const gradeSystem = {
  students: [
    { name: "Avinash", marks: { Math: 85, Science: 78, English: 90, Hindi: 72, Computer: 95 } },
    { name: "Rahul",   marks: { Math: 35, Science: 42, English: 55, Hindi: 38, Computer: 60 } },
    { name: "Priya",   marks: { Math: 92, Science: 88, English: 76, Hindi: 85, Computer: 98 } },
    { name: "Amit",    marks: { Math: 45, Science: 38, English: 50, Hindi: 42, Computer: 55 } },
    { name: "Sneha",   marks: { Math: 70, Science: 65, English: 80, Hindi: 75, Computer: 88 } }
  ],

  passingMarks: 40,

  // Calculate average marks for a single student
  getAverage(student) {
    const subjects = Object.values(student.marks);
    const total    = subjects.reduce((sum, mark) => sum + mark, 0);
    return (total / subjects.length).toFixed(2);
  },

  // Find topper in each subject
  getSubjectToppers() {
    const subjects = Object.keys(this.students[0].marks);

    subjects.forEach(subject => {
      const topper = this.students.reduce((best, student) => {
        return student.marks[subject] > best.marks[subject] ? student : best;
      });
      console.log(`${subject} Topper: ${topper.name} (${topper.marks[subject]})`);
    });
  },

  // Generate report card for a single student
  generateReportCard(studentName) {
    const student = this.students.find(s => s.name === studentName);

    if (!student) {
      console.log(`Student "${studentName}" not found`);
      return;
    }

    const average   = this.getAverage(student);
    const isPassing = Object.values(student.marks).every(mark => mark >= this.passingMarks);

    console.log(`\n===== Report Card: ${student.name} =====`);
    Object.entries(student.marks).forEach(([subject, mark]) => {
      const status = mark >= this.passingMarks ? "Pass" : "Fail";
      console.log(`${subject.padEnd(10)}: ${mark}  [${status}]`);
    });
    console.log("-------------------------------");
    console.log(`Average  : ${average}`);
    console.log(`Result   : ${isPassing ? "PASS" : "FAIL"}`);
    console.log("================================");
  },

  // Filter and show all passed and failed students
  filterPassFail() {
    const passed = this.students.filter(student =>
      Object.values(student.marks).every(mark => mark >= this.passingMarks)
    );

    const failed = this.students.filter(student =>
      Object.values(student.marks).some(mark => mark < this.passingMarks)
    );

    console.log("\n--- Passed Students ---");
    passed.forEach(s => console.log(`${s.name} (Avg: ${this.getAverage(s)})`));

    console.log("\n--- Failed Students ---");
    failed.forEach(s => console.log(`${s.name} (Avg: ${this.getAverage(s)})`));
  }
};

// Example Usage
console.log("===== Subject Toppers =====");
gradeSystem.getSubjectToppers();
// Math Topper    : Priya (92)
// Science Topper : Priya (88)
// English Topper : Avinash (90)
// Hindi Topper   : Priya (85)
// Computer Topper: Priya (98)

gradeSystem.generateReportCard("Avinash");
// ===== Report Card: Avinash =====
// Math      : 85  [Pass]
// Science   : 78  [Pass]
// English   : 90  [Pass]
// Hindi     : 72  [Pass]
// Computer  : 95  [Pass]
// -------------------------------
// Average  : 84.00
// Result   : PASS
// ================================

gradeSystem.filterPassFail();
// --- Passed Students ---
// Avinash (Avg: 84.00)
// Priya   (Avg: 87.80)
// Sneha   (Avg: 75.60)
//
// --- Failed Students ---
// Rahul (Avg: 46.00)
// Amit  (Avg: 46.00)

/*
  Task 4.3: Product Inventory System

  A product inventory with:
  - Add / remove / update products
  - Filter products by category and price range
  - Sort products by price, name, stock
  - Low stock alert (stock < 10)
  - Calculate total inventory value
*/

const inventory = {
  products: [
    { id: 1, name: "Laptop",   category: "Electronics", price: 75000, stock: 15 },
    { id: 2, name: "Mouse",    category: "Electronics", price: 1500,  stock: 8  },
    { id: 3, name: "Desk",     category: "Furniture",   price: 12000, stock: 5  },
    { id: 4, name: "Chair",    category: "Furniture",   price: 8000,  stock: 12 },
    { id: 5, name: "Notebook", category: "Stationery",  price: 100,   stock: 3  },
    { id: 6, name: "Monitor",  category: "Electronics", price: 25000, stock: 20 }
  ],

  // Add a new product
  addProduct(id, name, category, price, stock) {
    const exists = this.products.find(p => p.id === id);
    if (exists) {
      console.log(`Product with ID ${id} already exists`);
      return;
    }
    this.products.push({ id, name, category, price, stock });
    console.log(`Product "${name}" added to inventory`);
  },

  // Remove a product by id
  removeProduct(id) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      console.log(`Product "${this.products[index].name}" removed from inventory`);
      this.products.splice(index, 1);
    } else {
      console.log(`Product with ID ${id} not found`);
    }
  },

  // Update an existing product's details
  updateProduct(id, updatedFields) {
    const product = this.products.find(p => p.id === id);
    if (product) {
      Object.assign(product, updatedFields);
      console.log(`Product ID ${id} updated`);
    } else {
      console.log(`Product with ID ${id} not found`);
    }
  },

  // Filter products by category
  filterByCategory(category) {
    return this.products.filter(p =>
      p.category.toLowerCase() === category.toLowerCase()
    );
  },

  // Filter products by price range
  filterByPriceRange(min, max) {
    return this.products.filter(p => p.price >= min && p.price <= max);
  },

  // Sort products by a given field and order
  sortBy(field, order = "asc") {
    return [...this.products].sort((a, b) => {
      if (typeof a[field] === "string") {
        return order === "asc"
          ? a[field].localeCompare(b[field])
          : b[field].localeCompare(a[field]);
      }
      return order === "asc" ? a[field] - b[field] : b[field] - a[field];
    });
  },

  // Show low stock alert for products with stock below 10
  lowStockAlert() {
    const lowStock = this.products.filter(p => p.stock < 10);
    if (lowStock.length === 0) {
      console.log("All products are sufficiently stocked");
      return;
    }
    console.log("\n===== Low Stock Alert =====");
    lowStock.forEach(p => {
      console.log(`${p.name} — Only ${p.stock} units left`);
    });
  },

  // Calculate total value of inventory
  getTotalInventoryValue() {
    const total = this.products.reduce((sum, p) => sum + p.price * p.stock, 0);
    console.log(`Total Inventory Value: Rs.${total}`);
    return total;
  }
};

// Example Usage
inventory.addProduct(7, "Keyboard", "Electronics", 2000, 6);
// Product "Keyboard" added to inventory

inventory.updateProduct(1, { price: 72000, stock: 18 });
// Product ID 1 updated

inventory.removeProduct(5);
// Product "Notebook" removed from inventory

console.log(inventory.filterByCategory("Electronics"));
// [Laptop, Mouse, Monitor, Keyboard]

console.log(inventory.filterByPriceRange(1000, 15000));
// [Mouse, Desk, Chair, Keyboard]

console.log(inventory.sortBy("price", "asc"));
// sorted from lowest to highest price

inventory.lowStockAlert();
// ===== Low Stock Alert =====
// Mouse    — Only 8 units left
// Desk     — Only 5 units left
// Keyboard — Only 6 units left

inventory.getTotalInventoryValue();
// Total Inventory Value: Rs.XXXXXX

/*
  Task 4.4: Data Transformation Pipeline

  Given an array of user objects with nested address and orders:
  - Extract all unique cities
  - Calculate total order value per user
  - Find users with orders above a specified amount
  - Group users by city
  - Generate a summary report
*/

const usersData = [
  {
    name: "Avinash",
    address: { city: "Ramgarh" },
    orders: [
      { product: "Laptop",   amount: 75000 },
      { product: "Mouse",    amount: 1500  }
    ]
  },
  {
    name: "Rahul",
    address: { city: "Hyderabad" },
    orders: [
      { product: "Monitor",  amount: 25000 },
      { product: "Keyboard", amount: 2000  }
    ]
  },
  {
    name: "Priya",
    address: { city: "Ramgarh" },
    orders: [
      { product: "Chair",    amount: 8000  },
      { product: "Desk",     amount: 12000 }
    ]
  },
  {
    name: "Sneha",
    address: { city: "Hyderabad" },
    orders: [
      { product: "Laptop",   amount: 75000 },
      { product: "Monitor",  amount: 25000 }
    ]
  },
  {
    name: "Amit",
    address: { city: "Ranchi" },
    orders: [
      { product: "Notebook", amount: 100   },
      { product: "Pen",      amount: 50    }
    ]
  }
];

// Extract all unique cities
function getUniqueCities(users) {
  const cities = users.map(user => user.address.city);
  return [...new Set(cities)];
}

// Calculate total order value per user
function getTotalOrderValuePerUser(users) {
  return users.map(user => {
    const total = user.orders.reduce((sum, order) => sum + order.amount, 0);
    return { name: user.name, totalOrderValue: total };
  });
}

// Find users whose total order value exceeds a given amount
function getUsersAboveOrderValue(users, amount) {
  return getTotalOrderValuePerUser(users).filter(user => user.totalOrderValue > amount);
}

// Group users by city
function groupUsersByCity(users) {
  return users.reduce((result, user) => {
    const city = user.address.city;
    if (!result[city]) result[city] = [];
    result[city].push(user.name);
    return result;
  }, {});
}

// Generate a complete summary report
function generateSummaryReport(users) {
  console.log("===== Data Transformation Summary =====");

  console.log("\n1. Unique Cities:");
  console.log(getUniqueCities(users).join(", "));

  console.log("\n2. Total Order Value Per User:");
  getTotalOrderValuePerUser(users).forEach(u => {
    console.log(`   ${u.name.padEnd(10)}: Rs.${u.totalOrderValue}`);
  });

  console.log("\n3. Users with Orders above Rs.20000:");
  getUsersAboveOrderValue(users, 20000).forEach(u => {
    console.log(`   ${u.name} — Rs.${u.totalOrderValue}`);
  });

  console.log("\n4. Users Grouped by City:");
  const grouped = groupUsersByCity(users);
  Object.entries(grouped).forEach(([city, names]) => {
    console.log(`   ${city}: ${names.join(", ")}`);
  });

  console.log("\n=======================================");
}

// Example Usage
generateSummaryReport(usersData);

// ===== Data Transformation Summary =====
//
// 1. Unique Cities:
//    Ramgarh, Hyderabad, Ranchi
//
// 2. Total Order Value Per User:
//    Avinash   : Rs.76500
//    Rahul     : Rs.27000
//    Priya     : Rs.20000
//    Sneha     : Rs.100000
//    Amit      : Rs.150
//
// 3. Users with Orders above Rs.20000:
//    Avinash — Rs.76500
//    Rahul   — Rs.27000
//    Sneha   — Rs.100000
//
// 4. Users Grouped by City:
//    Ramgarh   : Avinash, Priya
//    Hyderabad : Rahul, Sneha
//    Ranchi    : Amit
//
// =======================================

/*
  Task 4.5: Array of Objects - Complex Operations

  Given array of employees, implement:
  - Calculate average salary by department
  - Find highest paid employee in each department
  - Get department-wise employee count
  - Calculate total salary expense
  - Find employees earning above average
*/

const employees = [
  { id: 1, name: "Avinash", dept: "IT",      salary: 50000 },
  { id: 2, name: "Rahul",   dept: "HR",      salary: 45000 },
  { id: 3, name: "Priya",   dept: "IT",      salary: 60000 },
  { id: 4, name: "Amit",    dept: "Finance", salary: 55000 },
  { id: 5, name: "Sneha",   dept: "HR",      salary: 48000 },
  { id: 6, name: "Vikram",  dept: "IT",      salary: 70000 },
  { id: 7, name: "Neha",    dept: "Finance", salary: 52000 },
  { id: 8, name: "Rohan",   dept: "HR",      salary: 40000 }
];

// Calculate average salary by department
function getAverageSalaryByDept(employees) {
  const grouped = employees.reduce((result, emp) => {
    if (!result[emp.dept]) result[emp.dept] = [];
    result[emp.dept].push(emp.salary);
    return result;
  }, {});

  const averages = {};
  for (let dept in grouped) {
    const total      = grouped[dept].reduce((sum, sal) => sum + sal, 0);
    averages[dept]   = (total / grouped[dept].length).toFixed(2);
  }

  return averages;
}

// Find highest paid employee in each department
function getHighestPaidByDept(employees) {
  return employees.reduce((result, emp) => {
    if (!result[emp.dept] || emp.salary > result[emp.dept].salary) {
      result[emp.dept] = emp;
    }
    return result;
  }, {});
}

// Get department-wise employee count
function getDeptWiseCount(employees) {
  return employees.reduce((result, emp) => {
    result[emp.dept] = (result[emp.dept] || 0) + 1;
    return result;
  }, {});
}

// Calculate total salary expense
function getTotalSalaryExpense(employees) {
  return employees.reduce((total, emp) => total + emp.salary, 0);
}

// Find employees earning above company average
function getAboveAverageEmployees(employees) {
  const total   = getTotalSalaryExpense(employees);
  const average = total / employees.length;

  return employees.filter(emp => emp.salary > average);
}

// Complete Report
function generateEmployeeReport(employees) {
  console.log("===== Employee Report =====");

  console.log("\n1. Average Salary by Department:");
  const avgByDept = getAverageSalaryByDept(employees);
  Object.entries(avgByDept).forEach(([dept, avg]) => {
    console.log(`   ${dept.padEnd(10)}: Rs.${avg}`);
  });

  console.log("\n2. Highest Paid Employee by Department:");
  const highestPaid = getHighestPaidByDept(employees);
  Object.entries(highestPaid).forEach(([dept, emp]) => {
    console.log(`   ${dept.padEnd(10)}: ${emp.name} (Rs.${emp.salary})`);
  });

  console.log("\n3. Department-wise Employee Count:");
  const deptCount = getDeptWiseCount(employees);
  Object.entries(deptCount).forEach(([dept, count]) => {
    console.log(`   ${dept.padEnd(10)}: ${count} employees`);
  });

  const totalExpense = getTotalSalaryExpense(employees);
  const avgSalary    = (totalExpense / employees.length).toFixed(2);
  console.log(`\n4. Total Salary Expense : Rs.${totalExpense}`);
  console.log(`   Company Average       : Rs.${avgSalary}`);

  console.log("\n5. Employees Earning Above Average:");
  getAboveAverageEmployees(employees).forEach(emp => {
    console.log(`   ${emp.name.padEnd(10)} — Rs.${emp.salary} (${emp.dept})`);
  });

  console.log("\n===========================");
}

// Example Usage
generateEmployeeReport(employees);

// ===== Employee Report =====
//
// 1. Average Salary by Department:
//    IT        : Rs.60000.00
//    HR        : Rs.44333.33
//    Finance   : Rs.53500.00
//
// 2. Highest Paid Employee by Department:
//    IT        : Vikram (Rs.70000)
//    HR        : Sneha  (Rs.48000)
//    Finance   : Amit   (Rs.55000)
//
// 3. Department-wise Employee Count:
//    IT        : 3 employees
//    HR        : 3 employees
//    Finance   : 2 employees
//
// 4. Total Salary Expense : Rs.420000
//    Company Average      : Rs.52500.00
//
// 5. Employees Earning Above Average:
//    Priya      — Rs.60000 (IT)
//    Amit       — Rs.55000 (Finance)
//    Vikram     — Rs.70000 (IT)
//
// ===========================