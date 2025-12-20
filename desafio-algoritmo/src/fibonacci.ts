export const fibonacci = (n: number): number[] => {
  const fibo: number[] = [];

  if (n <= 0) {
    return fibo;
  }

  fibo[0] = 0;

  if (n === 1) {
    return fibo;
  }

  fibo[1] = 1;

  for (let i = 2; i < n; i++) {
    fibo[i] = fibo[i - 1] + fibo[i - 2];
  }

  return fibo;
};
