
console.log("Drill 2 started");

setTimeout(() => console.log("Timeout 1"), 0);

Promise.resolve().then(() => console.log("Promise 1"));

async function showMessage() {
  console.log("Async function started");
  await Promise.resolve();
  console.log("Async function finished");
}

showMessage();

setTimeout(() => console.log("Timeout 2"), 0);

console.log("End");
