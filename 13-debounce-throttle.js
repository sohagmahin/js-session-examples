// 13 - Debounce & Throttle
// Run: node 13-debounce-throttle.js

// Debounce: delays execution until the user stops calling for N ms.
// Throttle: limits execution to once every N ms no matter how often called.

// Example 1: Debounce implementation
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const search = debounce((query) => console.log("Search:", query), 200);

search("h");
search("he");
search("hel");
search("hell");
search("hello"); // only this fires after 200ms

setTimeout(() => console.log("(debounce settled)"), 300);

// Example 2: Throttle implementation
function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return fn.apply(this, args);
    }
  };
}

const onScroll = throttle((pos) => console.log("Scroll position:", pos), 100);

let scrollSim = 0;
const scrollInterval = setInterval(() => {
  onScroll(scrollSim);
  scrollSim += 10;
  if (scrollSim >= 50) clearInterval(scrollInterval);
}, 30); // fires every 30ms but throttle limits to every 100ms

// Example 3: When to use each (practical summary)
setTimeout(() => {
  console.log("\n-- When to use --");
  console.log("Debounce: search input, window resize handler → wait until user stops.");
  console.log("Throttle: scroll listener, mouse move, API rate-limiting → run at most once per interval.");
}, 500);
