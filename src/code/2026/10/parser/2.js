export const parse = (input) => {
  const data = [];

  let region = getNewRegion();
  let r = 0;
  input.forEach((element) => {
    //data.push(element);
    element.split("").forEach((char, c) => {
      if(char === "S") {
        region.shelters.add(buildKey(r, c));
        region.paths.add(buildKey(r, c));
      }
      else if(char === "@") {
        region.bots.push({r, c})
        region.paths.add(buildKey(r, c));
      }
      else if(char === ".")
        region.paths.add(buildKey(r, c));
    });

    if(!element) {
      data.push(region);
      region = getNewRegion();
      r = 0;
    }

    r++;
  });
  data.push(region);
  return data;
};

const getNewRegion = () => {
  return {
    bots: [],
    shelters: new Set(),
    paths: new Set()
  }
}

const buildKey = (r, c) => {
  return `${r},${c}`;
}