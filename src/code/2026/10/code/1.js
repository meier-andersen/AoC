export const run = (input) => {
  let score = 1;
  
  input.forEach(region => {
    score *= calcRegion(region);
  })
  return score;
};


const calcRegion = region => {
  let steps = 0;

  region.bots.forEach(bot => {
    steps += pathFindBot(bot, region);
  })
  return steps;
};

const pathFindBot = (bot, region) => {
  const queue = [{r: bot.r, c: bot.c, s: 0}]; 
  const seen = new Set();

  while(queue.length > 0) {
    const curr = queue.shift();
    if(region.shelters.has(buildKey(curr.r, curr.c)))
      return curr.s;

    //up
    const up = tryMove(curr, -1, 0, region, queue, seen);
    if(up > 0) 
      return up;

    //down
    const down = tryMove(curr, 1, 0, region, queue, seen);
    if(down > 0) 
      return down;

    //left
    const left = tryMove(curr, 0, -1, region, queue, seen);
    if(left > 0) 
      return left;

    //right
    const right = tryMove(curr, 0, 1, region, queue, seen);
    if(right > 0) 
      return right;
  }

  return 0;
}

const tryMove = (curr, offsetR, offsetC, region, queue, seen) => {
  const newR = curr.r+offsetR;
  const newC = curr.c+offsetC;

  if(isShelter(newR, newC, region)) 
      return curr.s + 1;
    if(isLegalMove(newR, newC, region)) {
      const rightKey = buildKey(newR, newC) 
      if(!seen.has(rightKey)) {
        seen.add(rightKey);
        queue.push({r: newR, c: newC, s: curr.s + 1})
      }
    }

  return 0;
}

const buildKey = (r, c) => {
  return `${r},${c}`;
}

const isLegalMove = (r, c, region) => {
  return region.paths.has(buildKey(r,c));
}

const isShelter = (r, c, region) => {
  return region.shelters.has(buildKey(r,c));
}