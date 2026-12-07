export const parse = (input) => {
  const data = new Map();

  const getNode = id => {
    if (!data.has(id))
      data.set(id, new Set());

    return data.get(id);
  };

  input.forEach(element => {
    if (!element.trim())
      return;

    const [fromRaw, toRaw] = element.split("-");

    const from = fromRaw.trim();
    const to = toRaw.split(",")
      .map(x => x.trim())
      .filter(x => x.length > 0);

    const fromConnections = getNode(from);

    to.forEach(id => {
      if (id === from)
        return;

      fromConnections.add(id);
      getNode(id).add(from);
    });
  });

  return [...data.entries()]
    .map(([id, connections]) => ({
      id,
      connections: [...connections].map(id => ({
        id,
        dist: 1
      }))
    }))
    .sort((a, b) => a.connections.length - b.connections.length);
};