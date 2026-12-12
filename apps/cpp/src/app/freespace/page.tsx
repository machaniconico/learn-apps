import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { CppEditor } from "@/components/cpp-editor";

const DEFAULT_CODE = `// C++ FizzBuzz & ベクター・アルゴリズム操作
#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <map>
#include <string>

int main() {
    // FizzBuzz
    std::cout << "=== FizzBuzz (1-20) ===" << std::endl;
    for (int i = 1; i <= 20; i++) {
        if (i % 15 == 0) std::cout << "FizzBuzz ";
        else if (i % 3 == 0) std::cout << "Fizz ";
        else if (i % 5 == 0) std::cout << "Buzz ";
        else std::cout << i << " ";
    }
    std::cout << std::endl;

    // vector + algorithm
    std::cout << "\\n=== ベクター操作 ===" << std::endl;
    std::vector<int> numbers(10);
    std::iota(numbers.begin(), numbers.end(), 1); // 1〜10

    std::vector<int> evens;
    std::copy_if(numbers.begin(), numbers.end(),
                 std::back_inserter(evens),
                 [](int n) { return n % 2 == 0; });

    std::cout << "偶数とその二乗:" << std::endl;
    for (int n : evens) {
        std::cout << "  " << n << " -> " << n * n << std::endl;
    }

    // map (std::map)
    std::cout << "\\n=== std::map ===" << std::endl;
    std::map<std::string, int> scores = {
        {"太郎", 85}, {"花子", 92}, {"次郎", 78}
    };

    auto top = std::max_element(scores.begin(), scores.end(),
        [](const auto& a, const auto& b) { return a.second < b.second; });
    std::cout << "最高得点: " << top->first
              << " (" << top->second << "点)" << std::endl;

    double avg = 0;
    for (const auto& [name, score] : scores) avg += score;
    avg /= scores.size();
    std::cout << "平均点: " << avg << std::endl;

    return 0;
}
`;

const EXAMPLE = `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores{8, 3, 5};
    std::sort(scores.begin(), scores.end());
    for (int score : scores) std::cout << score << '\\n';
}
`;

const COLLECTION = `#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> stock;
    for (const auto* item : {"tea", "cake", "tea"}) ++stock[item];
    for (const auto& [item, count] : stock) std::cout << item << ": " << count << '\\n';
}
`;

const INPUT = `#include <iostream>

int main() {
    int n;
    if (!(std::cin >> n)) return 1;
    std::cout << n * 2 << '\\n';
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "vector を並べ替える", code: EXAMPLE },
  { title: "map で在庫を数える", code: COLLECTION },
  { title: "cin で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "降順ソート", description: "vector を大きい順に並べ替え、1 行に 1 件ずつ表示してください。", code: EXAMPLE, expectedOutput: "8\n5\n3" },
  { title: "繰り返し現れる商品", description: "2 回以上現れる商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 2" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="cpp" title="C++ フリースペース"
      description="コンテナ・アルゴリズム・標準入力を試せます。" editor={CppEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
