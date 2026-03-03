// 14 - Shallow vs Deep Copy
// Run: node 14-shallow-vs-deep-copy.js

// Primitives are copied by value. Objects are copied by reference.

// Example 1: Reference vs value
let a = 10;
let b = a;
b = 99;
console.log("primitive: a =", a, "b =", b); // a unchanged

const obj1 = { name: "Alice" };
const obj2 = obj1; // reference
obj2.name = "Bob";
console.log("reference: obj1.name =", obj1.name); // also "Bob" — same object

// Example 2: Shallow copy (only top-level is copied)
console.log("\n-- Shallow copy --");

const original = { name: "Alice", address: { city: "Dhaka" } };
const shallow  = { ...original };

shallow.name = "Bob";             // own property → doesn't affect original
shallow.address.city = "Chittagong"; // nested object shared → mutates original!

console.log("original.name:", original.name);           // "Alice"
console.log("original.address.city:", original.address.city); // "Chittagong" (mutated!)

// Example 3: Mini-project — deep copy with structuredClone and state demo
console.log("\n-- Deep copy (structuredClone) --");

const state = { user: { name: "Alice", prefs: { theme: "light" } } };
const nextState = structuredClone(state);

nextState.user.prefs.theme = "dark"; // safe — does not touch original

console.log("state.user.prefs.theme:", state.user.prefs.theme);     // "light"
console.log("nextState.user.prefs.theme:", nextState.user.prefs.theme); // "dark"

// JSON.parse/stringify limitation — loses functions, Date, undefined
const withDate = { name: "Alice", dob: new Date("2000-01-01") };
const jsonCopy = JSON.parse(JSON.stringify(withDate));
console.log("\nOriginal dob type:", typeof withDate.dob);  // object (Date)
console.log("JSON copy dob type:", typeof jsonCopy.dob);   // string (Date lost)
