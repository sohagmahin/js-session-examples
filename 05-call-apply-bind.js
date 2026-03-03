// 05 - call, apply, bind
// Run: node 05-call-apply-bind.js

// call/apply/bind let you explicitly set `this` for any function.

// Example 1: call vs apply
function introduce(greeting, punctuation) {
  console.log(`${greeting}, I am ${this.name}${punctuation}`);
}

const p1 = { name: "Alice" };
const p2 = { name: "Bob" };

introduce.call(p1, "Hello", "!");       // args listed individually
introduce.apply(p2, ["Hi", "!!"]);      // args as an array

// Example 2: bind — returns a new function with this permanently set
console.log("\n-- bind --");

const greetAlice = introduce.bind(p1, "Hey");
greetAlice(".");  // Hey, I am Alice.

// Partial application with bind
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
console.log("double(5):", double(5));   // 10
console.log("double(9):", double(9));   // 18

// Example 3: Mini-project — method borrowing between objects
console.log("\n-- Method borrowing --");

const baseLogger = {
  label: "BASE",
  log(message) {
    console.log(`[${this.label}] ${message}`);
  },
};

const authLogger = { label: "AUTH" };
const dbLogger   = { label: "DB" };

baseLogger.log.call(authLogger, "User logged in");
baseLogger.log.call(dbLogger, "Query executed");

const boundDBLog = baseLogger.log.bind(dbLogger);
boundDBLog("Connection established");
