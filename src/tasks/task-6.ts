import { Solver } from './index.js';

function buildGraph(input: string[]) {
  const graph = new Map<number, number[]>();
  for(const line of input) {
    const [left, right] = line.split("-");
    const vertex = Number(left);
    const adj = right.split(",").map(Number);;
    graph.set(vertex, [...(graph.get(vertex) ?? []), ...adj]);
    for(const node of adj) {
      graph.set(node, [...(graph.get(node) ?? []), vertex]);
    }
  }
  return graph;
}

function findCorner(graph: Map<number, number[]>) {
  for(const [vertex, adj] of graph) {
    if(adj.length === 2) {
      return vertex;
    }
  }
  return 0;
}

function findRowStart(graph: Map<number, number[]>, matrix: number[][], j: number) {
  const lastNode = matrix[j-1][0]; 
  const lastAdj = graph.get(lastNode)!;
  for(const node of lastAdj) {
    if(!matrix.flat().includes(node)) {
      return node;
    }
  }
  return 0;
}

function findCommonNeighbor(graph: Map<number, number[]>, matrix: number[][], vertexA: number, vertexB: number) {
  const adjA = graph.get(vertexA)!;
  const adjB = graph.get(vertexB)!;
  for(const node of adjB) {
    if(adjA.includes(node) && !matrix.flat().includes(node)) {
      return node;
    }
  }

  console.log(adjA, adjB);
  return 0;
}

function buildMatrix(graph: Map<number, number[]>) {
  const matrix: number[][] = [];
  const size = Math.sqrt(graph.size);
  matrix[0] = [];
  matrix[0][0] = findCorner(graph);

  /* row 0 */
  for(let i = 1; i < size; i++) {
    const lastVertex = matrix[0][i-1]; 
    const lastAdj = graph.get(lastVertex) ?? [];
    for(const node of lastAdj) {
      if(graph.get(node)!.length <= 3 && !matrix[0].includes(node)) {
        matrix[0][i] = node;
        continue;
      }
    }
  }

  /* rows 1-n */
  for(let j = 1; j < size; j++){
    for(let i = 0; i < size; i++) {
      if(i === 0) {
        matrix[j] = [];
        matrix[j][i] = findRowStart(graph, matrix, j);
      }
      else {
        matrix[j][i] = findCommonNeighbor(graph, matrix, matrix[j-1][i], matrix[j][i-1]);
      }
    }
  }

  return matrix;

}

function findPosition(matrix: number[][], node: number) {
  const j = matrix.findIndex(subarr => subarr.includes(node));
  const i = matrix[j].indexOf(node);
  return [j, i];
}

function buildNewMatrix(matrix: number[][]){
  const skewj = 60;
  const skewi = 26;

  const newmatrix: number[][] = [];

  for(let j = 0; j < matrix.length; j++) {
    newmatrix[j+skewj] = [];
    for(let i = 0; i < matrix.length; i++) {
      matrix[j+skewj][i+skewi] = matrix[j][i];
    }
  }
  return newmatrix;
}


const solver: Solver = (input) => {
  const graph = buildGraph(input);

  const matrix = buildMatrix(graph);

  /* part 1 */
  // const middle = Math.floor(matrix.length/2);
  // return [matrix[middle][middle]];

  const id1 = findPosition(matrix, 1);
  const id2 = findPosition(matrix, 2);
  const id3 = findPosition(matrix, 3);

  const [dy, dx] = [60, 26];
  
  const id2026 = findPosition(matrix, 2026)

  return [-1*id2026[1]+dy, id2026[0]+dx];
};

export default solver;
