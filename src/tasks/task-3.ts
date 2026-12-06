import { Solver } from "./index.js";

const TREE = "#";

const solver: Solver = (matrix) => {
  let count = 0;
  for (let i = 0; i < matrix.length - 1; i++) {
    for (let j = 0; j < matrix.length - 1; j++) {
      for (let x = 0; x < matrix.length - i; x++) {
        for (
          let y = 1;
          y < matrix.length - j && y < matrix.length - i - x;
          y++
        ) {
          if (isSquare(matrix, i, j, x, y)) {
            count++;
          }
        }
      }
    }
  }
  return [count];
};

function isSquare(
  matrix: string[],
  i: number,
  j: number,
  x: number,
  y: number,
) {
  return (
    matrix[i][j] === TREE &&
    matrix[i + x][j + y] === TREE &&
    matrix[i + x + y][j + y - x] === TREE &&
    matrix[i + y][j - x] === TREE
  );
}

export default solver;
