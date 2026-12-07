export const run = (input) => {
  return runSimulation(input);
};

const runSimulation = input => {
  const ids = new Set();

  for (const opr of input) {
    ids.add(opr.id);

    if (opr.opr === "from")
      ids.add(opr.offsetId);

    if (opr.opr === "between") {
      ids.add(opr.offset1);
      ids.add(opr.offset2);
    }
  }

  ids.delete("X");
  ids.add("X");

  const index = new Map([...ids].map((id, i) => [id, i]));
  const n = ids.size;

  const matrix = input.map(opr => {
    const row = new Float64Array(n + 2);
    const i = index.get(opr.id);

    switch (opr.opr) {
      case "at":
        row[i] = 1;
        row[n] = opr.x;
        row[n + 1] = opr.y;
        break;

      case "from":
        row[i] += 1;
        row[index.get(opr.offsetId)] -= 1;
        row[n] = opr.offsetX;
        row[n + 1] = opr.offsetY;
        break;

      case "between":
        row[i] += 2;
        row[index.get(opr.offset1)] -= 1;
        row[index.get(opr.offset2)] -= 1;
        break;
    }

    return row;
  });

  return solveMatrix(matrix, n);
};

const solveMatrix = (matrix, n) => {
  const epsilon = 0.0000000001;
  let pivotRow = 0;

  for (let col = 0; col < n && pivotRow < matrix.length; col++) {
    let best = pivotRow;

    for (let r = pivotRow + 1; r < matrix.length; r++) {
      if (Math.abs(matrix[r][col]) > Math.abs(matrix[best][col]))
        best = r;
    }

    if (Math.abs(matrix[best][col]) < epsilon)
      continue;

    [matrix[pivotRow], matrix[best]] =
      [matrix[best], matrix[pivotRow]];

    const pivot = matrix[pivotRow];

    if (col === n - 1) {
      const x = Math.round(pivot[n] / pivot[col]);
      const y = Math.round(pivot[n + 1] / pivot[col]);

      return `${x},${y}`;
    }

    for (let r = pivotRow + 1; r < matrix.length; r++) {
      const row = matrix[r];

      if (Math.abs(row[col]) < epsilon) {
        row[col] = 0;
        continue;
      }

      const factor = row[col] / pivot[col];

      row[col] = 0;

      for (let c = col + 1; c < n + 2; c++) {
        row[c] -= factor * pivot[c];
      }
    }

    pivotRow++;
  }

  return ''
};