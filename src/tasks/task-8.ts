import { Solver } from './index.js';


function findPassword(seed: string, passwordStart: number, passwordLength: number) {
  let step = 1;
  let str = seed;

  while(str?.length < passwordStart + passwordLength) {
    const tail = str.slice(step-1, step*2-1).split("").reverse().join("");
    str = str + tail;
    step++;
  }
  const password = str.slice(passwordStart - 1, passwordStart -1 + passwordLength);
  return password;
}

function findLetterOriginalId(id: number, length: number): number {
  if(id < length) {
    return id;
  }
  const step = Math.ceil((-1 + Math.sqrt(8 * (id - length + 1) + 1)) / 2);
  const stepStart = length + step*(step-1)/2;

  const placeInStep = id - stepStart;
  const prevId = 2*step - 2 - placeInStep;

  return findLetterOriginalId(prevId, length);
}

function calculatePassword(seed: string, passwordStart: number, passwordLength: number) {
  let res = "";
  for(let i = 0; i < passwordLength; i++) {
    res += seed[findLetterOriginalId(passwordStart+i, seed.length)];
  }
  return res;
}

const solver: Solver = (input) => {
  const SHIFT = 100000000000000;
  const seed = input[0].match(/Seed:\s*(\S+)/)?.[1] ?? "";
  const passwordStart = Number(input[1].match(/Password start:\s*(\d+)/)?.[1]);
  const passwordLength = Number(input[2].match(/Password length:\s*(\d+)/)?.[1]);

  return [findPassword(seed, passwordStart, passwordLength),
    calculatePassword(seed, passwordStart-1+SHIFT, passwordLength)]
};

export default solver;
