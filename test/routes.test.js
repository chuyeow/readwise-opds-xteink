import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const { rewrites } = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const destinationOf = (source) => rewrites.find((rewrite) => rewrite.source === source)?.destination;

test("the bare domain serves the same menu as /opds, so the reader's URL needs no path", () => {
  assert.equal(destinationOf("/opds"), "/api/opds");
  assert.equal(destinationOf("/"), "/api/opds");
});
