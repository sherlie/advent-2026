import { Solver } from './index.js';

const solver: Solver = (input) => {
  const N = 3;

  const counter: Record<string, number> = {};
  for (const id of input) {
    counter[id] = (counter[id] ?? 0) + 1;
  }

  const sortedCounter = Object.entries(counter).sort(
    ([, count1], [, count2]) => count2 - count1,
  );

  let product = 1;

  for (let i = 0; i < N; i++) {
    /* part 1 */
    // product = product * Number(sortedCounter[i][0]);
    product = product * Number(sortedCounter[sortedCounter.length - 1 - i][0]);
  }

  return [product];
};

export default solver;
