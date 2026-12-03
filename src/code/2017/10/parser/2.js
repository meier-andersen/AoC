export const parse = (input) => {
  return input[0].split("").map(x => x.charCodeAt(0));
};