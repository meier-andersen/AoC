const connections = {
  "|": "UD",
  "-": "LR",
  "F": "DR",
  "7": "DL",
  "L": "UR",
  "J": "UL"
};

const buildMap = map => {
  const tiles = [];
  const edges = [];

  const grid = map.map((row, r) => row.map((symbol, c) => {
    if (symbol === "#") return null;

    const tile = {
      id: tiles.length,
      r,
      c,
      symbol,
      edges: []
    };

    tiles.push(tile);
    return tile;
  }));

  const addEdge = (a, b, dirA, dirB) => {
    if (!b) return;

    const id = edges.length;

    edges.push({ a: a.id, b: b.id });

    a.edges.push({ id, dir: dirA });
    b.edges.push({ id, dir: dirB });
  };

  // Opret alle potentielle forbindelser
  for (const tile of tiles) {
    const { r, c } = tile;

    addEdge(tile, grid[r]?.[c + 1], "R", "L");
    addEdge(tile, grid[r + 1]?.[c], "D", "U");
  }

  // null  = ukendt forbindelse
  // true  = aktiv forbindelse
  // false = blokeret forbindelse
  const state = Array(edges.length).fill(null);

  // Registrer allerede kendte symboler
  for (const tile of tiles) {
    if (tile.symbol === ".") continue;

    const dirs = connections[tile.symbol];

    if (!dirs || [...dirs].some(dir =>
      !tile.edges.some(e => e.dir === dir)
    )) {
      throw new Error("Invalid trace");
    }

    for (const { id, dir } of tile.edges) {
      const value = dirs.includes(dir);

      if (state[id] !== null && state[id] !== value) {
        throw new Error("Conflicting traces");
      }

      state[id] = value;
    }
  }

  const solve = state => {
    let changes = true;

    while (changes) {
      changes = false;

      // Regel 1: Alle felter skal have præcis
      // to aktive forbindelser
      for (const tile of tiles) {
        const connected = tile.edges.filter(
          e => state[e.id] === true
        );

        const unknown = tile.edges.filter(
          e => state[e.id] === null
        );

        if (connected.length > 2 ||
            connected.length + unknown.length < 2) {
          return null;
        }

        if (connected.length === 2 ||
            connected.length + unknown.length === 2) {

          for (const { id } of unknown) {
            state[id] = connected.length !== 2;
            changes = true;
          }
        }
      }

      // Regel 2: Find sammenhængende grupper
      // ved hjælp af Union-Find
      const parent = tiles.map(t => t.id);
      const size = tiles.map(() => 1);

      const find = x => {
        while (parent[x] !== x) {
          parent[x] = parent[parent[x]];
          x = parent[x];
        }

        return x;
      };

      for (let i = 0; i < edges.length; i++) {
        if (state[i] !== true) continue;

        const { a, b } = edges[i];

        let rootA = find(a);
        let rootB = find(b);

        // Vi har fundet en lukket løkke
        if (rootA === rootB) {
          if (size[rootA] !== tiles.length) {
            return null;
          }

          continue;
        }

        // Sammenlæg de to grupper
        if (size[rootA] < size[rootB]) {
          [rootA, rootB] = [rootB, rootA];
        }

        parent[rootB] = rootA;
        size[rootA] += size[rootB];
      }

      // Bloker forbindelser, der vil skabe
      // en isoleret løkke
      for (let i = 0; i < edges.length; i++) {
        if (state[i] !== null) continue;

        const { a, b } = edges[i];
        const root = find(a);

        if (root === find(b) &&
            size[root] < tiles.length) {

          state[i] = false;
          changes = true;
        }
      }
    }

    // Regel 3: Backtracking, hvis vi sidder fast
    const id = state.indexOf(null);

    if (id === -1) return state;

    const attempt = [...state];
    attempt[id] = true;

    const result = solve(attempt);

    if (result !== null) return result;

    state[id] = false;

    return solve(state);
  };

  const result = solve(state);

  if (result === null) {
    throw new Error("No solution found");
  }

  // Konverter forbindelserne tilbage til symboler
  for (const tile of tiles) {
    const dirs = tile.edges
      .filter(e => result[e.id])
      .map(e => e.dir);

    map[tile.r][tile.c] = Object.keys(connections)
      .find(symbol =>
        [...connections[symbol]].every(
          dir => dirs.includes(dir)
        )
      );
  }
};