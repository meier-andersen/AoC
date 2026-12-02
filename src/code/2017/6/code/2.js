export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = blocks => {
  let steps = 0;
  const seen = new Set();
  let goal;

  while(true) {
    const key = buildKey(blocks);

    if(goal) {
      steps++;
      if (key === goal) 
        return steps;
    }
    else if(seen.has(key))
      goal = key;

    seen.add(key);

    let largestIndex = 0;
    let largestValue = 0;
    blocks.forEach((block, index) => {
      if(block > largestValue) {
        largestValue = block;
        largestIndex = index;
      }
    })
    
    blocks[largestIndex] = 0;

    const distributionForEach = Math.floor(largestValue/blocks.length); 
    const rest = largestValue % blocks.length;

    for(let i = 0; i < blocks.length; i++) {
      blocks[i] += distributionForEach;
    }

    for(let i = largestIndex + 1; i <= rest + largestIndex; i++) {
      blocks[i % blocks.length] ++;
    }
  }
}

const buildKey = blocks => {
  let key = "";
  blocks.forEach(block => {
    key += `${block}-`
  })
  return key;
}