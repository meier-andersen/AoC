export const run = (input) => {
  return generatePassword(input);
};

const generatePassword = (input) => {
  const start = input.start + 100000000000000 - 1;
  let password = "";

  for (let i = 0; i < input.length; i++) {
    password += getCharAt(input.seed, start + i);
  }

  return password;
}

const getCharAt = (seed, index) => {
  while (index >= seed.length) {
    const relativeIndex = index - seed.length;

    const i = Math.floor((Math.sqrt(8 * relativeIndex + 1) - 1) / 2) + 1;

    const blockStart = (i * (i - 1)) / 2;
    const offset = relativeIndex - blockStart;

    index = 2 * i - 2 - offset;
  }

  return seed[index];
};