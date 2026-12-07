export const run = (input) => {
  const location = calcLocation(input); 
  console.log(location)
  return calcResult(location);
};

const calcResult = location => {
  let steps = 0;
  const smallest = location.r > location.c ? location.c : location.r;
  steps += smallest;
  location.r -= smallest;
  location.c -= smallest;

  steps += location.r + location.c;

  return steps;
}

const calcLocation = input => {
  let r = 0;
  let c = 0;

  input.forEach(move => {
    switch(move) {
      case "n": 
        r--;
      break;
      case "s":
        r++;
      break;
      case "ne":
        r -= 0.5;
        c++;
      break;
      case "se": 
        r += 0.5;
        c++;
      break;
      case "ne":
        r -= 0.5;
        c--;
      break;
      case "se": 
        r += 0.5;
        c--;
      break;
    }
  })

  return {r: Math.abs(r), c: Math.abs(c)};
}