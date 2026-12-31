import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const root = new URL("../web-release/daily/", import.meta.url);
const read = (name) => readFileSync(new URL(name, root));
const json = (name) => JSON.parse(read(name + ".json"));
const valid = (str) =>
  typeof str === "string" && !!str.trim() && !/[<>&"]/.test(str);
const bounded = (n, a, b) => Number.isFinite(n) && n >= a && n <= b;
function list(a, n) {
  return Array.isArray(a) && a.length === n;
}
const texts = (a, n) =>
  list(a, n) &&
  a.every(valid) &&
  new Set(a.map((x) => x.trim().toLowerCase())).size === n;
function dimensions(b) {
  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8 ")
    return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383];
  if (kind === "VP8L") {
    const x = b.readUInt32LE(21);
    return [1 + (x & 16383), 1 + ((x >>> 14) & 16383)];
  }
  if (kind === "VP8X") {
    assert.equal(b[20] & 2, 0, "Animated WebP");
    return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  }
  throw Error("Unknown WebP");
}
const { days, reserve } = json("calendar");
assert.equal(days["2027-01-01"], "train");
assert.ok(Array.isArray(reserve) && reserve.length);
for (const day of Object.keys(days)) {
  assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(day).toISOString().slice(0, 10), day);
  assert.ok(day >= "2027-01-01");
  if (day > "2027-01-01") assert.equal(days[day], day);
}
const names = [...Object.values(days), ...reserve];
assert.equal(new Set(names).size, names.length, "Dərs təkrarlandı");
const titles = new Set();
for (const name of names) {
  assert.match(name, /^[a-z0-9_-]+$/);
  const {
    title,
    photo,
    alt,
    intro,
    unit,
    target,
    q,
    pairs,
    order,
    num,
    hints,
  } = json(name);
  assert.ok(
    [title, alt, intro, unit].every(valid) &&
      title.length <= 34 &&
      unit.length <= 12,
    name,
  );
  assert(!titles.has(title.toLowerCase()), name + " title");
  titles.add(title.toLowerCase());
  assert.equal(photo, name + ".webp");
  const data = read(photo);
  assert.equal(data.toString("ascii", 0, 4), "RIFF");
  assert.equal(data.toString("ascii", 8, 12), "WEBP");
  assert.equal(data.readUInt32LE(4) + 8, data.length);
  const [w, h] = dimensions(data);
  assert.ok(
    w >= 900 && Math.abs(w / h - 1.5) < 0.02,
    name + " expected 3:2 WebP",
  );
  assert.ok(
    list(target, 5) &&
      bounded(target[0], 0, 100) &&
      bounded(target[1], 0, 100) &&
      bounded(target[2], 4, 13) &&
      target.slice(3).every(valid),
    name + " target",
  );
  assert.ok(
    list(q, 4) &&
      valid(q[0]) &&
      texts(q[1], 4) &&
      [0, 1, 2, 3].includes(q[2]) &&
      valid(q[3]),
    name + " q",
  );
  assert.ok(
    list(pairs, 3) &&
      pairs.every((p) => list(p, 2) && p.every(valid)) &&
      [0, 1].every((i) =>
        texts(
          pairs.map((p) => p[i]),
          3,
        ),
      ),
    name + " pairs",
  );
  assert.ok(
    list(order, 3) &&
      valid(order[0]) &&
      [4, 5].some((n) => texts(order[1], n)) &&
      valid(order[2]),
    name + " order",
  );
  assert.ok(
    list(num, 4) &&
      [num[0], num[1], num[3]].every(valid) &&
      Number.isInteger(num[2]) &&
      bounded(num[2], 0, 20),
    name + " num",
  );
  assert.ok(
    list(hints, 5) &&
      hints.every((p) => list(p, 2) && p.every(valid)) &&
      texts(
        hints.map((x) => x[0]),
        5,
      ),
    name + " hints",
  );
}
console.log(
  names.length +
    " dərs, " +
    names.length * 5 +
    " dayanacaq və " +
    names.length * 5 +
    " danışıq ipucusu yoxlanıldı.",
);
