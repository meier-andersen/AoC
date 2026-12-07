export const parse = (input) => {
  let data = [];
  input.forEach((element) => {
    data = data.concat(element.split(""))
  });
  return data;
};
