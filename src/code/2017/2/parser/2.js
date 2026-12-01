export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split("\t");
    data.push(element.map(x => parseInt(x)));
  });
  return data;
};
