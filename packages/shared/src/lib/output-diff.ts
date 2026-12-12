interface OutputLine {
  text: string;
  newline: boolean;
}

export interface OutputDiffRow {
  kind: "same" | "expected" | "actual";
  visible: string;
}

function normalizeNewlines(output: string): string {
  return output.replace(/\r\n/g, "\n");
}

export function matchesExpectedOutput(expected: string, actual: string): boolean {
  const target = normalizeNewlines(expected);
  const output = normalizeNewlines(actual);
  // Lesson snippets commonly end with println/printf while the answer omits
  // the final line terminator. Extra blank lines and spaces still matter.
  return target === output || (
    target !== "" && !target.endsWith("\n") && output === target + "\n"
  );
}

function splitLines(output: string): OutputLine[] {
  const lines = normalizeNewlines(output).split("\n");
  return lines.flatMap((text, index) => {
    const newline = index < lines.length - 1;
    return text || newline ? [{ text, newline }] : [];
  });
}

function visibleLine({ text, newline }: OutputLine): string {
  return text.replace(/[ 　\t]+$/g, (spaces) => spaces.replace(/ /g, "·"))
    .replace(/　/g, "□").replace(/\t/g, "⇥").replace(/\r/g, "␍") +
    (newline ? "↵" : "");
}

function equalLine(a: OutputLine, b: OutputLine): boolean {
  return a.text === b.text && a.newline === b.newline;
}

export function diffOutput(expected: string, actual: string): OutputDiffRow[] {
  const before = splitLines(expected);
  const after = splitLines(actual);
  const width = after.length + 1;
  const size = (before.length + 1) * width;

  // Bound the alignment cost for large program output.
  if (size > 250_000) {
    return [
      ...before.map((line) => ({ kind: "expected" as const, visible: visibleLine(line) })),
      ...after.map((line) => ({ kind: "actual" as const, visible: visibleLine(line) })),
    ];
  }

  const common = new Uint32Array(size);
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      const position = i * width + j;
      common[position] = equalLine(before[i], after[j])
        ? 1 + common[position + width + 1]
        : Math.max(common[position + width], common[position + 1]);
    }
  }

  const rows: OutputDiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < before.length || j < after.length) {
    if (i < before.length && j < after.length && equalLine(before[i], after[j])) {
      rows.push({ kind: "same", visible: visibleLine(before[i]) });
      i++;
      j++;
    } else if (
      i < before.length &&
      (j === after.length || common[(i + 1) * width + j] >= common[i * width + j + 1])
    ) {
      rows.push({ kind: "expected", visible: visibleLine(before[i++]) });
    } else {
      rows.push({ kind: "actual", visible: visibleLine(after[j++]) });
    }
  }
  return rows;
}
