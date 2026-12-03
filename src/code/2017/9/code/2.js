export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = data => {
  let score = 0;

  let currDepth = 0;
  let isInJunk = false;
  let isInExcMode = false;
  data.forEach(char => {
    if(isInExcMode) {
      isInExcMode = false;
      return;
    }

    if(char === "!") {
      isInExcMode = true;
      return;
    }
    if(isInJunk) {
      if(char === ">")
        isInJunk = false;
      else 
        score++;
      return;
    }

    if(char === "{")
      currDepth++;
    else if(char === "}") {
      currDepth--;
    }
    else if(char === "<")
      isInJunk = true;
  });

  return score;
}