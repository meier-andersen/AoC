export const run = (input) => {
  const map = generateMap(input);
  return runSimulation(map);
};

const runSimulation = map => {
  let res = 0;

  for(let start = 0; start < map.length; start++) {
    const curr = map[start];

    const sameRow = map.filter(x => x.c > curr.c && x.r === curr.r);
    const sameCol = map.filter(x => x.r > curr.r && x.c === curr.c);

    sameRow.forEach(currRow => {
      sameCol.forEach(currCol => {
        if(curr.r - currCol.r !== curr.c - currRow.c) 
          return;
        if(map.find(x => x.r === currCol.r && x.c === currRow.c))
          res++;
      });
    });
  }
  return res;
}

const generateMap = input => {
  const map = []

  input.forEach((row, rIndex) => {
    row.forEach((char, cIndex) => {
      if(char === "#")
        map.push({r: rIndex, c: cIndex});
    });
  });

  return map;
}