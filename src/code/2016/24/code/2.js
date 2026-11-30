export const run = (input) => {
  const distMap = findPaths(input.map, input.locations);

  return findDistances(distMap, input.locations.length);
};

const findDistances = (distMap, goalLength) => {
  let bestScore = 0;
  let queue = [{curr: 0, score: 0, visited: [ ]}];

  while(queue.length > 0) {
    const curr = queue.shift();

    curr.visited.push(curr.curr);
    
    if(curr.visited.length === goalLength) {
      if(bestScore > curr.score || bestScore === 0)
        bestScore = curr.score + getDist(curr.curr, 0, distMap);
      continue;
    }

    for(let i = 0; i < goalLength; i++) {
      if(curr.visited.includes(i))
        continue;
      
      queue.push({curr: i, score: curr.score + getDist(curr.curr, i, distMap), visited: [...curr.visited]})
    }

  }

  return bestScore;
}

const getDist = (from, to, distMap) => {
  const res = distMap.find(x =>
    (x.from === from && x.to === to) ||
    (x.from === to && x.to === from)
  );

  return res?.steps;
};


const findPaths = (map, locations) => {
  const distMap = [];

  for(let from = 0; from < locations.length; from++) {
    for(let to = from+1; to < locations.length; to++) {
      distMap.push(findPathFrom(locations[from], locations[to], map));
    }
  }

  return distMap;
}

const findPathFrom = (from, to, map) => {
  const visited = new Set();
  const queue = [{row: from.row, col: from.col, steps: 0}];

  while(queue.length > 0) 
  {
    const curr = queue.shift();
    if(curr.row === to.row && curr.col === to.col)
      return {from: from.val, to: to.val, steps: curr.steps};


    //North
    const north = tryMakeMove(curr, -1, 0, visited, map);
    if(north) 
      queue.push(north);

    //South
    const south = tryMakeMove(curr, 1, 0, visited, map);
    if(south) 
      queue.push(south);

    //West
    const west = tryMakeMove(curr, 0, -1, visited, map);
    if(west) 
      queue.push(west);

    //East
    const east = tryMakeMove(curr, 0, 1, visited, map);
    if(east) 
      queue.push(east);
  }
}

const tryMakeMove = (curr, rowOffset, colOffset, visited, map) => {
  const row = curr.row + rowOffset;
  const col = curr.col + colOffset;

  if(map[row][col] !== "#") {
      const key = generateKey(row, col); 
      if(!visited.has(key)) {
        visited.add(key);
        return ({row, col, steps: curr.steps+1});
      }
    }
  return null;
}

const generateKey = (row, col) => {
  return `${row},${col}`;
}