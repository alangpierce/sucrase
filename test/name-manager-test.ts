import * as assert from "assert";

import NameManager from "../src/NameManager";
import {parse} from "../src/parser";

function makeNameManager(code: string): NameManager {
  const file = parse(code, false, true, false);
  return new NameManager(code, file.tokens);
}

describe("NameManager", () => {
  it("claims a sequence of suffixed names", () => {
    const nameManager = makeNameManager("const x = 1;");
    assert.strictEqual(nameManager.claimFreeName("x"), "x2");
    assert.strictEqual(nameManager.claimFreeName("x"), "x3");
    assert.strictEqual(nameManager.claimFreeName("x"), "x4");
  });

  it("keeps findFreeName idempotent until the name is claimed", () => {
    const nameManager = makeNameManager("const x = 1, x2 = 2;");
    assert.strictEqual(nameManager.findFreeName("x"), "x3");
    assert.strictEqual(nameManager.findFreeName("x"), "x3");
    assert.strictEqual(nameManager.claimFreeName("x"), "x3");
    assert.strictEqual(nameManager.claimFreeName("x"), "x4");
  });

  it("skips suffixes already used in the source", () => {
    const nameManager = makeNameManager("const x = 1, x2 = 2, x4 = 4;");
    assert.strictEqual(nameManager.claimFreeName("x"), "x3");
    assert.strictEqual(nameManager.claimFreeName("x"), "x5");
  });
});
