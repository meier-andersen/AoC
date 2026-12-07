export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = input => {
  let score = 0;

  let seen = [];

  input.forEach(opr1 => {
    let val = 0;

    val = doAction(val, opr1);
    if(!seen.includes(val))
      seen.push(val);

    input.forEach(opr2 => {
      let val2 = doAction(val, opr2);
      if(!seen.includes(val2))
        seen.push(val2);

      input.forEach(opr3 => {
        let val3 = doAction(val2, opr3);
        if(!seen.includes(val3))
          seen.push(val3);
      });
    });

  });

  seen.forEach(val => {
    score += val;
  })

  return score;
}

const doAction = (val, opr) =>  {
  switch(opr.opr) {
      case "app": return doApp(val, opr);
      case "mult": return doMult(val, opr);
      case "div": return doDiv(val, opr);
      case "cha": return doCha(val, opr);
      case "oct": return doOct(val);
      case "bksp": return doBksp(val);
    }
}

const doApp = (val, opr) => {
  return val === 0 ? opr.val : (val * 10) + opr.val;
}

const doMult = (val, opr) => {
  return val * opr.val;
}

const doDiv = (val, opr) => {
  return Math.floor(val /  opr.val);
}

const doCha = (val, opr) => {
  return parseInt(`${val}`.replaceAll(opr.from, opr.to));
}

const doOct = (val) => {
  return parseInt(val.toString(8));
}

const doBksp = (val) => {
  return Math.floor(val / 10);
}