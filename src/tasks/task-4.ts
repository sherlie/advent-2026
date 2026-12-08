import { Solver } from "./index.js";

const WILD_CARD =  "?";

function instuctionAmount(barcode: string) {
  const lengths = new Set<number>();  
  for(let i = 0; i < barcode.length; i++) {
    lengths.add(i + 1);
    if(barcode[i] === WILD_CARD) {
      continue;
    }
    for (const length of Array.from(lengths)) {
      for(let j = i % length; j < i; j += length) {
        if (barcode[j] !== WILD_CARD && barcode[j] !== barcode[i]) {
          lengths.delete(length);
          break;
        }
      }
    }
  }

  return Math.min(...lengths);
}

const solver: Solver = (barcodes) => {
  /* part 1 */
  /*
  let count = 0;
  for (const barcode of barcodes) {
    count += instuctionAmount(barcode)
  }
  */
  
  const longBarcode = barcodes.join("");

  return [instuctionAmount(longBarcode)];
};


export default solver;
