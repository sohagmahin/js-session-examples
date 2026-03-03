// 08 - Promises
// Run: node 08-promises.js

// A Promise represents a value that will be available in the future.

// Example 1: Creating and consuming a promise
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    if (!id) { reject(new Error("No ID provided")); return; }
    setTimeout(() => resolve({ id, name: "Alice" }), 100);
  });
}

fetchUser(1)
  .then((user) => console.log("Fetched user:", user))
  .catch((err) => console.log("Error:", err.message));

fetchUser(null)
  .then((user) => console.log("Should not reach:", user))
  .catch((err) => console.log("Caught error:", err.message));

// Example 2: Promise combinators
function fakeRequest(label, ms, shouldFail = false) {
  return new Promise((resolve, reject) =>
    setTimeout(
      () => (shouldFail ? reject(new Error(`${label} failed`)) : resolve(`${label} done`)),
      ms,
    ),
  );
}

console.log("\n-- Promise.all (parallel, fail-fast) --");
Promise.all([
  fakeRequest("users", 50),
  fakeRequest("posts", 80),
  fakeRequest("comments", 30),
]).then((results) => console.log("all resolved:", results))
  .catch((err) => console.log("all rejected:", err.message));

console.log("\n-- Promise.allSettled (parallel, all results) --");
Promise.allSettled([
  fakeRequest("A", 50),
  fakeRequest("B", 30, true),
  fakeRequest("C", 60),
]).then((results) =>
  results.forEach((r) =>
    console.log(r.status === "fulfilled" ? `✓ ${r.value}` : `✗ ${r.reason.message}`),
  ),
);

// Example 3: Mini-project — Parallel API fetcher with error handling
console.log("\n-- Parallel API fetcher --");

function fetchProfile()  { return fakeRequest("profile",  40); }
function fetchPosts()    { return fakeRequest("posts",    60); }
function fetchNotifications() { return fakeRequest("notifications", 20, true); }

Promise.allSettled([fetchProfile(), fetchPosts(), fetchNotifications()]).then((results) => {
  const [profile, posts, notifications] = results;
  console.log("Profile:", profile.status === "fulfilled" ? profile.value : profile.reason.message);
  console.log("Posts:", posts.status === "fulfilled" ? posts.value : posts.reason.message);
  console.log("Notifications:", notifications.status === "fulfilled" ? notifications.value : notifications.reason.message);
});
