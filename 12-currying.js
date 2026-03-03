// 12 - Currying & Partial Application
// Run: node 12-currying.js

// Currying transforms f(a, b, c) into f(a)(b)(c).
// Partial application fixes some arguments ahead of time.

// Example 1: Manual currying
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log("add(1)(2)(3):", add(1)(2)(3)); // 6
const add5 = add(5);
console.log("add5(3)(2):", add5(3)(2)); // 10

// Example 2: Generic auto-curry utility
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...more) => curried(...args, ...more);
  };
}

const multiply = curry((a, b, c) => a * b * c);
console.log("\nmultiply(2)(3)(4):", multiply(2)(3)(4));   // 24
const double = multiply(2)(1);
console.log("double(9):", double(9)); // 18

// Example 3: Mini-project — flexible curried logger
console.log("\n-- Curried logger --");

const log = curry((level, module, message) => {
  console.log(`[${level.toUpperCase()}] (${module}) ${message}`);
});

const info  = log("info");
const warn  = log("warn");
const error = log("error");

const authLog = info("Auth");
const dbLog   = warn("DB");

authLog("User signed in");
authLog("Token refreshed");
dbLog("Slow query detected");
error("Payment")("Transaction failed");
