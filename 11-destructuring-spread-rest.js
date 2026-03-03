// 11 - Destructuring, Spread, Rest
// Run: node 11-destructuring-spread-rest.js

// Destructuring extracts values, spread expands them, rest collects them.

// Example 1: Array and object destructuring
const [first, second, ...remaining] = [10, 20, 30, 40, 50];
console.log("first:", first, "second:", second, "rest:", remaining);

const { name, age = 18, address: { city } = {} } = {
  name: "Alice",
  address: { city: "Dhaka" },
};
console.log("name:", name, "age:", age, "city:", city);

// Example 2: Spread operator
console.log("\n-- Spread --");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log("combined array:", combined);

const defaults = { theme: "light", fontSize: 14, lang: "en" };
const userPrefs = { fontSize: 16, lang: "bn" };
const config = { ...defaults, ...userPrefs };
console.log("merged config:", config);

// Example 3: Mini-project — config merger with destructuring
console.log("\n-- Config merger --");

function createConfig({ host = "localhost", port = 3000, ...rest } = {}) {
  return { host, port, ...rest };
}

const dev  = createConfig({ port: 8080, debug: true });
const prod = createConfig({ host: "api.example.com", port: 443, ssl: true });

console.log("dev config:", dev);
console.log("prod config:", prod);

// Swap variables using destructuring
let a = 1, b = 2;
[a, b] = [b, a];
console.log("\nAfter swap: a =", a, "b =", b);
