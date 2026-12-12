const INPUT_PATTERNS: Record<string, RegExp> = {
  python: /\b(?:input|raw_input)\s*\(|\bsys\s*\.\s*stdin\b/,
  c: /\b(?:scanf|getchar|getc|gets)\s*\(|\b(?:fscanf|getline)\s*\(\s*stdin\b|\bfgets\s*\([^;\n]*,\s*stdin\s*\)/,
  cpp: /\b(?:\w+::)?cin\s*>>|\bgetline\s*\(\s*(?:std::)?cin\b|\b(?:scanf|getchar)\s*\(/,
  csharp: /\bConsole\s*\.\s*(?:ReadLine|ReadKey|Read)\s*\(/,
  go: /\bfmt\s*\.\s*Scan(?:f|ln)?\s*\(|\bos\s*\.\s*Stdin\b/,
  ruby: /\bgets\b(?!\s*[:=])|\bSTDIN\b/,
  rust: /\bstdin\s*\(\s*\)/,
  php: /\b(?:fgets|fread|stream_get_contents)\s*\(\s*STDIN\b|\breadline\s*\(/i,
  java: /\bSystem\s*\.\s*in\b/,
  kotlin: /\b(?:readln|readlnOrNull|readLine)\s*\(|\bSystem\s*\.\s*`in`/,
  swift: /\breadLine\s*\(/,
  dart: /\bstdin\s*\.\s*(?:readLineSync|readByteSync|listen|transform)\s*\(/,
};

export function detectStdinRequirement(language: string, code: string): boolean {
  const pattern = Object.hasOwn(INPUT_PATTERNS, language) ? INPUT_PATTERNS[language] : undefined;
  if (!pattern) return false;

  // Remove common comments and quoted strings before matching input calls.
  const source = code.replace(
    /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|#[^\r\n]*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g,
    (token) => token.startsWith("#") && !["python", "ruby", "php"].includes(language) ? token : " ",
  );
  return pattern.test(source);
}
