export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split("-");
    const from = parseInt(element[0]);
    const to = element[1].split(",").map(x => parseInt(x));

    const fromMatch =  data.find(x => x.id === from); 
    if(fromMatch) {
      to.forEach(elem => {
        fromMatch.connections.push({id: elem, dist: 1})
      })
    }
    else {
      const obj = {id: from, connections: []};
      to.forEach(elem => {
        obj.connections.push({id: elem, dist: 1})
      })
      data.push(obj)
    }

    to.forEach(elem => {
      const elemMatch =  data.find(x => x.id === elem);
      if(elemMatch) {
        elemMatch.connections.push({id: from, dist: 1})
      }
      else 
        data.push({id: elem, connections: [{id: from, dist: 1}]})
    })
  });

  data.sort((a,b) => a.connections.length - b.connections.length)
  return data;
};
