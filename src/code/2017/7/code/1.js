export const run = (input) => {
  return findMatch(input);
};

const findMatch = (programs) => {
  for(let i = 0; i < programs.length; i++) {
    const curr = programs[i];
    if(!curr.holds) 
      continue;

    const match = programs.find(x => x.holds?.includes(curr.name));
    if(!match)
      return curr.name;
  }
  
  return "";
}