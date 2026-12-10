export const run = (input) => {
  let score = 1;

  input.forEach((region, i) => {
    const result = calcRegion(region);
    score *= result;
  });

  return score;
};

const directions = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];

const calcRegion = (region) => {
  const cells = [...region.paths];
  const ids = new Map(cells.map((key, i) => [key, i]));

  const moves = cells.map(key => {
    const [r, c] = key.split(",").map(Number);

    return directions.map(([dr, dc]) =>
      ids.get(`${r + dr},${c + dc}`) ?? ids.get(key)
    );
  });

  const distances = new Int32Array(cells.length).fill(-1);
  const bfs = [];

  for (const shelter of region.shelters) {
    const id = ids.get(shelter);

    if (id !== undefined && distances[id] === -1) {
      distances[id] = 0;
      bfs.push(id);
    }
  }

  for (let head = 0; head < bfs.length; head++) {
    const id = bfs[head];

    for (const next of moves[id]) {
      if (distances[next] !== -1) continue;

      distances[next] = distances[id] + 1;
      bfs.push(next);
    }
  }

  const start = region.bots.map(bot => ids.get(`${bot.r},${bot.c}`));

  const heuristic = positions => {
    let max = 0;

    for (const pos of positions) {
      const d = distances[pos];
      if (d < 0) return Infinity;
      if (d > max) max = d;
    }

    return max;
  };

  const startH = heuristic(start);
  if (!Number.isFinite(startH)) return -1;
  if (startH === 0) return 0;

  // Min-heap, ordered by g + h.
  const heap = [];

  const push = node => {
    heap.push(node);

    let i = heap.length - 1;

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (heap[parent].f <= node.f) break;

      heap[i] = heap[parent];
      i = parent;
    }

    heap[i] = node;
  };

  const pop = () => {
    const result = heap[0];
    const last = heap.pop();

    if (heap.length === 0) return result;

    let i = 0;

    while (true) {
      const left = i * 2 + 1;
      const right = left + 1;

      if (left >= heap.length) break;

      let child = left;

      if (
        right < heap.length &&
        heap[right].f < heap[left].f
      ) {
        child = right;
      }

      if (last.f <= heap[child].f) break;

      heap[i] = heap[child];
      i = child;
    }

    heap[i] = last;
    return result;
  };

  const best = new Map();
  const startKey = start.join(",");

  best.set(startKey, 0);
  push({ positions: start, key: startKey, g: 0, f: startH });

  while (heap.length > 0) {
    const curr = pop();

    if (best.get(curr.key) !== curr.g) continue;

    if (heuristic(curr.positions) === 0) {
      return curr.g;
    }

    for (let direction = 0; direction < 4; direction++) {
      const next = curr.positions.map(pos => moves[pos][direction]);

      const key = next.join(",");

      if (key === curr.key) continue;

      const g = curr.g + 1;

      if (g >= (best.get(key) ?? Infinity)) continue;

      const h = heuristic(next);
      if (!Number.isFinite(h)) continue;

      best.set(key, g);

      push({ positions: next, key, g, f: g + h });
    }
  }

  return -1;
};