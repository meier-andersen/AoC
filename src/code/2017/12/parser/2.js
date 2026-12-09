export const parse = (input) => {
  const data = new Map();
  input.forEach((element) => {
    element = element.split(" <-> ");
    data.set(element[0], element[1].split(", "))
  });
  return data;
};
