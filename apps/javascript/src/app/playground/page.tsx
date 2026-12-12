import { CodePlayground } from "@/components/code-playground";
import type { PlaygroundTemplate } from "@/components/playground-workspace";

const counter: PlaygroundTemplate = {
  title: "カウンター",
  html: `<!DOCTYPE html>
<html lang="ja">
<head>
  <title>カウンター</title>
</head>
<body>
  <h1>カウンター</h1>
  <button id="count">クリック</button>
  <output id="total">0</output>
</body>
</html>`,
  css: `button {
  background: #4338ca;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
}
output { margin-inline-start: 12px; font-size: 1.25rem; }`,
  js: `let count = 0;
const total = document.querySelector("#total");
document.querySelector("#count").addEventListener("click", () => {
  total.value = String(++count);
  console.log("クリック回数", count);
});`,
};

const templates: PlaygroundTemplate[] = [
  counter,
  {
    title: "ToDoリスト",
    html: `<h1>ToDoリスト</h1>
<label>やること <input id="task"></label>
<button id="add" type="button">追加</button>
<ul id="tasks"></ul>`,
    css: `li { margin-block: 8px; }
li button { margin-inline-start: 8px; }`,
    js: `const input = document.querySelector("#task");
const tasks = document.querySelector("#tasks");

function addTask() {
  const task = input.value.trim();
  if (!task) return;
  const row = document.createElement("li");
  const remove = document.createElement("button");
  remove.textContent = "削除";
  remove.addEventListener("click", () => row.remove());
  row.append(task, remove);
  tasks.append(row);
  input.value = "";
  input.focus();
}
document.querySelector("#add").addEventListener("click", addTask);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) addTask();
});`,
  },
  {
    title: "カードレイアウト",
    html: `<h1>週末の予定</h1>
<section class="cards">
  <article><h2>朝</h2><p>散歩に出かける</p></article>
  <article><h2>昼</h2><p>サンドイッチを作る</p></article>
  <article><h2>夕方</h2><p>短い小説を読む</p></article>
</section>`,
    css: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));
  gap: 12px;
}
article { padding: 16px; border: 1px solid #a5b4fc; border-radius: 8px; }`,
    js: "",
  },
  {
    title: "Canvasアニメーション",
    html: '<canvas id="canvas" width="320" height="160" aria-label="横に動く円"></canvas>',
    css: "canvas { max-width: 100%; background: #eef2ff; }",
    js: `const canvas = document.querySelector("#canvas");
const context = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

function draw(time) {
  const x = 160 + Math.sin(time / 550) * 125;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#4338ca";
  context.beginPath();
  context.arc(x, 80, 16, 0, Math.PI * 2);
  context.fill();
  if (!motion.matches) requestAnimationFrame(draw);
}
draw(0);`,
  },
];

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-5">
        <h1 className="text-2xl font-bold text-gray-100 sm:text-3xl">JavaScript プレイグラウンド</h1>
        <p className="mt-2 text-sm text-gray-300">
          HTML・CSS・JavaScript の結果を確認できます。エディタ内では Ctrl または ⌘ + Enter で実行できます。
        </p>
      </header>
      <CodePlayground mode="all" storageKey="playground" templates={templates}
        defaultHtml={counter.html} defaultCss={counter.css} defaultJs={counter.js} />
    </div>
  );
}
