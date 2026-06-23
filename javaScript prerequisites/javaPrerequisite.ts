// ========= Arrow functions in TypeScript =========
// Convert to arrow functions
const square = (n: number): number => n * n;

const greet = (name: string): string => `Hello, ${name}!`;

const multiply = (a: number, b: number): number => a * b;

// New arrow function
const getFullName = (firstName: string, lastName: string): string =>
  `${firstName} ${lastName}`;

// Arrow function example for getFullName(firstName, lastName) that returns the full name as one string.
console.log(getFullName("Osazuwa", "Kelvin"));

// ========== Deconstructuring =========
const student = {
    studentName: "Amaka", // changed to studentName because name already exists
    age: 22,
    course: "Frontend Development",
    city: "Abuja"
  };
  
  const scores = [88, 72, 95, 60, 45];
  
  // Destructing name and course
  const { studentName, course } = student;
  
  // Destructing age and rename it to studentAge
  const { age: studentAge } = student;
  
  // Destructing first and second scores
  const [firstScore, secondScore] = scores;

//========== Spread operator =========
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];
const userProfile = { username: "coder_ade", email: "ade@example.com" };

//Combine frontend and backend into fullStack
const fullStack = [...frontend, ...backend];

//Create updated object from userProfile with a changed email
const updatedProfile = { ...userProfile, email: "newemail@example.com" };


//Verification Logs
console.log("Array Verification");
console.log("Original Frontend Array:", frontend);
console.log("Original Backend Array:", backend);
console.log("Combined Full Stack Array:", fullStack); 

console.log(" Object Verification");
console.log("Original User Profile:", userProfile);
console.log("Updated User Profile:", updatedProfile);

//=========== Template Literals ==========
const personName = "Fatima"; // changed to personName because name already exists
const age = 24;

// Rewrite using template literals
const intro = `My name is ${personName} and I am ${age} years old.`;

// Calculate and display the area of a rectangle
const width = 8;
const height = 5;
const rectangleMessage = `The area of the rectangle is ${width * height}`;

// Verification Logs
console.log(intro);
console.log(rectangleMessage);

//======== Array methods =========
const products = [
    { name: "Laptop",  price: 450000, inStock: true  },
    { name: "Mouse",   price: 8000,   inStock: true  },
    { name: "Monitor", price: 120000, inStock: false },
    { name: "Keyboard",price: 15000,  inStock: true  },
  ];
  
  // .map(): Get an array of just the product names
  const productNames = products.map(product => product.name);
  
  // .filter(): Get only the products that are in stock
  const inStockProducts = products.filter(product => product.inStock);
  
  //Get the names (uppercase) of only the in-stock products
  const uppercaseInStockNames = products
    .filter(product => product.inStock)
    .map(product => product.name.toUpperCase());
  
  
  //Verification Logs
  console.log("Product Names:", productNames);
  console.log("In Stock Products:", inStockProducts);  
  console.log("Combined (Uppercase & In Stock):", uppercaseInStockNames);

//======== Ternary & Logical Operators ===========
const role: string = "editor"; 
const cartItems = 0;

// Chained ternary for role access
const accessLevel = role === "admin" 
  ? "Full Access" 
  : role === "editor" 
    ? "Edit Access" 
    : role === "viewer" 
      ? "Read Only" 
      : "No Access";

// Try: cartItems && "View Cart"
const faultyCartCheck = cartItems && "View Cart";
// RESULT LOGGED: 0
// WHY: In JavaScript, && evaluates left-to-right. If the first value is "falsy" (like the number 0), 
// it short-circuits and immediately returns that exact falsy value (0) instead of the string.

// Fix: Ensure "View Cart" only shows when items exist
const fixedCartCheck = cartItems > 0 ? "View Cart" : ""; 
// Alternative approach is to use boolean conversion: const fixedCartCheck = !!cartItems && "View Cart";


//Verification Logs
console.log("Access Level:", accessLevel); 
console.log("Faulty Cart Check Result:", faultyCartCheck);
console.log("Fixed Cart Check Result:", fixedCartCheck);

// ======== ES Modules =========
