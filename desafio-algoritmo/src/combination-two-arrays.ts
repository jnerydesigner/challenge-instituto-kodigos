export function combineArrays(arr1: number[], arr2: number[]): number[] {
  const combinedArray: number[] = [];

  for (let i = 0; i < arr1.length; i++) {
    combinedArray.push(arr1[i]);
  }

  for (let i = 0; i < arr2.length; i++) {
    combinedArray.push(arr2[i]);
  }

  for (let i = 0; i < combinedArray.length; i++) {
    for (let j = 0; j < combinedArray.length; j++) {
      if (combinedArray[i] < combinedArray[j]) {
        const temp = combinedArray[i];
        combinedArray[i] = combinedArray[j];
        combinedArray[j] = temp;
      }
    }
  }

  return combinedArray;
}
