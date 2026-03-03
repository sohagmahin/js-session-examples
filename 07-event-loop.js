// 07 - Event Loop
// Run: node 07-event-loop.js

// JS is single-threaded. The event loop handles async tasks via queues:
//   Microtask queue (Promises, queueMicrotask) runs before the Macro/callback queue (setTimeout, setInterval).

// Example 1: Execution order — synchronous first, then microtasks, then macrotasks
console.log("1 - synchronous start");

setTimeout(() => console.log("4 - setTimeout (macrotask)"), 0);

Promise.resolve().then(() => console.log("3 - Promise.then (microtask)"));

console.log("2 - synchronous end");

// Expected order: 1, 2, 3, 4

// Example 2: process.nextTick runs before other microtasks in Node.js
setTimeout(() => {
  console.log("\n-- Next tick vs Promise --");
  console.log("A - setTimeout callback");

  process.nextTick(() => console.log("B - nextTick (runs before promise)"));

  Promise.resolve().then(() => console.log("C - Promise.then"));

  console.log("D - still synchronous inside setTimeout");
}, 50);

// Example 3: Mini-project — task scheduler that shows queue order
setTimeout(() => {
  console.log("\n-- Task scheduler output order --");

  const log = (tag, msg) => console.log(`[${tag}] ${msg}`);

  log("SYNC", "Task 1 (synchronous)");

  setTimeout(() => log("MACRO", "Task 4 (macrotask, 0ms)"), 0);
  setTimeout(() => log("MACRO", "Task 5 (macrotask, 100ms)"), 100);

  Promise.resolve()
    .then(() => log("MICRO", "Task 2 (microtask - promise 1)"))
    .then(() => log("MICRO", "Task 3 (microtask - promise 2 chained)"));

  log("SYNC", "Task scheduler set up complete");
}, 200);
