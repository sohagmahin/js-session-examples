// 15 - ES6+ Features
// Run: node 15-es6-features.js

// A tour of practical modern JS features used in interviews.

// Example 1: Optional chaining (?.) and nullish coalescing (??)
const user = { profile: { name: "Alice", address: null } };

console.log("name:", user?.profile?.name);           // "Alice"
console.log("city:", user?.profile?.address?.city);  // undefined (no error)
console.log("zip:", user?.profile?.address?.zip ?? "N/A"); // "N/A"

const score = 0;
console.log("score ?? default:", score ?? 100);   // 0 (not null/undefined)
console.log("score || default:", score || 100);   // 100 (falsy, replaced)

// Example 2: Map and Set
console.log("\n-- Map & Set --");

const map = new Map();
map.set("name", "Alice");
map.set("age", 25);
console.log("map.get('name'):", map.get("name"));
console.log("map.size:", map.size);

const set = new Set([1, 2, 3, 2, 1]);
console.log("Set removes duplicates:", [...set]);  // [1, 2, 3]

// Object keys → Map usecase
const visits = new Map();
["home", "about", "home", "contact", "home"].forEach((page) => {
  visits.set(page, (visits.get(page) || 0) + 1);
});
console.log("Page visits:", Object.fromEntries(visits));

// Example 3: Mini-project — safe data accessor using all the above
console.log("\n-- Safe data accessor --");

function getNestedValue(obj, path, fallback = "N/A") {
  return path
    .split(".")
    .reduce((acc, key) => (acc != null ? acc[key] : undefined), obj)
    ?? fallback;
}

const data = {
  user: {
    name: "Bob",
    settings: { notifications: false },
  },
};

console.log(getNestedValue(data, "user.name"));                     // "Bob"
console.log(getNestedValue(data, "user.settings.notifications"));   // false
console.log(getNestedValue(data, "user.address.city"));             // "N/A"
console.log(getNestedValue(data, "user.settings.theme", "light"));  // "light"
