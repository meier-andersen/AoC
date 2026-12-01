export const run = (input) => {
  return calcSum(input);
};

const calcSum = rows => {
  let sum = 0;

  rows.forEach(row => {
    sum += calcSingleRow(row);
  })

  return sum;
}

const calcSingleRow = row => {
  for(let f = 0; f < row.length; f++) {
    for(let s = f + 1; s < row.length; s++) {
      const first = row[f];
      const second = row[s];
      if(first % second === 0) 
          return first / second;
      if(second % first === 0)
          return second / first;
      
    }
  }

  return -1;
}