import { checkBrackets, checkTypos, checkUnclosedStrings, checkConditionAssignment } from "@learn-apps/shared";
import type { LintMessage } from "@learn-apps/shared";

const WORD_TYPOS: Record<string, string> = {
  fucn: "fn",
  fucntion: "fn",
  mian: "main",
  maiin: "main",
  retrun: "return",
  reutrn: "return",
  strucy: "struct",
  strcut: "struct",
  stuct: "struct",
  enmu: "enum",
  ipml: "impl",
  trati: "trait",
  mathc: "match",
  macth: "match",
  whiel: "while",
  braek: "break",
  contniue: "continue",
  pbu: "pub",
  asnyc: "async",
  awiat: "await",
  treu: "true",
  fasle: "false",
  stirng: "String",
  Stirng: "String",
};

const PHRASE_TYPOS: Record<string, string> = {
  "pritnln!": "println!",
  "prinltn!": "println!",
  "prinln!": "println!",
  "printnl!": "println!",
  "fomat!": "format!",
  "formta!": "format!",
  "epritnln!": "eprintln!",
};

/**
 * Mask Rust lifetimes ('a, 'static, '_) and loop labels ('outer:) with
 * same-length spaces so generic string/bracket scanners do not misread `'`
 * as an unclosed character/string literal.
 */
function maskRustLifetimes(code: string): string {
  // First mask valid char literals (including '\\', '\'', '\n', '\u{...}') so
  // escaped backslashes like '\\' do not confuse generic quote scanners.
  const withoutChars = code.replace(
    /'(?:\\(?:u\{[0-9a-fA-F]+\}|x[0-9a-fA-F]{2}|.)|[^'\\\n])'/g,
    (m) => " ".repeat(m.length),
  );
  return withoutChars.replace(/'(?:_|[a-zA-Z_]\w*)(?!')/g, (m) => " ".repeat(m.length));
}

/**
 * Strip line comments, block comments, and double-quoted strings (preserving newlines)
 * for pattern checks so comments/string contents do not trigger false positives.
 */
function stripStringsAndComments(code: string): string {
  let out = "";
  let i = 0;
  let inStr = false;
  let inLineComment = false;
  let blockDepth = 0;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1] ?? "";

    if (inLineComment) {
      if (ch === "\n") {
        inLineComment = false;
        out += "\n";
      } else {
        out += " ";
      }
      i++;
      continue;
    }

    if (blockDepth > 0) {
      if (ch === "/" && next === "*") {
        blockDepth++;
        out += "  ";
        i += 2;
      } else if (ch === "*" && next === "/") {
        blockDepth--;
        out += "  ";
        i += 2;
      } else {
        out += ch === "\n" ? "\n" : " ";
        i++;
      }
      continue;
    }

    if (inStr) {
      if (ch === "\\" && i + 1 < code.length) {
        out += next === "\n" ? " \n" : "  ";
        i += 2;
      } else if (ch === '"') {
        inStr = false;
        out += " ";
        i++;
      } else {
        out += ch === "\n" ? "\n" : " ";
        i++;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      inLineComment = true;
      out += "  ";
      i += 2;
      continue;
    }
    if (ch === "/" && next === "*") {
      blockDepth = 1;
      out += "  ";
      i += 2;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += " ";
      i++;
      continue;
    }

    out += ch;
    i++;
  }
  return out;
}

function checkRustPatterns(code: string): LintMessage[] {
  const messages: LintMessage[] = [];
  const stripped = stripStringsAndComments(code);
  const lines = stripped.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const m = /\bprintln\s*\(/.exec(lines[i]);
    if (m) {
      messages.push({
        line: i + 1,
        col: m.index + 1,
        message: "println はマクロなので末尾に ! が必要です: println!(...)",
        type: "warning",
      });
    }
  }

  // Unqualified HashMap:: / HashSet:: usage without corresponding use statement
  if (
    /(?<!::)\bHashMap::/.test(stripped) &&
    !/use\s+std::collections::(?:\{[^}]*\bHashMap\b|HashMap\b|\*)/.test(stripped)
  ) {
    messages.push({
      line: 1,
      col: 1,
      message: "HashMap を使うには `use std::collections::HashMap;` が必要です",
      type: "warning",
    });
  }
  if (
    /(?<!::)\bHashSet::/.test(stripped) &&
    !/use\s+std::collections::(?:\{[^}]*\bHashSet\b|HashSet\b|\*)/.test(stripped)
  ) {
    messages.push({
      line: 1,
      col: 1,
      message: "HashSet を使うには `use std::collections::HashSet;` が必要です",
      type: "warning",
    });
  }

  // Missing fn main() when top-level statements appear without #[test] / mod
  if (
    /^\s*(?:let |println!|for |while |match )/m.test(stripped) &&
    !/\bfn\s+main\s*\(\s*\)/.test(stripped) &&
    !/#\[(?:cfg\s*\(\s*test\s*\)|test)\]/.test(stripped)
  ) {
    messages.push({
      line: 1,
      col: 1,
      message: "実行可能なRustプログラムには `fn main()` の定義が必要です",
      type: "warning",
    });
  }

  return messages;
}

export function lintRust(code: string): LintMessage[] {
  const masked = maskRustLifetimes(code);
  const strippedForTypos = stripStringsAndComments(masked);
  return [
    ...checkBrackets(masked),
    ...checkUnclosedStrings(masked),
    ...checkConditionAssignment(masked),
    ...checkRustPatterns(code),
    ...checkTypos(strippedForTypos, WORD_TYPOS, PHRASE_TYPOS),
  ];
}
