
console.log("Drill 1 started");

async function getData() {
  console.log("Loading data...");
  await Promise.resolve();
  console.log("Data received");
}

setTimeout(() => console.log("Timer finished"), 0);

console.log("Before function");
getData();
console.log("Program finished");
