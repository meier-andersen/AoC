export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split("");
    element.forEach(char => {
      data.push(parseInt(char))
    })
  });
  return data;
};
