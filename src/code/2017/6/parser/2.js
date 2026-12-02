export const parse = (input) => {
  let data = [];
  input.forEach((element) => {
    element = element.split("\t");
    data = element.map(x => parseInt(x));
  });
  return data;
};
