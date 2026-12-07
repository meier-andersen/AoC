export const run = (input) => {
  const isExample = input.length === 9;

  const anchors = isExample
    ? [
        { id: "1", x: 11, y: 20 },
        { id: "2", x: 10, y: 22 },
        { id: "3", x: 12, y: 20 }
      ]
    : [
        { id: "1", x: 47, y: 30 },
        { id: "2", x: 29, y: 59 },
        { id: "3", x: 56, y: 35 }
      ];

  const targetId = isExample ? "7" : "2026";

  return runSimulation(input, anchors, targetId);
};

const runSimulation = (input, anchors, targetId) => {
  const nodeMap = new Map(input.map(x => [x.id, x]));
  const corners = findCorners(input);
  const side = Math.sqrt(input.length) - 1;

  const cornerA = corners[0];
  const distancesA = calcDistances(cornerA, nodeMap);

  const cornerB = corners.find(id => distancesA.get(id) === side);

  const distancesB = calcDistances(cornerB, nodeMap);

  const getCoordinates = id => {
    const a = distancesA.get(id);
    const b = distancesB.get(id);

    return [
      (a - b + side) / 2,
      (a + b - side) / 2
    ];
  };

  const orientations = [
    ([x, y]) => [x, y],
    ([x, y]) => [-y, x],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, -x],

    ([x, y]) => [-x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [-y, -x]
  ];

  for (const orient of orientations) {
    const [x, y] = orient(
      getCoordinates(anchors[0].id)
    );

    const offsetX = anchors[0].x - x;
    const offsetY = anchors[0].y - y;

    const getPosition = id => {
      const [x, y] = orient(getCoordinates(id));

      return {
        x: x + offsetX,
        y: y + offsetY
      };
    };

    const isMatch = anchors.every(anchor => {
      const pos = getPosition(anchor.id);

      return pos.x === anchor.x && pos.y === anchor.y;
    });

    if (isMatch) {
      const pos = getPosition(targetId);

      return `${pos.x},${pos.y}`;
    }
  }

  return null;
};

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