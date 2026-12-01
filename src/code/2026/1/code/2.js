export const run = (input) => {
  const occurences = findOccurences(input);

  return findRes(occurences);
};

const findOccurences = input => {
  const occurences = [];

  input.forEach(elem => {
    const match = occurences.find(x => x.id === elem);

    if(match)
      match.hits++;
    else {
      occurences.push({id: elem, hits: 1});
    }
  })

  occurences.sort((a, b) => (a.hits - b.hits));
  return occurences;
}

const findRes = occurences => {
  return occurences[0].id * occurences[1].id * occurences[2].id;
}