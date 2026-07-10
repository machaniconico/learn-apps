// Legacy CodeMirror language modes for languages without a dedicated
// @codemirror/lang-* package. Ruby, Swift and Dart ship only as stream-parser
// "legacy" modes, so we wrap them with StreamLanguage.define().
import { StreamLanguage, type StreamParser } from "@codemirror/language";
import { ruby } from "@codemirror/legacy-modes/mode/ruby";
import { swift } from "@codemirror/legacy-modes/mode/swift";
import { dart } from "@codemirror/legacy-modes/mode/clike";
import type { Extension } from "@codemirror/state";

export type LegacyLang = "ruby" | "swift" | "dart";

const PARSERS: Record<LegacyLang, StreamParser<unknown>> = {
  ruby,
  swift,
  dart,
};

/**
 * Build a CodeMirror language Extension for a legacy stream-parser mode.
 * Use for languages (ruby / swift / dart) that lack a @codemirror/lang-* pkg.
 */
export function getLegacyLang(lang: LegacyLang): Extension {
  return StreamLanguage.define(PARSERS[lang]);
}
