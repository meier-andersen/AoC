export const run = (input) => {
  const seen = runSimulation(input);
  return calcScore(seen);
};

const runSimulation = input => {
  const seen = [];
  let queue = [0];

  while(queue.length > 0) {
    const curr = queue.shift();

    input.forEach(opr => {
      const newScore = doAction(curr, opr);
      if(newScore > 9999)
        return;
      if(seen.includes(newScore))
        return;
      if(queue.includes(newScore))
        return;

      seen.push(newScore);
      queue.push(newScore);
    });
  }

  return seen;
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

const calcScore = (seen) => {
  let score = 0;
  seen.forEach(val => {
    score += val;
  })
  return score;
}