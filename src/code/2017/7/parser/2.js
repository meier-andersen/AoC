export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.split(" -> ");
    element[0] = element[0].replace("(", "").replace(")", "").split(" ");

    const obj = {
      name: element[0][0],
      weight: parseInt(element[0][1])
    }

    if(element[1]) {
      obj.holds = element[1].replaceAll(",", "").split(" ");
    }
    data.push(obj);
  });
  return data;
};
