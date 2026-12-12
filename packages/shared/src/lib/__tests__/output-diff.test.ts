import { describe, expect, it } from "vitest";
import { diffOutput, matchesExpectedOutput } from "../output-diff";

describe("expected output", () => {
  it("accepts empty output for an empty answer", () => {
    expect(matchesExpectedOutput("", "")).toBe(true);
    expect(matchesExpectedOutput("", "\n")).toBe(false);
  });

  it("normalizes CRLF and allows a single unspecified final line terminator", () => {
    expect(matchesExpectedOutput("one\ntwo", "one\r\ntwo\r\n")).toBe(true);
    expect(matchesExpectedOutput("one", "one\n\n")).toBe(false);
    expect(matchesExpectedOutput("one\n", "one")).toBe(false);
    expect(matchesExpectedOutput("one", "one \n")).toBe(false);
  });

  it("aligns unchanged lines and marks leading insertions", () => {
    expect(diffOutput("one\ntwo", "zero\none\ntwo")).toEqual([
      { kind: "actual", visible: "zero↵" },
      { kind: "same", visible: "one↵" },
      { kind: "same", visible: "two" },
    ]);
  });

  it("shows trailing spaces, full-width spaces and line breaks", () => {
    expect(diffOutput("x  \r\n", "x　")).toEqual([
      { kind: "expected", visible: "x··↵" },
      { kind: "actual", visible: "x□" },
    ]);
    expect(diffOutput("", "\n")).toEqual([{ kind: "actual", visible: "↵" }]);
  });
});
