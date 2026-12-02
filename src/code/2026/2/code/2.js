export const run = (input) => {
  return calcRes(input);
};

const calcRes = (order) => {
  const distances = calcDistances(order);
  let res = 0;
  let curr = "r";

  while(order.length > 0) {
    let bestIndex = -1;
    let bestDist = 0;
    let bestChar = '';

    order.forEach((second, index) => {
      const key = `${curr}${second}`;
      const currDist = distances.get(key);
      if(currDist > bestDist) {
        bestIndex = index; 
        bestDist = currDist;
        bestChar = second;
      }
    });

    order.splice(bestIndex, 1);
    res += bestDist;
    curr = bestChar;
  }

  return res;
}

const calcDistances = () => {
  const order = ["r", "o", "y", "g", "b", "v"];
  const distances = new Map();

  order.forEach((first, firstIndex) => {
    order.forEach((second, secondIndex) => {
      const curr = `${first}${second}`;
      let dist = 0;
      if (firstIndex === secondIndex)
        dist = order.length;
      else if (firstIndex > secondIndex) 
        dist = (order.length  - firstIndex) + secondIndex;
      else 
        dist = secondIndex - firstIndex;
      
      distances.set(curr, dist);
    })
  })

  return distances;
}