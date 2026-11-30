export const parse = (input) => {
  const data = {
    map: [],
    locations: []
  }

  let row = 0;
  input.forEach((element) => {
    element = element.split("");

    let col = 0;
    element.forEach(elem => {
      if(parseInt(elem) || elem === "0") 
        data.locations.push({val: parseInt(elem), row: row, col: col})
      col++;
    })
    data.map.push(element);
    row++;
  });

  data.locations.sort((a,b) => a.val - b.val);
  return data;
};
