export const run = (input) => {
  return calcMatches(input);
};

const calcMatches = data => {
  const seen = ["0"];

  let i = 0;
  while(seen.length > i) {
    const curr = seen[i++];
    const matches = data.get(curr);
    matches.forEach(line => {
      if(!seen.includes(line))
        seen.push(line);
    })
  }

  return seen.length;
}