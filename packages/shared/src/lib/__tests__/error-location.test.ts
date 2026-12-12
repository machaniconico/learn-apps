import { describe, expect, it } from "vitest";
import { extractErrorLocation } from "../error-location";

describe("extractErrorLocation", () => {
  it.each([
    ["rust", "error[E0425]: cannot find value\n --> src/main.rs:12:5\n  |", 12, 5],
    ["rust", "thread 'main' panicked at line 12", 12, 1],
    ["python", 'Traceback (most recent call last):\n  File "runner.py", line 40\n  File "<exec>", line 12, in <module>', 12, 1],
    ["python", 'Traceback (most recent call last):\n  File "<playground>", line 2, in <module>\n  File "<playground>", line 12, in parse\n  File "/lib/json/decoder.py", line 45', 12, 1],
    ["c", "main.c:12:5: error: expected expression", 12, 5],
    ["cpp", "C:\\work dir\\main.cpp:12:5: error: expected expression", 12, 5],
    ["go", "./main.go:12:5: undefined: x", 12, 5],
    ["go", "main.main()\n  /tmp/main.go:12 +0x47", 12, 1],
    ["swift", "main.swift:12:5: error: expected expression", 12, 5],
    ["kotlin", "e: file:///tmp/Main.kt:12:5 Unresolved reference.", 12, 5],
    ["dart", "#0 main (file:///tmp/main.dart:12:5)", 12, 5],
    ["java", "Main.java:12: error: cannot find symbol", 12, 1],
    ["java", "  at Main.main(Main.java:12)", 12, 1],
    ["csharp", "Program.cs(12,5): error CS1002: ; expected", 12, 5],
    ["php", "PHP Parse error: unexpected token in /tmp/main.php on line 12", 12, 1],
    ["ruby", "main.rb:12:in '<main>': undefined method", 12, 1],
    [undefined, "\x1b[34m --> src/main.rs:12:5\x1b[0m", 12, 5],
  ])("reads a %s location in %s", (language, error, line, col) => {
    expect(extractErrorLocation(error, language)).toEqual({ line, col });
  });

  it.each(["execution timed out", "http://localhost:8000: unavailable", "main.go:0:5:", "code (9, 3)"])(
    "ignores text without a valid location (%s)",
    (message) => expect(extractErrorLocation(message)).toBeUndefined(),
  );
});
