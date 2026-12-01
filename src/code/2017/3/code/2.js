export const run = (input) => {
  const target = Number(input);
  const grid = new Map();

  grid.set("0,0", 1);

  let i = 2;

  while (true) {
    const pos = getPosition(i);
    const value = getNeighbourSum(pos, grid);

    if (value > target)
      return value;

    grid.set(`${pos.x},${pos.y}`, value);

    i++;
  }
};

const getNeighbourSum = (pos, grid) => {
  let sum = 0;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      if (x === 0 && y === 0)
        continue;

      sum += grid.get(`${pos.x + x},${pos.y + y}`) ?? 0;
    }
  }

  return sum;
};

const getPosition = (n) => {
  const ring = Math.ceil((Math.sqrt(n) - 1) / 2);
  const max = Math.pow(ring * 2 + 1, 2);
  const side = ring * 2;
  const offset = max - n;

  // Down
  if (offset < side)
    return { x: ring - offset, y: ring };

  // Left
  if (offset < side * 2)
    return { x: -ring, y: ring - (offset - side) };

  // Up
  if (offset < side * 3)
    return { x: -ring + (offset - side * 2), y: -ring };

  // Right
  return { x: ring, y: -ring + (offset - side * 3) };
};