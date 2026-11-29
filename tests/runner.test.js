const test = require("node:test");
const assert = require("node:assert/strict");

test("hosted runner exposes a supported Node runtime", () => {
  const major = Number(process.versions.node.split(".")[0]);
  assert.ok(major >= 20, `Expected Node >=20, received ${process.versions.node}`);
});

test("runner platform metadata is available", () => {
  assert.ok(process.platform);
  assert.ok(process.arch);
});
