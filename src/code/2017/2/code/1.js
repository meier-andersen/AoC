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
  let lowest = row[0];
  let highest =row[0];

  row.forEach(char => {
    if(char < lowest)
      lowest = char;
    if(char > highest)
      highest = char;
  });


  return highest-lowest;
}