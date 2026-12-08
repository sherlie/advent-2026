import { Solver } from './index.js';

function doOperation(num: number, input: string) {
  const op = input.slice(1, -1);
  if (op === 'bksp') {
    return Math.floor(num / 10);
  }
  if (op === 'oct') {
    return Number(num.toString(8));
  }
  if (op.includes('*')) {
    const n = Number(op.slice(1));
    return num * n;
  }
  if (op.includes('/')) {
    const n = Number(op.slice(1));
    return Math.floor(num / n);
  }
  if (op.includes('->')) {
    const [a, b] = op.split('->');
    return Number(num.toString().replaceAll(a, b));
  }
  const n = Number(op);
  return num * 10 + n;
}

function doOperationFancy(num: number, input: string) {
  const result = doOperation(num, input);
  return result > 9999 ? num : result;
}

function bfsLimited(operations: string[], maxDepth: number) {
  const seen = new Map<number, number>();
  const queue: Array<[number, number]> = [];
  seen.set(0, 0);
  queue.unshift([0, 0]);
  while (queue.length > 0) {
    const [vertex, depth] = queue.pop() as [number, number];
    for (const operation of operations) {
      const neighbour = doOperation(vertex, operation);
      if (seen.has(neighbour) && seen.get(neighbour)! <= depth + 1) {
        continue;
      }

      seen.set(neighbour, depth + 1);

      if (depth + 1 < maxDepth) {
       queue.unshift([neighbour, depth + 1]); 
      }
    }
  }

  return Array.from(seen.keys());
}

function bfs(operations: string[]) {
  const seen = new Set<number>();
  const queue: Array<number> = [];
  seen.add(0);
  queue.unshift(0);
  while (queue.length > 0) {
    const vertex = queue.pop() as number;
    for (const operation of operations) {
      const neighbour = doOperationFancy(vertex, operation);
      if (seen.has(neighbour)) {
        continue;
      }

      seen.add(neighbour);
      queue.unshift(neighbour);
    }
  }

  return seen;
}

const solver: Solver = (input) => {
  const operations = input[0].split(" ");

  const seen = bfsLimited(operations, 3);
  let sum = 0;
  for (const number of seen) {
    sum += number
  }

  const seen2 = bfs(operations);
  let sum2 = 0;
  for (const number of seen2) {
    sum2 += number
  }
  return [sum, sum2];
};

export default solver;
