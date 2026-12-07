export const parse = (input) => {
  const data = [];
  input.forEach((element) => {
    element = element.replaceAll("[", "").replaceAll("]", "").split(" ")

    element.forEach(opr => {
      const org = opr;
      if(opr === "oct" || opr === "bksp") 
        data.push({ opr, org });
      else if(opr.includes("*")) {
        opr = opr.replace("*", "");
        data.push({opr: "mult", val: parseInt(opr), org})
      }
      else if(opr.includes("/")) {
        opr = opr.replace("/", "");
        data.push({opr: "div", val: parseInt(opr), org})
      }
      else if(opr.includes("->")) {
        opr = opr.split("->");
        data.push({opr: "cha", from: parseInt(opr[0]), to: parseInt(opr[1]), org})
      }
      else 
        data.push({opr: "app", val: parseInt(opr), org});
      
    })
  });
  return data;
};
