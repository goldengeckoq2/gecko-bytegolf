const f = require("fs");
const n = f.readdirSync("/input")[0];
const b = f.readFileSync("/input/" + n);
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if ((c - 65) >>> 0 < 26 || (c - 97) >>> 0 < 26) b[i] = c ^ 32;
}
f.writeFileSync("/output/" + n.slice(0, -3) + ".out", b);