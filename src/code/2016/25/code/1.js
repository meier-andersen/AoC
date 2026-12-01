export const run = (input) => {
  let a = 1;

  while (true) {
    if (runSimulation(input, a))
      return a;

    a++;
  }
};

const runSimulation = (instructions, a) => {
  const regs = {
    a: a,
    b: 0,
    c: 0,
    d: 0
  };

  const visited = new Set();

  let step = 0;
  let expected = 0;

  while (step >= 0 && step < instructions.length) {
    const curr = instructions[step];

    switch (curr.ins) {
      case "cpy":
        cpy(curr, regs);
      break;
      case "inc":
        inc(curr, regs);
      break;
      case "dec":
        dec(curr, regs);
      break;
      case "jnz":
        step = jnz(curr, regs, step);
      break;
      case "out": {
        const value = getValue(curr.x, regs);

        if (value !== expected)
          return false;

        const state = [
          step,
          regs.a,
          regs.b,
          regs.c,
          regs.d,
          expected
        ].join(",");

        if (visited.has(state))
          return true;

        visited.add(state);

        expected = 1 - expected;
      break;
      }
    }

    step++;
  }

  return false;
};

const getValue = (value, regs) => {
  return Object.hasOwn(regs, value) ? regs[value] : Number(value);
};

const inc = (curr, regs) => {
  regs[curr.x]++;
};

const dec = (curr, regs) => {
  regs[curr.x]--;
};

const cpy = (curr, regs) => {
  regs[curr.y] = getValue(curr.x, regs);
};

const jnz = (curr, regs, step) => {
  if (getValue(curr.x, regs) === 0)
    return step;

  return step + getValue(curr.y, regs) - 1;
};