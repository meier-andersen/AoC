export const run = (input) => {
  const string = generateSeed(input.seed, input.start, input.length);
  return getPassword(string, input.start, input.length);
};

const generateSeed = (seed, start, length) => {
  let string = seed;
  const goal = start + length;

  let i = 0;
  while(string.length < goal) 
  {
    i++;

    let subStr = string.substring(i - 1, i*2-1).split("").reverse().join("");
    string += subStr;
  }
  
  return string;
}

const getPassword = (string, start, length) => {
  return string.substring(start-1, start+length-1);
}