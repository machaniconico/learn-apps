import { FreespaceShell, type FreespaceChallenge, type FreespaceTemplate } from "@learn-apps/shared";
import { RubyEditor } from "@/components/ruby-editor";

const DEFAULT_CODE = `# Ruby FizzBuzz & コレクション操作
# FizzBuzz
puts "=== FizzBuzz (1-20) ==="
(1..20).each do |i|
  if i % 15 == 0
    print "FizzBuzz "
  elsif i % 3 == 0
    print "Fizz "
  elsif i % 5 == 0
    print "Buzz "
  else
    print "#{i} "
  end
end
puts

# 配列操作
puts "\\n=== 配列操作 ==="
numbers = (1..10).to_a
evens = numbers.select { |n| n.even? }
puts "偶数とその二乗:"
evens.each { |n| puts "  #{n} -> #{n ** 2}" }

# ハッシュ操作
puts "\\n=== ハッシュ操作 ==="
scores = { "太郎" => 85, "花子" => 92, "次郎" => 78 }
top = scores.max_by { |_, v| v }
puts "最高得点: #{top[0]} (#{top[1]}点)"
avg = scores.values.sum.to_f / scores.size
puts "平均点: #{avg.round(1)}"

# 文字列操作
puts "\\n=== 文字列操作 ==="
words = ["Ruby", "is", "elegant", "and", "powerful"]
puts words.sort.join(" ")
`;

const EXAMPLE = `scores = [8, 3, 5]
puts scores.map { |score| score * 2 }.join(", ")
`;

const COLLECTION = `counts = Hash.new(0)
%w[tea cake tea].each { |item| counts[item] += 1 }
counts.each { |item, count| puts "#{item}: #{count}" }
`;

const INPUT = `line = gets
puts Integer(line) * 2 if line
`;

const TEMPLATES = [
  { title: "FizzBuzz とデータ操作", code: DEFAULT_CODE },
  { title: "配列の変換", code: EXAMPLE },
  { title: "ハッシュで出現回数を数える", code: COLLECTION },
  { title: "gets で整数を読む", code: INPUT, stdin: "7\n" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

const CHALLENGES: FreespaceChallenge[] = [
  { title: "点数の二乗", description: "各点数を 2 倍する処理を、二乗する処理に変更してください。", code: EXAMPLE, expectedOutput: "64, 9, 25" },
  { title: "2 回以上現れる商品", description: "2 回以上現れる商品だけを表示してください。", code: COLLECTION, expectedOutput: "tea: 2" },
  { title: "入力された数を三乗する", description: "標準入力の整数を読み取り、三乗を表示してください。",
    code: INPUT, stdin: "7\n", expectedOutput: "343" },
];

export default function FreespacePage() {
  return (
    <FreespaceShell language="ruby" title="Ruby フリースペース"
      description="配列・ハッシュ・ブロック・標準入力を試せます。" editor={RubyEditor}
      templates={TEMPLATES} challenges={CHALLENGES} />
  );
}
