export const parse = (input) => {
  return input.map(element => {
    const [ins, x, y] = element.trim().split(/\s+/);

    return { ins, x, y };
  });
};