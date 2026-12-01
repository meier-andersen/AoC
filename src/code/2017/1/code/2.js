export const run = (input) => {
  let score = 0;

  const length = input.length / 2;
  for(let i = 0; i < input.length; i++) {
    const curr = input[i];
    const matchIndex = (i + length) % input.length;
    const match = input[matchIndex];

    if(curr === match)
      score += curr;
  }
  return score;
};
