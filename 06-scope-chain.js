// 06 - Scope Chain
// Run: node 06-scope-chain.js

// When a variable is accessed, JS looks up the scope chain until it finds it.

// Example 1: Global → function → block scope
const globalVar = "global";

function outer() {
  const outerVar = "outer";

  if (true) {
    const blockVar = "block";
    console.log("block can see:", { globalVar, outerVar, blockVar });
  }

  try {
    console.log(blockVar); // not visible outside block
  } catch (e) {
    console.log("blockVar not visible here:", e.message);
  }
}

outer();

// Example 2: Lexical scoping — inner function sees outer's variables
console.log("\n-- Lexical scope chain --");

function level1() {
  const a = "A";
  function level2() {
    const b = "B";
    function level3() {
      const c = "C";
      console.log("level3 sees:", a, b, c); // all three
    }
    level3();
  }
  level2();
}

level1();

// Example 3: Mini-project — variable shadowing
console.log("\n-- Variable shadowing --");

const name = "Global Name";

function printName() {
  const name = "Function Name"; // shadows global
  console.log("Inside function:", name);

  {
    const name = "Block Name"; // shadows function-level
    console.log("Inside block:", name);
  }

  console.log("After block:", name); // back to function-level
}

printName();
console.log("Outside function:", name); // global
