export const run = (input) => {
  return calcMatches(input);
};

const calcMatches = data => {
  const seen = [];
  let groups = 0;
  let i = 0;

  for (const key of data.keys()) {
    if(!seen.includes(key)) {
      seen.push(key);
      groups++;
    }

    while(seen.length > i) {
      const curr = seen[i++];
      const matches = data.get(curr);
      matches.forEach(line => {
        if(!seen.includes(line))
          seen.push(line);
      })
    }
  }

  return groups;
}