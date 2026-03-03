// 10 - Higher-Order Functions
// Run: node 10-higher-order-functions.js

// A higher-order function (HOF) either takes a function as an argument or returns one.

// Example 1: Custom map, filter, reduce implementations
function myMap(arr, fn) {
  const result = [];
  for (const item of arr) result.push(fn(item));
  return result;
}

function myFilter(arr, fn) {
  const result = [];
  for (const item of arr) { if (fn(item)) result.push(item); }
  return result;
}

function myReduce(arr, fn, initial) {
  let acc = initial;
  for (const item of arr) acc = fn(acc, item);
  return acc;
}

const nums = [1, 2, 3, 4, 5];
console.log("map × 2:", myMap(nums, (n) => n * 2));
console.log("filter even:", myFilter(nums, (n) => n % 2 === 0));
console.log("reduce sum:", myReduce(nums, (sum, n) => sum + n, 0));

// Example 2: Function composition
console.log("\n-- Function composition --");

const compose = (...fns) => (value) => fns.reduceRight((v, f) => f(v), value);
const pipe    = (...fns) => (value) => fns.reduce((v, f) => f(v), value);

const trim    = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const words   = (s) => s.split(" ");

const parseInput = pipe(trim, toLower, words);
console.log("pipe result:", parseInput("  Hello World  "));

// Example 3: Mini-project — student data transformer
console.log("\n-- Student data transformer --");

const students = [
  { name: "Alice", score: 88, passed: true },
  { name: "Bob",   score: 45, passed: false },
  { name: "Charlie", score: 72, passed: true },
  { name: "Diana", score: 59, passed: false },
  { name: "Eve",   score: 95, passed: true },
];

const result = students
  .filter((s) => s.passed)
  .map((s) => ({ name: s.name, grade: s.score >= 90 ? "A" : "B" }))
  .reduce((acc, s) => {
    acc[s.grade] = acc[s.grade] || [];
    acc[s.grade].push(s.name);
    return acc;
  }, {});

console.log("Passing students by grade:", result);
