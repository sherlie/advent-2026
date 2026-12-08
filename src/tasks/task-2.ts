import { Solver } from './index.js';

const SEQUENCE = 'roygbvroygbv';
const MAX_TRAVEL_SEQUENCE = 'oygbvr';

function distance(a: string, b: string) {
  const indexA = SEQUENCE.indexOf(a);
  const indexB = SEQUENCE.indexOf(b, indexA + 1);
  return indexB - indexA;
}

function totalDistance(seq: string) {
  let counter = distance('r', seq[0]);
  for (let i = 0; i < seq.length - 1; i++) {
    counter = counter + distance(seq[i], seq[i + 1]);
  }
  return counter;
}

const solver: Solver = (input) => {
  const seq = input[0];

  const sortedSeq = seq
    .split('')
    .toSorted(
      (a, b) => MAX_TRAVEL_SEQUENCE.indexOf(b) - MAX_TRAVEL_SEQUENCE.indexOf(a),
    )
    .join('');

  /* part 1 */
  // return [totalDistance(seq)];
  return [totalDistance(sortedSeq)];
};

export default solver;
