export const run = (input) => {
  const location = calcLocation(input);
  return calcResult(location);
};

const calcResult = location => {
  const diagonalSteps = location.c;
  const remainingVertical = Math.max(0, location.r - diagonalSteps * 0.5);

  return diagonalSteps + remainingVertical;
};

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
      case "nw":
        r -= 0.5;
        c--;
        break;
      case "sw":
        r += 0.5;
        c--;
        break;
    }
  });

  return {r: Math.abs(r), c: Math.abs(c)};
};