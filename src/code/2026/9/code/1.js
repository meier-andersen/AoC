export const run = (input) => {
  buildMap(input);
  return calcScore(input);
};

const calcScore = map => {
  let score = 0;

  for(let r = 0; r < map.length; r++) {
    for(let c = 0; c < map[0].length; c++) {
      const curr = map[r][c];

      if(curr === "." || curr === "#")
        continue;

      score += baseFactor[curr] * (1 + r + (c * 1000));
    }
  }

  return score;
}

const baseFactor = {
  "|": 2,
  "-": 3,
  "F": 5,
  "7": 7,
  "L": 11,
  "J": 13
}

const buildMap = map => {
  let changes = true;

  const length = map.length;
  const height = map[0].length;

  map[0][0] = "F";
  map[0][height-1] = "7";
  map[length-1][0] = "L";
  map[length-1][height-1] = "J";

  while(changes) {
    changes = false;

    for(let r = 0; r < length; r++) {
      for(let c = 0; c < height; c++) {
        if(map[r][c] !== ".")
          continue;

        const up = r > 0 ? map[r-1][c] : "#"; 
        const down = r < height - 1 ? map[r+1][c] : "#";
        const left = c > 0 ? map[r][c-1] : "#";
        const right = c < length - 1 ? map[r][c+1] : "#";

        if(canSetF(up, down, left, right)) {
          changes = true;
          map[r][c] = "F";
        }
        else if(canSet7(up, down, left, right)) {
          changes = true;
          map[r][c] = "7";
        }
        else if(canSetdash(up, down, left, right)) {
          changes = true;
          map[r][c] = "-";
        }
        else if(canSetL(up, down, left, right)) {
          changes = true;
          map[r][c] = "L";
        }
        else if(canSetJ(up, down, left, right)) {
          changes = true;
          map[r][c] = "J";
        }
        else if(canSetdash2(up, down, left, right)) {
          changes = true;
          map[r][c] = "|";
        }
      }
    }
  }
}

const canSetF = (up, down, left, right) => {
  return (isUpBlocked(up) && isLeftBlocked(left)) || (isDownOk(down) && isRightOk(right));
}

const canSet7 = (up, down, left, right) => {
  return (isUpBlocked(up) && isRightBlocked(right)) || (isDownOk(down) && isLeftOk(left));
}

const canSetdash = (up, down, left, right) => {
  return (isUpBlocked(up) && isDownBlocked(down)) || (isLeftOk(left) && isRightOk(right));
}

const canSetL = (up, down, left, right) => {
  return (isDownBlocked(down) && isLeftBlocked(left)) || (isUpOk(up) && isRightOk(right));
}

const canSetJ = (up, down, left, right) => {
  return (isDownBlocked(down) && isRightBlocked(right)) || (isUpOk(up) && isLeftOk(left));
}

const canSetdash2 = (up, down, left, right) => {
  return (isLeftBlocked(left) && isRightBlocked(right)) || (isUpOk(up) && isDownOk(down));
}

const isLeftBlocked = l => {
  return ["#", "J", "7", "|"].includes(l);
}

const isLeftOk = l => {
  return ["L", "F", "-"].includes(l);
}

const isRightBlocked = r => {
  return ["#", "L", "F", "|"].includes(r);
}

const isRightOk = r => {
  return ["J", "7", "-"].includes(r);
}

const isUpBlocked = u => {
  return [ "#", "L", "J", "-"].includes(u);
}

const isUpOk = u => {
  return ["F", "7", "|"].includes(u); 
}

const isDownBlocked = d => {
  return ["#", "F", "7", "-"].includes(d);
}

const isDownOk = d => {
  return ["J", "L", "|"].includes(d); 
}

const printMap = map => {
  console.log("------------------------");
  map.forEach(line => {
    console.log(line.join(""));
  })
}