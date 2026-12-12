import { EditorState } from "@codemirror/state";

export const JAPANESE_PHRASES = EditorState.phrases.of({
  Find: "検索",
  Replace: "置換後の文字列",
  next: "次へ",
  previous: "前へ",
  all: "すべて選択",
  "match case": "大文字と小文字を区別",
  regexp: "正規表現",
  "by word": "単語単位",
  replace: "置換",
  "replace all": "すべて置換",
  close: "閉じる",
  "current match": "現在の一致",
  "on line": "行番号",
  "replaced match on line $": "$ 行目の一致を置換しました",
  "replaced $ matches": "$ 件を置換しました",
  "Go to line": "行番号へ移動",
  go: "移動",
});
