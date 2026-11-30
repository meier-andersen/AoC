export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = (instructions) => {
  const regs = {
    a: 12,
    b: 0,
    c: 0,
    d: 0
  };

  let step = 0;

  while (step >= 0 && step < instructions.length) {
    if (step === 4 && regs.b > 0 && regs.d > 0 && instructions.slice(4, 10).map(i => i.ins).join(" ") === "cpy inc dec jnz dec jnz") {
      regs.a += regs.b * regs.d;
      regs.c = 0;
      regs.d = 0;

      step += 6;
      continue;
    }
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

      case "tgl":
        tgl(curr, regs, instructions, step);
        break;
    }

    step++;
  }

  return regs.a;
};

const isRegister = (value, regs) => {
  return Object.hasOwn(regs, value);
};

const getValue = (value, regs) => {
  return isRegister(value, regs)
    ? regs[value]
    : Number(value);
};

const inc = (curr, regs) => {
  if (isRegister(curr.x, regs))
    regs[curr.x]++;
};

const dec = (curr, regs) => {
  if (isRegister(curr.x, regs))
    regs[curr.x]--;
};

const cpy = (curr, regs) => {
  if (isRegister(curr.y, regs))
    regs[curr.y] = getValue(curr.x, regs);
};

const jnz = (curr, regs, step) => {
  if (getValue(curr.x, regs) === 0)
    return step;

  return step + getValue(curr.y, regs) - 1;
};

const tgl = (curr, regs, instructions, step) => {
  const target = step + getValue(curr.x, regs);

  if (target < 0 || target >= instructions.length)
    return;

  const targetIns = instructions[target];

  if (targetIns.y === undefined)
    targetIns.ins = targetIns.ins === "inc" ? "dec" : "inc";
  else
    targetIns.ins = targetIns.ins === "jnz" ? "cpy" : "jnz";
};