interface ErrorLocation {
  line: number;
  col: number;
}

const rustArrow = /^\s*-->\s+[^\r\n]+?:(\d+):(\d+)\s*$/m;
const pythonFile = /^\s*File ["']([^\r\n]+?)["'],\s*line\s+(\d+)\b/gm;
const phpLine = /\bon line\s+(\d+)\b/i;
const csharpLocation = /^\s*[^\r\n]*?\((\d+),\s*(\d+)\)\s*:/m;
const fileLocation = /(?:^|[\s(])(?:file:\/\/)?(?:[A-Z]:)?[^\r\n:()]+?\.(?:rs|py|c|h|cc|cpp|cxx|hpp|go|swift|kt|kts|dart|rb|java|cs|php|[cm]?js|tsx?):(\d+)(?::(\d+))?(?=[:\s)]|$)/im;

function toLocation(match: RegExpMatchArray | null | undefined, lineGroup = 1): ErrorLocation | undefined {
  if (!match) return;
  const line = Number(match[lineGroup]);
  const col = Number(match[lineGroup + 1] ?? 1);
  if (Number.isSafeInteger(line) && line > 0 && Number.isSafeInteger(col) && col > 0) return { line, col };
}

export function extractErrorLocation(errorText: string, language?: string): ErrorLocation | undefined {
  const lang = language?.toLowerCase();
  const text = errorText.replace(/\u001b\[[0-9;]*m/g, "");
  const frames = lang === "python" || !lang ? Array.from(text.matchAll(pythonFile)).reverse() : [];
  // Pyodide may include library frames below the last frame in user code.
  const pythonFrame = frames.find((frame) => frame[1] === "<playground>") ?? frames[0];
  const location = toLocation(pythonFrame, 2)
    ?? toLocation(text.match(rustArrow))
    ?? toLocation(text.match(csharpLocation))
    ?? toLocation(text.match(phpLine))
    ?? toLocation(text.match(fileLocation));
  if (location) return location;

  if (lang === "rust" || lang === "python" || lang === "php") {
    return toLocation(text.match(/\bline\s+(\d+)\b/i));
  }
}
