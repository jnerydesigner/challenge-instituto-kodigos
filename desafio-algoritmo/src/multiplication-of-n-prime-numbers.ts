export const multiplicationOfNPrimeNumbers = (n: number): number => {
  let contPrime = 0;
  let nmr = 2;
  let result = 1;
  while (contPrime < n) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(nmr); i++) {
      if (nmr % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      result *= nmr;
      contPrime++;
    }
    nmr++;
  }
  return result;
};
