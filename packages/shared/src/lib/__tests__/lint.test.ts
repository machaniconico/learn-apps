import { describe, expect, it } from "vitest";
import { checkBrackets, checkFullWidthChars, fixFullWidthChars } from "../lint";

describe("checkBrackets", () => {
  it("checks brackets after a quote preceded by an even number of backslashes", () => {
    expect(checkBrackets(String.raw`print("path\\"); }`)).toEqual([
      expect.objectContaining({ col: 18, type: "error" }),
    ]);
    expect(checkBrackets(String.raw`print("path\\\\");`)).toEqual([]);
  });

  it("ignores brackets after an escaped quote inside a string", () => {
    expect(checkBrackets(String.raw`print("example\\\" } ]");`)).toEqual([]);
  });

  it("ignores brackets in comments and reports unmatched opening brackets", () => {
    expect(checkBrackets("fn main() { /* } */ // ]")).toEqual([
      expect.objectContaining({ line: 1, col: 11, type: "error" }),
    ]);
  });

  it("checks and fixes full-width characters outside escaped strings", () => {
    const source = String.raw`print("path\\")； // ；`;
    expect(checkFullWidthChars(source)).toHaveLength(1);
    expect(fixFullWidthChars(source)).toBe(String.raw`print("path\\"); // ；`);
  });
});
