// 04 - Prototypes & Inheritance
// Run: node 04-prototypes.js

// Every JS object has a prototype — a chain of objects it inherits from.

// Example 1: Prototype chain
const animal = { breathes: true };
const dog = Object.create(animal);
dog.sound = "Woof";

console.log("dog.sound:", dog.sound);        // own property
console.log("dog.breathes:", dog.breathes);  // inherited from animal
console.log("hasOwnProperty:", dog.hasOwnProperty("breathes")); // false

// Example 2: Constructor function with shared prototype methods
console.log("\n-- Constructor function --");

function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  console.log(`Hi, I am ${this.name}`);
};

const alice = new Person("Alice");
const bob = new Person("Bob");
alice.greet();
bob.greet();
console.log("Same method reference:", alice.greet === bob.greet); // true

// Example 3: Mini-project — Shape hierarchy with ES6 classes
console.log("\n-- Shape hierarchy (ES6 classes) --");

class Shape {
  constructor(color = "black") {
    this.color = color;
  }
  describe() {
    console.log(`A ${this.color} ${this.constructor.name}`);
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }
  area() {
    return +(Math.PI * this.radius ** 2).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(color, w, h) {
    super(color);
    this.width = w;
    this.height = h;
  }
  area() {
    return this.width * this.height;
  }
}

const c = new Circle("red", 5);
c.describe();
console.log("Circle area:", c.area());

const r = new Rectangle("blue", 4, 6);
r.describe();
console.log("Rectangle area:", r.area());

console.log("c instanceof Shape:", c instanceof Shape);
