export const run = (input) => {
  const pos = getPosition(Number(input));

  return Math.abs(pos.x) + Math.abs(pos.y);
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