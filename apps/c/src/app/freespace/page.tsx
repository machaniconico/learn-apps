import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { CEditor } from "@/components/c-editor";

const DEFAULT_CODE = `// C言語 FizzBuzz & 配列操作
#include <stdio.h>
#include <stdlib.h>

int main() {
    // FizzBuzz
    printf("=== FizzBuzz (1-20) ===\\n");
    for (int i = 1; i <= 20; i++) {
        if (i % 15 == 0) printf("FizzBuzz ");
        else if (i % 3 == 0) printf("Fizz ");
        else if (i % 5 == 0) printf("Buzz ");
        else printf("%d ", i);
    }
    printf("\\n");

    // 配列操作
    printf("\\n=== 配列操作 ===\\n");
    int numbers[] = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3};
    int n = 10;

    // 合計と最大値
    int sum = 0, max = numbers[0];
    for (int i = 0; i < n; i++) {
        sum += numbers[i];
        if (numbers[i] > max) max = numbers[i];
    }
    printf("合計: %d\\n", sum);
    printf("最大値: %d\\n", max);
    printf("平均: %.1f\\n", (double)sum / n);

    // 動的配列
    printf("\\n=== 動的メモリ確保 ===\\n");
    int *arr = (int *)malloc(5 * sizeof(int));
    for (int i = 0; i < 5; i++) arr[i] = (i + 1) * (i + 1);
    printf("二乗: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\\n");
    free(arr);

    return 0;
}
`;

const EXAMPLE = `#include <stdio.h>

void increment(int *value) {
    (*value)++;
}

int main(void) {
    int count = 3;
    increment(&count);
    printf("%d\\n", count);
    return 0;
}
`;

const COLLECTION = `#include <stdio.h>

struct Product { const char *name; int price; };

int main(void) {
    struct Product products[] = {{"Tea", 300}, {"Cake", 450}};
    for (size_t i = 0; i < sizeof products / sizeof products[0]; i++) {
        printf("%s: %d\\n", products[i].name, products[i].price);
    }
    return 0;
}
`;

const INPUT = `#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%d\\n", n * 2);
    return 0;
}
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "関数とポインタ", code: EXAMPLE },
  { title: "構造体の一覧", code: COLLECTION },
  { title: "scanf で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "ポインタで値を更新", description: "increment を変更し、値を 2 増やしてください。", code: EXAMPLE, expectedOutput: "5" },
  { title: "価格で絞り込む", description: "300 円以下の商品だけを表示してください。", code: COLLECTION, expectedOutput: "Tea: 300" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="c" title="C言語 フリースペース"
      description="printf・配列・ポインタを使ったコードを書いて実行できます。" editor={CEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
