export const run = (input) => {
  const map = generateMap(input);
  return runSimulation(map);
};

const runSimulation = map => {
  let res = 0;

  for(let start = 0; start < map.length; start++) {
    const first = map[start];

    const seconds = map.filter(x => 
      (x.r === first.r && x.c > first.c) || (x.r > first.r && x.c > first.c && first.c - (x.r - first.r) > -1));
    
    seconds.forEach(second => {
      const rDiff = second.r - first.r;
      const cDiff = second.c - first.c;

      const third = map.find(x => x.r === first.r + cDiff && x.c === first.c - rDiff);
      const fourth = map.find(x => x.r === second.r + cDiff && x.c === second.c - rDiff);
      if(third && fourth) {
        res++;
      }
    });
  }
  return res;
}

const generateMap = input => {
  const map = []

  input.forEach((row, rIndex) => {
    row.forEach((char, cIndex) => {
      if(char === "#") {
        map.push({r: rIndex, c: cIndex})
      }
    })
  });

  return map;
}