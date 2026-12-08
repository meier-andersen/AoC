export const run = (input) => {
  return calcLocation(input);
};

const calcResult = ({r, c}) => {
  return c + Math.max(0, r - c / 2);
};

const calcLocation = input => {
  let r = 0;
  let c = 0;
  let maxDistance = 0;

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

    const distance = calcResult({
      r: Math.abs(r),
      c: Math.abs(c)
    });

    maxDistance = Math.max(maxDistance, distance);
  });

  return maxDistance;
};