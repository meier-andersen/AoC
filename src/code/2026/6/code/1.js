export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = input => {
  const nodeMap = new Map(input.map(x => [x.id, x]));
  const corners = findCorners(input);
  const distance = Math.sqrt(input.length) - 1;
  const distances = corners.map(cornerId => calcDistances(cornerId, nodeMap));

  return input.find(node => distances.every(dist => dist.get(node.id) === distance)).id;
}

const findCorners = input => {
  return input.filter(x => x.connections.length === 2).map(x => x.id);
};

const calcDistances = (startId, nodeMap) => {
  const distances = new Map();
  const queue = [startId];

  distances.set(startId, 0);

  let index = 0;
  while (index < queue.length) {
    const currId = queue[index++];
    const curr = nodeMap.get(currId);
    const currDist = distances.get(currId);

    for (const connection of curr.connections) {
      if (distances.has(connection.id))
        continue;

      distances.set(connection.id, currDist + 1);
      queue.push(connection.id);
    }
  }

  return distances;
};