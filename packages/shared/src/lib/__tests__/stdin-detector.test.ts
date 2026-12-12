import { describe, expect, it } from "vitest";
import { detectStdinRequirement } from "../stdin-detector";

describe("detectStdinRequirement", () => {
  it.each([
    ["python", 'name = input ("名前: ")'],
    ["c", 'scanf("%d", &number);'],
    ["c", "fgets(buf, sizeof(buf), stdin);"],
    ["cpp", "std::cin >> value;"],
    ["go", "fmt.Scanln(&value)"],
    ["csharp", "Console.ReadLine();"],
    ["ruby", "name = gets.chomp"],
    ["rust", "std::io::stdin().read_line(&mut line).unwrap();"],
    ["php", "fgets(STDIN);"],
    ["java", "new Scanner(System.in);"],
    ["swift", "let text = readLine()"],
    ["kotlin", "val text = readln()"],
    ["dart", "stdin.readLineSync();"],
  ])("detects input in %s", (language, code) => {
    expect(detectStdinRequirement(language, code)).toBe(true);
  });

  it.each([
    ["python", '# input()\nprint("input()");'],
    ["rust", '// stdin().read_line()\nprintln!("stdin()");'],
    ["c", '/* scanf() */ printf("scanf()");'],
    ["csharp", 'Console.WriteLine("Console.ReadLine()");'],
    ["sql", "SELECT input();"],
    ["constructor", "input()"],
  ])("ignores comments, strings and unsupported patterns in %s", (language, code) => {
    expect(detectStdinRequirement(language, code)).toBe(false);
  });
});
