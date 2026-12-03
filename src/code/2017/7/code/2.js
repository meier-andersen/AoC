export const run = (input) => {
  const weights = findAllWeights(input);
  return findRes(weights);
};

const findRes = weights => {
  let res = 0;

  for(let i = 0; i < weights.length; i++) {
    const curr = weights[i];
    if(!curr.holds)
      continue;

    let val1 = 0;
    let val2 = 0;
    let problemTower = false;
    const subTowers = [];
    curr.holds.forEach(holds => {
      const subTower = weights.find(x => x.name === holds);
      const total =subTower.weight + subTower.calculatedWeight;
      subTowers.push({
        name: holds,
        totalWeight: total,
        weight: subTower.weight,
        calculatedWeight: subTower.calculatedWeight
      });

      if(val1 === 0) 
        val1 = total;
      else if (val1 !== total) {
        problemTower = true;
        val2 = total;
      }
    });

    if(problemTower) {
      const wrongTower = subTowers.filter(x => x.totalWeight === val1).length === 1 ? subTowers.find(x => x.totalWeight === val1) : subTowers.find(x => x.totalWeight === val2);
      const rightTower = subTowers.filter(x => x.totalWeight === val1).length === 1 ? subTowers.find(x => x.totalWeight === val2) : subTowers.find(x => x.totalWeight === val1);
      const diff = rightTower.totalWeight - wrongTower.totalWeight;

      return wrongTower.weight + diff;
    }
  }

  return res; 
}

const findAllWeights = (input) => {
  const calculatedWeights = [];

  while(input.length > 0) 
  {
    for(let i = input.length - 1; i >= 0; i--) {
      const curr = input[i];

      if(!curr.holds) {
        calculatedWeights.push({name: curr.name, weight: curr.weight, calculatedWeight: 0})
        input.splice(i, 1);
      }
      else {
        let isReady = true;
        let calculatedWeight = 0;

        curr.holds.forEach(programName => {
          const match = calculatedWeights.find(x => x.name === programName);
          if(match) 
            calculatedWeight += match.weight + match.calculatedWeight;
          else 
            isReady = false;
        });

        if(isReady) {
          calculatedWeights.push({name: curr.name, weight: curr.weight, calculatedWeight, holds: curr.holds})
          input.splice(i, 1);
        }
      }
    }
  }
  return calculatedWeights;
}