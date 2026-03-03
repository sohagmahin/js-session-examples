// 09 - Async / Await
// Run: node 09-async-await.js

// async/await is syntactic sugar over Promises, making async code read like synchronous code.

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function failAfter(ms, msg) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(msg)), ms));
}

// Example 1: Sequential vs parallel execution
async function sequential() {
  console.log("-- Sequential --");
  const a = await delay(50, "A");
  const b = await delay(50, "B");
  console.log("sequential:", a, b); // waits 100ms total
}

async function parallel() {
  console.log("-- Parallel --");
  const [a, b] = await Promise.all([delay(50, "A"), delay(50, "B")]);
  console.log("parallel:", a, b); // waits only 50ms total
}

// Example 2: Error handling with try/catch
async function fetchWithError() {
  console.log("\n-- Error handling --");
  try {
    const result = await failAfter(30, "Something broke");
    console.log("result:", result);
  } catch (err) {
    console.log("Caught:", err.message);
  }
}

// Example 3: Mini-project — data pipeline (fetch → validate → save)
async function fetchData() {
  return delay(30, { name: "  alice  ", age: 25 });
}

function validate(data) {
  if (!data.name || data.age < 0) throw new Error("Invalid data");
  return data;
}

function transform(data) {
  return { ...data, name: data.name.trim().toUpperCase() };
}

async function save(data) {
  await delay(20, null);
  console.log("Saved:", data);
}

async function dataPipeline() {
  console.log("\n-- Data pipeline --");
  try {
    const raw = await fetchData();
    const validated = validate(raw);
    const transformed = transform(validated);
    await save(transformed);
  } catch (err) {
    console.log("Pipeline error:", err.message);
  }
}

// Run all examples
sequential()
  .then(parallel)
  .then(fetchWithError)
  .then(dataPipeline);
