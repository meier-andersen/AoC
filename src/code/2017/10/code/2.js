export const run = (input) => {
  const lengths = [...input, 17, 31, 73, 47, 23];

  const list = buildList();
  runSimulation(list, lengths);

  return buildHash(list);
};

const runSimulation = (list, input) => {
  let currPos = 0;
  let skipSize = 0;

  for (let round = 0; round < 64; round++) {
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
};

const buildHash = list => {
  const denseHash = [];

  for (let i = 0; i < list.length; i += 16) {
    const block = list.slice(i, i + 16);
    const value = block.reduce((a, b) => a ^ b);

    denseHash.push(value);
  }

  return denseHash.map(x => x.toString(16).padStart(2, "0")).join("");
};

const buildList = () => {
  const list = [];

  for (let i = 0; i < 256; i++) {
    list.push(i);
  }

  return list;
};