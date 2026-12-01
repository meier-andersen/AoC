export const run = (input) => {
  let score = 0;

  let last = input[input.length-1]; 
  for(let i = 0; i < input.length; i++) {
    const curr = input[i];

    if(curr === last) 
      score += curr;

    last = input[i];
  }
  return score;
};
