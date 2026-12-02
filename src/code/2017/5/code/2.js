export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = ins => {
  let steps = 0;

  let pos = 0;
  let i = 0;
  while(true) {
    i++;
    steps++; 
    
    const newPos = pos + ins[pos];

    if(newPos >= ins.length)
      return steps;

    if(ins[pos] >= 3)
      ins[pos]--;
    else
      ins[pos]++;
    pos = newPos;

  }
}