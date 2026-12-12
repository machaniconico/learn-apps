import type { FreespaceChallenge, FreespaceTemplate } from "@learn-apps/shared";

export const PRESETS = [
  { id: "shop", label: "ECサイト", sql: `
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INTEGER NOT NULL);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL
);
INSERT INTO users VALUES (1, '田中'), (2, '佐藤'), (3, '鈴木');
INSERT INTO products VALUES (1, 'ノート', 320), (2, 'ペン', 180), (3, 'ファイル', 540);
INSERT INTO orders VALUES (1, 1, 1, 2), (2, 2, 2, 4), (3, 1, 3, 1), (4, 3, 1, 3);
` },
  { id: "school", label: "学校", sql: `
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE scores (
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id INTEGER NOT NULL REFERENCES courses(id),
  score INTEGER NOT NULL,
  PRIMARY KEY (student_id, course_id)
);
INSERT INTO students VALUES (1, '石井'), (2, '山田'), (3, '小林');
INSERT INTO courses VALUES (1, '数学'), (2, '英語');
INSERT INTO scores VALUES (1, 1, 86), (2, 1, 73), (3, 1, 92), (1, 2, 78), (2, 2, 85);
` },
  { id: "social", label: "SNS", sql: `
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), body TEXT NOT NULL);
CREATE TABLE likes (
  user_id INTEGER NOT NULL REFERENCES users(id),
  post_id INTEGER NOT NULL REFERENCES posts(id),
  PRIMARY KEY (user_id, post_id)
);
INSERT INTO users VALUES (1, 'Aoi'), (2, 'Ren'), (3, 'Yui');
INSERT INTO posts VALUES (1, 1, 'SQLiteを学習中'), (2, 2, '今日の読書メモ'), (3, 1, '初めてのJOIN');
INSERT INTO likes VALUES (2, 1), (3, 1), (1, 2);
` },
  { id: "empty", label: "空のDB", sql: "" },
] as const;

const LIST = `SELECT name, price
FROM products
ORDER BY price DESC;`;

const JOIN = `SELECT u.name AS customer, p.name AS product, o.quantity
FROM orders AS o
JOIN users AS u ON u.id = o.user_id
JOIN products AS p ON p.id = o.product_id
ORDER BY o.id;`;

const GROUP = `SELECT p.name, SUM(o.quantity) AS total_quantity
FROM orders AS o
JOIN products AS p ON p.id = o.product_id
GROUP BY p.id, p.name
ORDER BY total_quantity DESC;`;

export const TEMPLATES = [
  { title: "商品一覧（ECサイト）", code: LIST },
  { title: "注文を結合（ECサイト）", code: JOIN },
  { title: "商品ごとの注文数（ECサイト）", code: GROUP },
  {
    title: "テーブルを作成（共通）",
    code: `CREATE TABLE IF NOT EXISTS sandbox_tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
INSERT INTO sandbox_tasks (title) VALUES ('SQLiteを試す');
SELECT id, title FROM sandbox_tasks ORDER BY id;`,
  },
  { title: "データ型を確認（共通）", code: "SELECT NULL AS missing, '' AS empty_text, X'4142' AS binary_data;" },
] satisfies [FreespaceTemplate, ...FreespaceTemplate[]];

export const CHALLENGES: FreespaceChallenge[] = [
  { title: "価格で絞り込む", description: "ECサイト DB で、300 円以上の商品だけを価格順に表示してください。", code: LIST },
  { title: "注文ごとの金額", description: "ECサイト DB で、単価と数量を掛けた金額の列を追加してください。", code: JOIN },
  { title: "売上の多い商品", description: "ECサイト DB で、合計注文数が 4 個以上の商品だけを表示してください。", code: GROUP },
];
