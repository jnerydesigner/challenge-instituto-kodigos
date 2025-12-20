export const positionStrInStr = (word: string, search: string) => {
  let position = -1;

  for (let i = 0; i <= word.length - search.length; i++) {
    let match = true;

    for (let j = 0; j < search.length; j++) {
      if (word[i + j] !== search[j]) {
        match = false;
        break;
      }
    }

    if (match) {
      position = i;
      break;
    }
  }

  return position;
};
