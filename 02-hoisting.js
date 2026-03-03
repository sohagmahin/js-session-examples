// 02 - Hoisting
// Run: node 02-hoisting.js

// Hoisting moves declarations to the top of their scope before code runs.

// Example 1: var is hoisted (undefined), let/const have a Temporal Dead Zone
console.log("var before declaration:", foo); // undefined
var foo = 42;
console.log("var after declaration:", foo); // 42

try {
  console.log(bar); // ReferenceError
} catch (e) {
  console.log("let before declaration:", e.message);
}
let bar = "bar";

// Example 2: Function declarations are hoisted, expressions are not
console.log("\n-- function declaration vs expression --");

sayHello(); // works — declaration is fully hoisted

function sayHello() {
  console.log("Hello from hoisted function");
}

try {
  sayBye(); // TypeError — var is hoisted but value (function) is not
} catch (e) {
  console.log("Function expression before assignment:", e.message);
}

var sayBye = function () {
  console.log("Bye!");
};

sayBye(); // works now

// Example 3: Quiz — predict the output
console.log("\n-- Quiz: what does this print? --");

function quiz() {
  console.log(x); // undefined (var hoisted)
  var x = 5;
  console.log(x); // 5
}

quiz();
