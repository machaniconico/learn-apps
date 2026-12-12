import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { JavaEditor } from "@/components/java-editor";

const DEFAULT_CODE = `// Java FizzBuzz & コレクション操作
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        // FizzBuzz
        System.out.println("=== FizzBuzz (1-20) ===");
        for (int i = 1; i <= 20; i++) {
            if (i % 15 == 0) System.out.print("FizzBuzz ");
            else if (i % 3 == 0) System.out.print("Fizz ");
            else if (i % 5 == 0) System.out.print("Buzz ");
            else System.out.print(i + " ");
        }
        System.out.println();

        // ArrayList + Stream
        System.out.println("\\n=== ArrayList + Stream ===");
        List<Integer> numbers = new ArrayList<>();
        for (int i = 1; i <= 10; i++) numbers.add(i);

        List<Integer> evens = numbers.stream()
            .filter(n -> n % 2 == 0)
            .collect(Collectors.toList());

        System.out.println("偶数とその二乗:");
        for (int n : evens) {
            System.out.println("  " + n + " -> " + (n * n));
        }

        // HashMap
        System.out.println("\\n=== HashMap ===");
        Map<String, Integer> scores = new HashMap<>();
        scores.put("太郎", 85);
        scores.put("花子", 92);
        scores.put("次郎", 78);

        String topName = "";
        int topScore = 0;
        for (Map.Entry<String, Integer> entry : scores.entrySet()) {
            if (entry.getValue() > topScore) {
                topName = entry.getKey();
                topScore = entry.getValue();
            }
        }
        System.out.println("最高得点: " + topName + " (" + topScore + "点)");

        double avg = scores.values().stream()
            .mapToInt(Integer::intValue)
            .average()
            .orElse(0);
        System.out.println("平均点: " + avg);
    }
}
`;

const EXAMPLE = `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] scores = {80, 45, 90, 60};
        int total = Arrays.stream(scores).filter(score -> score >= 60).sum();
        System.out.println(total);
    }
}
`;

const COLLECTION = `import java.util.LinkedHashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (String item : new String[]{"tea", "cake", "tea"}) {
            counts.merge(item, 1, Integer::sum);
        }
        counts.forEach((item, count) -> System.out.println(item + ": " + count));
    }
}
`;

const INPUT = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        if (scanner.hasNextInt()) System.out.println(scanner.nextInt() * 2);
    }
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "Stream で集計する", code: EXAMPLE },
  { title: "Map で出現回数を数える", code: COLLECTION },
  { title: "Scanner で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "条件に合う件数", description: "60 点以上の合計点を、該当する人数の表示に変えてください。", code: EXAMPLE, expectedOutput: "3" },
  { title: "2 回以上現れる商品", description: "2 回以上現れる商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 2" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="java" title="Java フリースペース"
      description="Stream・Map・Scanner でデータ処理を試せます。" editor={JavaEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
