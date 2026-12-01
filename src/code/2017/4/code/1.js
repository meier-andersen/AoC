export const run = (input) => {
  let res = 0;
  input.forEach(line => {
    if(CalcLine(line))
      res++;
  })
  return res;
};

const CalcLine = line => {
  for(let i = 0; i < line.length; i++) {
    const curr = line[i];

    const matches = line.filter(x => x === curr);
    if(matches.length > 1) 
      return false;

  }

  return true;
}