export const run = (input) => {
  let score = 0;
  input.forEach(line => {
     score += runSingleLine(line);
  })
  return score;
};

const runSingleLine = line => {
  for(let size = 1; size < line.length; size++) {
    if(trySize(line, size)) {
      return size;
    }
    
  }

  return line.length;
}

const trySize = (line, size) => {
  for(let startIndex = 0; startIndex < size; startIndex++) {
      let groupChar;
      for(let char = startIndex; char < line.length; char += size) {
        const curr = line[char];
        if(curr !== "?") {
          if(!groupChar) 
            groupChar = curr;
          else if(curr !== groupChar)
            return false;
        }
      }
    }

    return true;
}