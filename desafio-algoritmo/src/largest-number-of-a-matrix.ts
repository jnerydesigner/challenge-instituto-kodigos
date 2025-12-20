export const largestNumberInMatrix = (matrix: number[][]): number => {
  let largestNumber = matrix[0][0];

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > largestNumber) {
        largestNumber = matrix[i][j];
      }
    }
  }

  return largestNumber;
};
