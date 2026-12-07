export const run = (input) => {
  return runSimulation(input);
};


const runSimulation = input => {

  while(true) 
  {
    const shovel = input.find(x => x.id === "BH");
    if(isReady(shovel)) 
      return `${shovel.x},${shovel.y}`;

    tryPopulate(input);
  }
}

const tryPopulate = input => {
  input.forEach(opr => {
    if(isReady(opr))
      return;

    if(opr.opr === "from")
      tryPopulateFrom(input, opr);
    else 
      tryPopulateBetween(input, opr);
  });
}

const tryPopulateFrom  = (input, opr) => {
  const match = input.find(x => x.id === opr.offsetId);
  if(!match)
    return;
  if(!isReady(match))
    return;

  opr.x = match.x + opr.offsetX;
  opr.y = match.y + opr.offsetY;

}

const tryPopulateBetween = (input, opr) => {
  const match1 = input.find(x => x.id === opr.offset1);
  const match2 = input.find(x => x.id === opr.offset2);

  if(!match1 || !match2)
    return;

  if(!isReady(match1) || !isReady(match2))
    return;
  opr.x = match1.x - ((match1.x - match2.x) / 2)
  opr.y = match1.y - ((match1.y - match2.y) / 2)
}

const isReady = opr => {
  return opr.x !== null & opr.y !== null;
}