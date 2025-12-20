import { combineArrays } from "./combination-two-arrays";
import { fibonacci } from "./fibonacci";
import { largestNumberInMatrix } from "./largest-number-of-a-matrix";
import { multiplicationOfNPrimeNumbers } from "./multiplication-of-n-prime-numbers";
import { positionStrInStr } from "./position-str-in-str";

const array1: number[] = [1, 2, 3, 7, 8];
const array2: number[] = [4, 5, 6];
const result = combineArrays(array1, array2);
console.log(result);

const word = "programacao";
const search = "maca";
const position = positionStrInStr(word, search);
console.log(position);

let N = 10;
const fibo = fibonacci(N);
console.log(fibo);

const matrix: number[][] = [
  [3, 8, 21],
  [5, 10, 9],
];

const largestNumber = largestNumberInMatrix(matrix);
console.log(largestNumber);

N = 5;

const multiplicationOfNPrime = multiplicationOfNPrimeNumbers(N);
console.log(multiplicationOfNPrime);
