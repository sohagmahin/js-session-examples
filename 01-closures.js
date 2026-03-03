// 01 - Closures
// Run: node 01-closures.js

// A closure is a function that remembers the variables from its lexical scope
// even when executed outside that scope.

// Example 1: Counter using closure
function createCounter() {
  let count = 0;
  return {
    increment() { count += 1; console.log("count:", count); },
    decrement() { count -= 1; console.log("count:", count); },
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1

// Example 2: Closures in loops (var vs let trap)
console.log("\n-- var vs let in loops --");

const varFns = [];
for (var i = 0; i < 3; i++) {
  varFns.push(() => console.log("var i:", i));
}
varFns.forEach((fn) => fn()); // prints 3, 3, 3 (same i)

const letFns = [];
for (let j = 0; j < 3; j++) {
  letFns.push(() => console.log("let j:", j));
}
letFns.forEach((fn) => fn()); // prints 0, 1, 2 (each j captured)

// Example 3: Mini-project - Bank account with private balance
console.log("\n-- Bank account (module pattern) --");

function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited ${amount} → Balance: ${balance}`);
    },
    withdraw(amount) {
      if (amount > balance) { console.log("Insufficient funds"); return; }
      balance -= amount;
      console.log(`Withdrew ${amount} → Balance: ${balance}`);
    },
    getBalance() { console.log("Balance:", balance); },
  };
}

const account = createBankAccount(100);
account.deposit(50);
account.withdraw(30);
account.withdraw(200);
account.getBalance();
