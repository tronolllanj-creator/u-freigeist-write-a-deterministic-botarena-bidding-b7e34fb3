// Strategy: bid a scarcity-priced margin above cost, shade by seat, and
// pass whenever no whole-number bid exists that is strictly above 3*size.
const fs = require("fs");

const inputName = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + inputName, "utf8").split("\n").filter((l) => l.length > 0);

const n = parseInt(lines[0], 10);
const answers = [];

for (let i = 0; i < n; i++) {
  const parts = lines[1 + i].split(" ").map((x) => parseInt(x, 10));
  const order = parts[0];
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const seat = parts[4];

  const cost = 3 * size;
  const lowest = cost + 1;

  if (size > capacity || ceiling < lowest) {
    answers.push("pass");
    continue;
  }

  const ordersLeft = 31 - order;
  let scarcity = capacity / ordersLeft;
  if (scarcity < 0) scarcity = 0;
  if (scarcity > 3) scarcity = 3;

  let fraction = 0.72 - 0.22 * scarcity;
  if (order >= 26) fraction -= 0.1;
  if (fraction < 0.08) fraction = 0.08;
  if (fraction > 0.75) fraction = 0.75;

  const room = ceiling - lowest;
  let bid = lowest + Math.floor(room * fraction);

  if (seat === 2 && bid > lowest) bid -= 1;

  if (bid < lowest) bid = lowest;
  if (bid > ceiling) bid = ceiling;

  answers.push(String(bid));
}

const outputName = inputName.slice(0, -2) + "out";
fs.writeFileSync("/output/" + outputName, answers.join("\n") + "\n");
