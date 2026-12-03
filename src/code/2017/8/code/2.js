export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = operations => {
  const registers = getRegisters(operations);
  let res = 0;
  operations.forEach(opr => {
    if(meetsConditions(opr, registers)) {
      const register = registers.find(x => x.reg === opr.reg);
      if(opr.opr === "inc") 
        register.val += opr.amount;
      else 
        register.val -= opr.amount;
    }

    const newHighest = getHighestRegister(registers);
    if(newHighest > res) 
      res = newHighest;
  });
  
  return res;
}

const meetsConditions = (opr, registers) => {
  const regVal = registers.find(x => x.reg === opr.ifReg).val;
  switch(opr.ifOpr) {
    case ">": 
      return regVal > opr.ifVal;
    case ">=": 
      return regVal >= opr.ifVal;
    case "<": 
      return regVal < opr.ifVal;
    case "<=":
      return regVal <= opr.ifVal; 
    case "==": 
      return regVal == opr.ifVal;
    case "!=": 
      return regVal != opr.ifVal;
  }
}

const getRegisters = operations => {
const registers = [];

  operations.forEach(opr => {
    if(!registers.find(x => x.reg === opr.reg))
      registers.push({reg: opr.reg, val: 0});
  })
  return registers;
}

const getHighestRegister = registers => {
  let highest = 0;

  registers.forEach(reg => {
    if(reg.val > highest)
      highest = reg.val;
  })
  return highest;
}