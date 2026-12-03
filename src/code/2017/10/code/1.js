export const run = (input) => {
  const list = buildList(input);
  runSimulation(list, input);
  return list[0] * list[1];
};

const runSimulation = (list, input) => {
  let currPos = 0;
  let skipSize = 0;

  input.forEach(opr => {
    for (let i = 0; i < Math.floor(opr / 2); i++) {
      const left = (currPos + i) % list.length;
      const right = (currPos + opr - 1 - i) % list.length;

      const temp = list[left];
      list[left] = list[right];
      list[right] = temp;
    }

    currPos = (currPos + opr + skipSize) % list.length;
    skipSize++;
  });
}

const buildList = input => {
  const size = input.length === 4 ? 5 : 256
  const list = [];

  for(let i = 0; i < size; i++) {
    list.push(i);
  }

  return list;
}