export const parse = (input) => {
  return {
    seed: input[0].replace("Seed: ", ""),
    start: parseInt(input[1].replace("Password start: ", "")),
    length: parseInt(input[2].replace("Password length: ", "")),
  }
};
