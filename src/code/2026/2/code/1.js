export const run = (input) => {
  return calcRes(input);
};

const calcRes = (order) => {
  const distances = calcDistances(order);
  let res = 0;
  for(let i = 0; i < order.length; i++) {
    const first = i === 0 ? "r" : order[i-1]; 
    const second = order[i];
    const key = `${first}${second}`;
    res += distances.get(key);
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
