export const run = (input) => {
  let res = 0;
  input.forEach(line => {
    if(CalcLine(line))
      res++;
  })
  return res;
};

const CalcLine = line => {
  const mappedWords = line.map(word => 
    word.split("").sort().join("")
  );

  return new Set(mappedWords).size === mappedWords.length;
};