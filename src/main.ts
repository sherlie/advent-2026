import { Solver } from "./tasks/index.js";
import { readLines } from "./utils/files.js";
import { round } from "./utils/numbers.js";

const taskArg = process.argv[2] ?? "";
const taskNum = parseInt(taskArg);
if (isNaN(taskNum) || taskNum <= 0) {
  throw new Error("Provide valid exercise number");
}
const inputFile = process.argv[3] ?? `input-${taskNum}.txt`;

const input = await readLines(inputFile);
const solver = (await import(`./tasks/task-${taskNum}.js`)).default as Solver;

const startTime = performance.now();
const output = solver(input);
const endTime = performance.now();
const duration = round(endTime - startTime, 2);

console.log("Output:");
for (const line of output) {
  console.log(line);
}

console.log(`\nTime: ${duration}ms`);
