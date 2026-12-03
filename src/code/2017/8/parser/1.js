export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split(" ");
    data.push({
      reg: element[0],
      opr: element[1],
      amount: parseInt(element[2]),
      ifReg: element[4],
      ifOpr: element[5],
      ifVal: parseInt(element[6])
    })
  });
  return data;
};
