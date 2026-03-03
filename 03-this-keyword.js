// 03 - this keyword
// Run: node 03-this-keyword.js

// `this` refers to the execution context — it changes based on how a function is called.

// Example 1: this in object methods
const user = {
  name: "Alice",
  greet() {
    console.log("Hello, I am", this.name); // this = user
  },
};
user.greet();

// Lose `this` when detaching the method
const detached = user.greet;
try {
  detached(); // this.name is undefined in strict mode
} catch (e) {
  console.log("Detached method error:", e.message);
}

// Example 2: Arrow function inherits this from enclosing scope
console.log("\n-- Arrow vs regular in callback --");

const team = {
  name: "Engineering",
  members: ["Alice", "Bob"],
  printRegular() {
    this.members.forEach(function (m) {
      console.log(m, "->", this && this.name); // this is undefined here
    });
  },
  printArrow() {
    this.members.forEach((m) => {
      console.log(m, "->", this.name); // this = team
    });
  },
};

team.printRegular();
team.printArrow();

// Example 3: Mini-project — User manager with this
console.log("\n-- User manager --");

const userManager = {
  users: [],
  add(name) {
    this.users.push(name);
    console.log(`Added: ${name}`);
  },
  list() {
    console.log("Users:", this.users.join(", "));
  },
  remove(name) {
    this.users = this.users.filter((u) => u !== name);
    console.log(`Removed: ${name}`);
  },
};

userManager.add("Alice");
userManager.add("Bob");
userManager.list();
userManager.remove("Alice");
userManager.list();
