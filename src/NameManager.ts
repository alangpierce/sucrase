import type {Token} from "./parser/tokenizer";
import getIdentifierNames from "./util/getIdentifierNames";

export default class NameManager {
  private readonly usedNames: Set<string> = new Set();
  private readonly suffixStarts: Map<string, number> = new Map();

  constructor(code: string, tokens: Array<Token>) {
    this.usedNames = new Set(getIdentifierNames(code, tokens));
  }

  claimFreeName(name: string): string {
    const newName = this.findFreeName(name);
    this.usedNames.add(newName);
    return newName;
  }

  findFreeName(name: string): string {
    if (!this.usedNames.has(name)) {
      return name;
    }
    let suffixNum = this.suffixStarts.get(name) ?? 2;
    while (this.usedNames.has(name + String(suffixNum))) {
      suffixNum++;
    }
    this.suffixStarts.set(name, suffixNum);
    return name + String(suffixNum);
  }
}
