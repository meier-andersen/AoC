export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split(" is ");
    const obj = {
      id: element[0],
      x: null,
      y: null
    }

    if(element[1].includes("at")) {
      element[1] = element[1].replace("at ", "").split(",")
      obj.opr = "at";
      obj.x = parseInt(element[1][0]);
      obj.y = parseInt(element[1][1]);
    }
    else if(element[1].includes("from")) {
      element[1] = element[1].split(" from ");
      obj.opr = "from";
      obj.offsetId = element[1][1];

      element[1] = element[1][0].split(",").map(x => parseInt(x))
      obj.offsetX = element[1][0];
      obj.offsetY = element[1][1];
    }
    else if(element[1].includes("between")) {
      obj.opr = "between";
      element[1] = element[1].replace("between ", "").split(" and ");
      obj.offset1 = element[1][0];
      obj.offset2 = element[1][1];
    }

    data.push(obj);
  });
  return data;
};
