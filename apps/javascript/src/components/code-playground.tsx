"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { Compartment, EditorState, Prec } from "@codemirror/state";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { keymap, placeholder as cmPlaceholder } from "@codemirror/view";
import { indentWithTab, isolateHistory } from "@codemirror/commands";
import { openSearchPanel } from "@codemirror/search";
import { linter, type Diagnostic } from "@codemirror/lint";
import { DRAFT_SAVE_DELAY, editorDraftKey, hashEditorCode, readEditorDraft, writeEditorDraft } from "@learn-apps/shared/lib/editor-storage";
import { FORMAT_LABEL, formatEditor } from "@learn-apps/shared/lib/editor-format";
import { editorColors, editorThemeExtension } from "@learn-apps/shared/lib/editor-theme";
import { useDocumentTheme } from "@learn-apps/shared/lib/use-document-theme";
import { JAPANESE_PHRASES } from "@learn-apps/shared/lib/editor-phrases";
import { checkFullWidthChars } from "@learn-apps/shared/lib/lint";
import { decodeSharedCode } from "@learn-apps/shared/lib/url-share";
import { createPreviewDocument, parsePlaygroundCode, readConsoleEntry, type ConsoleEntry, type PlaygroundCode } from "../lib/playground-preview";
import { ExportMenu } from "./export-menu";
import { PlaygroundWorkspace, playgroundButton, type PlaygroundTemplate } from "./playground-workspace";

interface CodePlaygroundProps {
  defaultHtml?: string;
  defaultCss?: string;
  defaultJs?: string;
  mode?: "html" | "css" | "javascript" | "all";
  storageKey?: string;
  templates?: readonly PlaygroundTemplate[];
}

type TabKey = "html" | "css" | "js";

interface LintMessage {
  line: number;
  col: number;
  message: string;
  type: "error" | "warning";
}

function getTabInfo(tab: TabKey) {
  if (tab === "html") return { label: "HTML", accent: "bg-orange-400", filename: "index.html" };
  if (tab === "css") return { label: "CSS", accent: "bg-sky-400", filename: "style.css" };
  return { label: "JavaScript", accent: "bg-amber-300", filename: "script.js" };
}

function getLanguageExtension(tab: TabKey) {
  if (tab === "html") return html({ autoCloseTags: true, matchClosingTags: true });
  if (tab === "css") return css();
  return javascript();
}

// Valid HTML elements
const VALID_HTML_ELEMENTS = new Set([
  "a", "abbr", "address", "area", "article", "aside", "audio",
  "b", "base", "bdi", "bdo", "blockquote", "body", "br", "button",
  "canvas", "caption", "cite", "code", "col", "colgroup",
  "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt",
  "em", "embed",
  "fieldset", "figcaption", "figure", "footer", "form",
  "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html",
  "i", "iframe", "img", "input", "ins",
  "kbd",
  "label", "legend", "li", "link",
  "main", "map", "mark", "menu", "meta", "meter",
  "nav", "noscript",
  "object", "ol", "optgroup", "option", "output",
  "p", "param", "picture", "pre", "progress",
  "q",
  "rp", "rt", "ruby",
  "s", "samp", "script", "search", "section", "select", "slot", "small", "source", "span", "strong", "style", "sub", "summary", "sup",
  "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track",
  "u", "ul",
  "var", "video",
  "wbr",
]);

const VOID_ELEMENTS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr",
]);

// Find closest valid tag name for suggestions
function findClosestTag(invalid: string): string | null {
  let bestMatch: string | null = null;
  let bestScore = Infinity;

  for (const valid of VALID_HTML_ELEMENTS) {
    const dist = levenshtein(invalid, valid);
    if (dist < bestScore && dist <= 2) {
      bestScore = dist;
      bestMatch = valid;
    }
  }

  return bestMatch;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }

  return dp[m][n];
}

// Global HTML attributes (valid on any element)
const GLOBAL_ATTRIBUTES = new Set([
  "accesskey", "autocapitalize", "autofocus", "class", "contenteditable",
  "data-", "dir", "draggable", "enterkeyhint", "hidden", "id", "inert",
  "inputmode", "is", "itemid", "itemprop", "itemref", "itemscope", "itemtype",
  "lang", "nonce", "part", "popover", "role", "slot", "spellcheck", "style",
  "tabindex", "title", "translate", "writingsuggestions",
]);

// Event handler attributes
const EVENT_ATTRIBUTES = new Set([
  "onclick", "ondblclick", "onmousedown", "onmouseup", "onmouseover",
  "onmousemove", "onmouseout", "onkeypress", "onkeydown", "onkeyup",
  "onfocus", "onblur", "onsubmit", "onreset", "onselect", "onchange",
  "oninput", "onload", "onunload", "onresize", "onscroll", "onerror",
]);

// Element-specific attributes
const ELEMENT_ATTRIBUTES: Record<string, Set<string>> = {
  a: new Set(["href", "target", "rel", "download", "hreflang", "type", "referrerpolicy", "ping"]),
  img: new Set(["src", "alt", "width", "height", "loading", "decoding", "srcset", "sizes", "crossorigin", "usemap", "ismap", "referrerpolicy"]),
  input: new Set(["type", "name", "value", "placeholder", "required", "disabled", "readonly", "checked", "maxlength", "minlength", "min", "max", "step", "pattern", "size", "autocomplete", "autofocus", "form", "list", "multiple", "accept"]),
  meta: new Set(["charset", "content", "name", "http-equiv", "property"]),
  link: new Set(["href", "rel", "type", "media", "crossorigin", "sizes", "as", "integrity", "referrerpolicy"]),
  script: new Set(["src", "type", "async", "defer", "crossorigin", "integrity", "nomodule", "referrerpolicy"]),
  form: new Set(["action", "method", "enctype", "target", "novalidate", "autocomplete", "name", "rel"]),
  button: new Set(["type", "name", "value", "disabled", "form", "formaction", "formmethod", "formenctype", "formnovalidate", "formtarget", "popovertarget", "popovertargetaction"]),
  textarea: new Set(["name", "rows", "cols", "placeholder", "required", "disabled", "readonly", "maxlength", "minlength", "wrap", "autocomplete", "autofocus", "form"]),
  select: new Set(["name", "required", "disabled", "multiple", "size", "autocomplete", "autofocus", "form"]),
  option: new Set(["value", "selected", "disabled", "label"]),
  label: new Set(["for"]),
  table: new Set(["border"]),
  td: new Set(["colspan", "rowspan", "headers"]),
  th: new Set(["colspan", "rowspan", "headers", "scope", "abbr"]),
  iframe: new Set(["src", "srcdoc", "name", "sandbox", "allow", "allowfullscreen", "width", "height", "loading", "referrerpolicy"]),
  video: new Set(["src", "controls", "autoplay", "loop", "muted", "poster", "preload", "width", "height", "crossorigin", "playsinline"]),
  audio: new Set(["src", "controls", "autoplay", "loop", "muted", "preload", "crossorigin"]),
  source: new Set(["src", "type", "srcset", "sizes", "media"]),
  ol: new Set(["reversed", "start", "type"]),
  li: new Set(["value"]),
  html: new Set(["lang", "xmlns"]),
  body: new Set(["onload", "onunload"]),
  style: new Set(["media", "type"]),
  p: new Set([]),
  div: new Set([]),
  span: new Set([]),
  h1: new Set([]), h2: new Set([]), h3: new Set([]), h4: new Set([]), h5: new Set([]), h6: new Set([]),
  head: new Set([]),
  header: new Set([]), footer: new Set([]), main: new Set([]), nav: new Set([]), section: new Set([]), article: new Set([]), aside: new Set([]),
  ul: new Set([]),
  br: new Set([]),
  hr: new Set([]),
  pre: new Set([]),
  code: new Set([]),
  em: new Set([]),
  strong: new Set([]),
  blockquote: new Set(["cite"]),
  details: new Set(["open"]),
  summary: new Set([]),
  dialog: new Set(["open"]),
  canvas: new Set(["width", "height"]),
  col: new Set(["span"]),
  colgroup: new Set(["span"]),
};

function isValidAttribute(tagName: string, attrName: string): boolean {
  // Global attributes
  if (GLOBAL_ATTRIBUTES.has(attrName)) return true;
  // data-* attributes
  if (attrName.startsWith("data-")) return true;
  // aria-* attributes
  if (attrName.startsWith("aria-")) return true;
  // Event handlers
  if (EVENT_ATTRIBUTES.has(attrName)) return true;
  // Element-specific
  const elemAttrs = ELEMENT_ATTRIBUTES[tagName];
  if (elemAttrs && elemAttrs.has(attrName)) return true;
  // If element not in our map, be lenient
  if (!ELEMENT_ATTRIBUTES[tagName]) return true;
  return false;
}

function findClosestAttribute(invalid: string, tagName: string): string | null {
  const candidates = new Set<string>();
  for (const attr of GLOBAL_ATTRIBUTES) candidates.add(attr);
  const elemAttrs = ELEMENT_ATTRIBUTES[tagName];
  if (elemAttrs) {
    for (const attr of elemAttrs) candidates.add(attr);
  }

  let bestMatch: string | null = null;
  let bestScore = Infinity;
  for (const valid of candidates) {
    const dist = levenshtein(invalid, valid);
    if (dist < bestScore && dist <= 2) {
      bestScore = dist;
      bestMatch = valid;
    }
  }
  return bestMatch;
}

// HTML lint
function lintHtml(code: string): LintMessage[] {
  const messages: LintMessage[] = [];
  const lines = code.split("\n");

  const openTags: Array<{ tag: string; line: number }> = [];
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)([^>]*?)\/?>/g;
  const attrRegex = /([a-zA-Z][a-zA-Z0-9-]*)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]*))?/g;

  lines.forEach((line, lineIndex) => {
    let match;
    tagRegex.lastIndex = 0;
    while ((match = tagRegex.exec(line)) !== null) {
      const fullMatch = match[0];
      const tagName = match[1].toLowerCase();
      const attrsString = match[2] || "";

      // Check for invalid tag names
      if (!fullMatch.startsWith("<!") && !VALID_HTML_ELEMENTS.has(tagName)) {
        const suggestion = findClosestTag(tagName);
        const suggestionText = suggestion ? ` <${suggestion}> の間違いですか？` : "";
        messages.push({
          line: lineIndex + 1,
          col: match.index + 1,
          message: `<${tagName}> は有効なHTML要素ではありません。${suggestionText}`,
          type: "error",
        });
        continue;
      }

      // Check attributes on opening tags
      if (!fullMatch.startsWith("</") && attrsString.trim()) {
        let attrMatch;
        attrRegex.lastIndex = 0;
        while ((attrMatch = attrRegex.exec(attrsString)) !== null) {
          const attrName = attrMatch[1].toLowerCase();
          if (!isValidAttribute(tagName, attrName)) {
            const suggestion = findClosestAttribute(attrName, tagName);
            const suggestionText = suggestion ? ` ${suggestion} の間違いですか？` : "";
            messages.push({
              line: lineIndex + 1,
              col: match.index + fullMatch.indexOf(attrMatch[1]) + 1,
              message: `<${tagName}> の属性 "${attrName}" は無効です。${suggestionText}`,
              type: "warning",
            });
          }
        }
      }

      if (fullMatch.startsWith("</")) {
        // Closing tag
        const lastOpen = openTags.findLast((t) => t.tag === tagName);
        if (lastOpen) {
          openTags.splice(openTags.indexOf(lastOpen), 1);
        } else {
          messages.push({
            line: lineIndex + 1,
            col: match.index + 1,
            message: `対応する開始タグがない </${tagName}> があります`,
            type: "error",
          });
        }
      } else if (!fullMatch.endsWith("/>") && !VOID_ELEMENTS.has(tagName)) {
        // Opening tag (not self-closing and not void)
        openTags.push({ tag: tagName, line: lineIndex + 1 });
      }
    }
  });

  // Report unclosed tags
  for (const unclosed of openTags) {
    messages.push({
      line: unclosed.line,
      col: 1,
      message: `<${unclosed.tag}> の閉じタグがありません`,
      type: "warning",
    });
  }

  return messages;
}

// Common CSS properties
const VALID_CSS_PROPERTIES = new Set([
  "align-content", "align-items", "align-self", "all", "animation", "animation-delay",
  "animation-direction", "animation-duration", "animation-fill-mode", "animation-iteration-count",
  "animation-name", "animation-play-state", "animation-timing-function", "aspect-ratio",
  "backdrop-filter", "backface-visibility", "background", "background-attachment", "background-blend-mode",
  "background-clip", "background-color", "background-image", "background-origin", "background-position",
  "background-repeat", "background-size", "border", "border-bottom", "border-bottom-color",
  "border-bottom-left-radius", "border-bottom-right-radius", "border-bottom-style", "border-bottom-width",
  "border-collapse", "border-color", "border-image", "border-left", "border-left-color",
  "border-left-style", "border-left-width", "border-radius", "border-right", "border-right-color",
  "border-right-style", "border-right-width", "border-spacing", "border-style", "border-top",
  "border-top-color", "border-top-left-radius", "border-top-right-radius", "border-top-style",
  "border-top-width", "border-width", "bottom", "box-decoration-break", "box-shadow", "box-sizing",
  "caption-side", "caret-color", "clear", "clip", "clip-path", "color", "column-count",
  "column-fill", "column-gap", "column-rule", "column-span", "column-width", "columns", "container",
  "container-name", "container-type", "content", "counter-increment", "counter-reset", "cursor",
  "direction", "display", "empty-cells", "filter", "flex", "flex-basis", "flex-direction",
  "flex-flow", "flex-grow", "flex-shrink", "flex-wrap", "float", "font", "font-family",
  "font-feature-settings", "font-kerning", "font-size", "font-size-adjust", "font-stretch",
  "font-style", "font-variant", "font-weight", "gap", "grid", "grid-area", "grid-auto-columns",
  "grid-auto-flow", "grid-auto-rows", "grid-column", "grid-column-end", "grid-column-start",
  "grid-gap", "grid-row", "grid-row-end", "grid-row-start", "grid-template", "grid-template-areas",
  "grid-template-columns", "grid-template-rows", "height", "hyphens", "image-rendering",
  "inset", "inset-block", "inset-inline", "isolation", "justify-content", "justify-items",
  "justify-self", "left", "letter-spacing", "line-height", "list-style", "list-style-image",
  "list-style-position", "list-style-type", "margin", "margin-block", "margin-bottom",
  "margin-inline", "margin-left", "margin-right", "margin-top", "max-height", "max-width",
  "min-height", "min-width", "mix-blend-mode", "object-fit", "object-position", "opacity",
  "order", "orphans", "outline", "outline-color", "outline-offset", "outline-style", "outline-width",
  "overflow", "overflow-wrap", "overflow-x", "overflow-y", "padding", "padding-block",
  "padding-bottom", "padding-inline", "padding-left", "padding-right", "padding-top",
  "page-break-after", "page-break-before", "page-break-inside", "perspective", "perspective-origin",
  "place-content", "place-items", "place-self", "pointer-events", "position", "quotes",
  "resize", "right", "rotate", "row-gap", "scale", "scroll-behavior", "scroll-margin",
  "scroll-padding", "scroll-snap-align", "scroll-snap-type", "tab-size", "table-layout",
  "text-align", "text-align-last", "text-decoration", "text-decoration-color", "text-decoration-line",
  "text-decoration-style", "text-decoration-thickness", "text-indent", "text-overflow",
  "text-shadow", "text-transform", "text-underline-offset", "text-wrap", "top", "touch-action",
  "transform", "transform-origin", "transform-style", "transition", "transition-delay",
  "transition-duration", "transition-property", "transition-timing-function", "translate",
  "unicode-bidi", "user-select", "vertical-align", "visibility", "white-space", "widows",
  "width", "will-change", "word-break", "word-spacing", "word-wrap", "writing-mode", "z-index",
]);

// Common CSS values for key properties
const CSS_PROPERTY_VALUES: Record<string, Set<string>> = {
  display: new Set(["none", "block", "inline", "inline-block", "flex", "inline-flex", "grid", "inline-grid", "table", "table-row", "table-cell", "contents", "list-item", "flow-root"]),
  position: new Set(["static", "relative", "absolute", "fixed", "sticky"]),
  "flex-direction": new Set(["row", "row-reverse", "column", "column-reverse"]),
  "flex-wrap": new Set(["nowrap", "wrap", "wrap-reverse"]),
  "justify-content": new Set(["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly", "start", "end"]),
  "align-items": new Set(["flex-start", "flex-end", "center", "baseline", "stretch", "start", "end"]),
  "align-content": new Set(["flex-start", "flex-end", "center", "space-between", "space-around", "stretch", "start", "end"]),
  "text-align": new Set(["left", "right", "center", "justify", "start", "end"]),
  "text-decoration": new Set(["none", "underline", "overline", "line-through"]),
  "text-transform": new Set(["none", "capitalize", "uppercase", "lowercase"]),
  float: new Set(["none", "left", "right", "inline-start", "inline-end"]),
  clear: new Set(["none", "left", "right", "both", "inline-start", "inline-end"]),
  overflow: new Set(["visible", "hidden", "scroll", "auto", "clip"]),
  "overflow-x": new Set(["visible", "hidden", "scroll", "auto", "clip"]),
  "overflow-y": new Set(["visible", "hidden", "scroll", "auto", "clip"]),
  visibility: new Set(["visible", "hidden", "collapse"]),
  "box-sizing": new Set(["content-box", "border-box"]),
  cursor: new Set(["auto", "default", "none", "pointer", "crosshair", "move", "text", "wait", "help", "not-allowed", "grab", "grabbing"]),
  "white-space": new Set(["normal", "nowrap", "pre", "pre-wrap", "pre-line", "break-spaces"]),
  "word-break": new Set(["normal", "break-all", "keep-all", "break-word"]),
  "font-style": new Set(["normal", "italic", "oblique"]),
  "font-weight": new Set(["normal", "bold", "bolder", "lighter", "100", "200", "300", "400", "500", "600", "700", "800", "900"]),
  "list-style-type": new Set(["none", "disc", "circle", "square", "decimal", "lower-alpha", "upper-alpha", "lower-roman", "upper-roman"]),
};

function findClosestCssProperty(invalid: string): string | null {
  let bestMatch: string | null = null;
  let bestScore = Infinity;
  for (const valid of VALID_CSS_PROPERTIES) {
    const dist = levenshtein(invalid, valid);
    if (dist < bestScore && dist <= 2) {
      bestScore = dist;
      bestMatch = valid;
    }
  }
  return bestMatch;
}

function findClosestCssValue(invalid: string, property: string): string | null {
  const validValues = CSS_PROPERTY_VALUES[property];
  if (!validValues) return null;
  let bestMatch: string | null = null;
  let bestScore = Infinity;
  for (const valid of validValues) {
    const dist = levenshtein(invalid, valid);
    if (dist < bestScore && dist <= 2) {
      bestScore = dist;
      bestMatch = valid;
    }
  }
  return bestMatch;
}

// CSS lint
function lintCss(code: string): LintMessage[] {
  const messages: LintMessage[] = [];
  const lines = code.split("\n");
  let braceDepth = 0;
  let inComment = false;

  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim();

    // Track multi-line comments
    if (inComment) {
      if (trimmed.includes("*/")) inComment = false;
      return;
    }
    if (trimmed.startsWith("/*") && !trimmed.includes("*/")) {
      inComment = true;
      return;
    }
    if (!trimmed || trimmed.startsWith("/*") || trimmed.startsWith("//")) return;

    for (const ch of trimmed) {
      if (ch === "{") braceDepth++;
      if (ch === "}") braceDepth--;
    }

    // Check property declarations inside rules
    if (braceDepth > 0 && trimmed.includes(":") && !trimmed.startsWith("@") && !trimmed.endsWith("{")) {
      const colonIndex = trimmed.indexOf(":");
      const propName = trimmed.substring(0, colonIndex).trim().toLowerCase();
      const rawValue = trimmed.substring(colonIndex + 1).replace(/;$/, "").trim().toLowerCase();

      // Skip CSS custom properties (--var-name)
      if (!propName.startsWith("--")) {
        // Check property name
        if (propName && !VALID_CSS_PROPERTIES.has(propName)) {
          const suggestion = findClosestCssProperty(propName);
          const suggestionText = suggestion ? ` ${suggestion} の間違いですか？` : "";
          messages.push({
            line: lineIndex + 1,
            col: 1,
            message: `CSS プロパティ "${propName}" は無効です。${suggestionText}`,
            type: "error",
          });
        }

        // Check property values for known properties
        if (rawValue && CSS_PROPERTY_VALUES[propName]) {
          // Only check simple single-word values (not functions, numbers with units, etc.)
          const simpleValue = rawValue.split(/\s/)[0];
          if (simpleValue && !simpleValue.match(/^[0-9]/) && !simpleValue.includes("(") && !simpleValue.startsWith("#") && !simpleValue.startsWith("var")) {
            if (!CSS_PROPERTY_VALUES[propName].has(simpleValue) && simpleValue !== "inherit" && simpleValue !== "initial" && simpleValue !== "unset" && simpleValue !== "revert") {
              const suggestion = findClosestCssValue(simpleValue, propName);
              const suggestionText = suggestion ? ` ${suggestion} の間違いですか？` : "";
              messages.push({
                line: lineIndex + 1,
                col: colonIndex + 2,
                message: `"${propName}" の値 "${simpleValue}" は無効な可能性があります。${suggestionText}`,
                type: "warning",
              });
            }
          }
        }
      }

      // Check for missing semicolons
      if (!trimmed.endsWith(";") && !trimmed.endsWith("{") && !trimmed.endsWith("}") && !trimmed.endsWith(",")) {
        messages.push({
          line: lineIndex + 1,
          col: trimmed.length,
          message: "セミコロン (;) が抜けている可能性があります",
          type: "warning",
        });
      }
    }
  });

  if (braceDepth > 0) {
    messages.push({
      line: lines.length,
      col: 1,
      message: `閉じ括弧 } が ${braceDepth} 個足りません`,
      type: "error",
    });
  } else if (braceDepth < 0) {
    messages.push({
      line: lines.length,
      col: 1,
      message: `開き括弧 { が ${Math.abs(braceDepth)} 個足りません`,
      type: "error",
    });
  }

  return messages;
}

// JS built-in objects and their methods/properties
const JS_GLOBALS: Record<string, Set<string>> = {
  console: new Set(["log", "info", "warn", "error", "debug", "table", "clear", "time", "timeEnd", "timeLog", "group", "groupEnd", "count", "countReset", "assert", "dir", "trace"]),
  document: new Set(["getElementById", "getElementsByClassName", "getElementsByTagName", "querySelector", "querySelectorAll", "createElement", "createTextNode", "createDocumentFragment", "body", "head", "title", "URL", "cookie", "readyState", "addEventListener", "removeEventListener", "write", "writeln", "open", "close", "forms", "images", "links", "scripts"]),
  Math: new Set(["abs", "ceil", "floor", "round", "max", "min", "pow", "sqrt", "random", "sign", "trunc", "PI", "E", "log", "log2", "log10", "sin", "cos", "tan", "atan", "atan2"]),
  JSON: new Set(["parse", "stringify"]),
  Array: new Set(["isArray", "from", "of"]),
  Object: new Set(["keys", "values", "entries", "assign", "freeze", "create", "defineProperty", "getPrototypeOf", "hasOwn"]),
  Promise: new Set(["all", "allSettled", "any", "race", "resolve", "reject"]),
  Number: new Set(["isFinite", "isInteger", "isNaN", "parseFloat", "parseInt", "MAX_SAFE_INTEGER", "MIN_SAFE_INTEGER"]),
  String: new Set(["fromCharCode", "fromCodePoint", "raw"]),
  Date: new Set(["now", "parse", "UTC"]),
  window: new Set(["alert", "confirm", "prompt", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "requestAnimationFrame", "cancelAnimationFrame", "fetch", "localStorage", "sessionStorage", "location", "history", "navigator", "innerWidth", "innerHeight", "scrollTo", "scrollBy", "addEventListener", "removeEventListener", "open", "close", "print", "getComputedStyle"]),
  localStorage: new Set(["getItem", "setItem", "removeItem", "clear", "key", "length"]),
  sessionStorage: new Set(["getItem", "setItem", "removeItem", "clear", "key", "length"]),
};

// Common array instance methods
const ARRAY_METHODS = new Set([
  "push", "pop", "shift", "unshift", "splice", "slice", "concat",
  "indexOf", "lastIndexOf", "includes", "find", "findIndex", "findLast", "findLastIndex",
  "filter", "map", "reduce", "reduceRight", "forEach", "every", "some", "flat", "flatMap",
  "sort", "reverse", "join", "fill", "copyWithin", "at", "entries", "keys", "values",
  "length", "toString",
]);

// Common string instance methods
const STRING_METHODS = new Set([
  "charAt", "charCodeAt", "codePointAt", "concat", "includes", "endsWith", "startsWith",
  "indexOf", "lastIndexOf", "match", "matchAll", "normalize", "padEnd", "padStart",
  "repeat", "replace", "replaceAll", "search", "slice", "split", "substring",
  "toLocaleLowerCase", "toLocaleUpperCase", "toLowerCase", "toUpperCase", "trim",
  "trimEnd", "trimStart", "at", "length", "toString", "valueOf",
]);

// Common element methods (for DOM)
const ELEMENT_METHODS = new Set([
  "addEventListener", "removeEventListener", "getAttribute", "setAttribute", "removeAttribute",
  "hasAttribute", "classList", "className", "id", "innerHTML", "innerText", "textContent",
  "outerHTML", "style", "tagName", "children", "childNodes", "parentElement", "parentNode",
  "firstChild", "lastChild", "firstElementChild", "lastElementChild",
  "nextSibling", "previousSibling", "nextElementSibling", "previousElementSibling",
  "appendChild", "removeChild", "insertBefore", "replaceChild", "cloneNode",
  "contains", "closest", "matches", "querySelector", "querySelectorAll",
  "getBoundingClientRect", "scrollIntoView", "focus", "blur", "click",
  "remove", "before", "after", "prepend", "append", "replaceWith",
  "dataset", "value", "checked", "disabled", "href", "src", "alt",
]);

// classList methods
const CLASSLIST_METHODS = new Set(["add", "remove", "toggle", "contains", "replace", "item", "length"]);

function findClosestInSet(invalid: string, validSet: Set<string>): string | null {
  let bestMatch: string | null = null;
  let bestScore = Infinity;
  for (const valid of validSet) {
    const dist = levenshtein(invalid, valid);
    if (dist < bestScore && dist <= 3) {
      bestScore = dist;
      bestMatch = valid;
    }
  }
  return bestMatch;
}

// JS lint
function lintJs(code: string): LintMessage[] {
  const messages: LintMessage[] = [];

  // 1. Syntax check
  try {
    new Function(code);
  } catch (e) {
    if (e instanceof SyntaxError) {
      const lineMatch = e.message.match(/line (\d+)/i);
      const line = lineMatch ? parseInt(lineMatch[1], 10) : 1;
      messages.push({
        line,
        col: 1,
        message: `構文エラー: ${e.message}`,
        type: "error",
      });
    }
  }

  // 2. Method/property typo detection
  const lines = code.split("\n");
  const dotAccessRegex = /\b([a-zA-Z_$][a-zA-Z0-9_$]*)\.([a-zA-Z_$][a-zA-Z0-9_$]*)/g;

  // Track declared variables
  const declaredVars = new Set<string>(["undefined", "null", "true", "false", "NaN", "Infinity"]);
  const declRegex = /\b(?:const|let|var|function)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;

  lines.forEach((line) => {
    let declMatch;
    declRegex.lastIndex = 0;
    while ((declMatch = declRegex.exec(line)) !== null) {
      declaredVars.add(declMatch[1]);
    }
    // Also track for...of/in and parameters
    const paramRegex = /\b(?:for\s*\(\s*(?:const|let|var)\s+)([a-zA-Z_$][a-zA-Z0-9_$]*)/g;
    let paramMatch;
    while ((paramMatch = paramRegex.exec(line)) !== null) {
      declaredVars.add(paramMatch[1]);
    }
  });

  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

    let match;
    dotAccessRegex.lastIndex = 0;
    while ((match = dotAccessRegex.exec(line)) !== null) {
      const obj = match[1];
      const prop = match[2];

      // Check global object methods
      if (JS_GLOBALS[obj]) {
        if (!JS_GLOBALS[obj].has(prop)) {
          const suggestion = findClosestInSet(prop, JS_GLOBALS[obj]);
          if (suggestion) {
            messages.push({
              line: lineIndex + 1,
              col: match.index + obj.length + 2,
              message: `${obj}.${prop} は存在しません。${obj}.${suggestion} の間違いですか？`,
              type: "error",
            });
          }
        }
      }

      // Check common array/string/element method typos on any object
      if (!JS_GLOBALS[obj] && obj !== "classList") {
        // Check if it looks like an array method typo
        const arraySuggestion = findClosestInSet(prop, ARRAY_METHODS);
        const stringSuggestion = findClosestInSet(prop, STRING_METHODS);
        const elementSuggestion = findClosestInSet(prop, ELEMENT_METHODS);

        // Only suggest if the prop doesn't exist in any common set and there's a close match
        if (!ARRAY_METHODS.has(prop) && !STRING_METHODS.has(prop) && !ELEMENT_METHODS.has(prop)) {
          const bestSuggestion = arraySuggestion || stringSuggestion || elementSuggestion;
          if (bestSuggestion && levenshtein(prop, bestSuggestion) <= 2) {
            messages.push({
              line: lineIndex + 1,
              col: match.index + obj.length + 2,
              message: `.${prop} は存在しない可能性があります。.${bestSuggestion} の間違いですか？`,
              type: "warning",
            });
          }
        }
      }

      // Check classList methods
      if (obj === "classList") {
        if (!CLASSLIST_METHODS.has(prop)) {
          const suggestion = findClosestInSet(prop, CLASSLIST_METHODS);
          const suggestionText = suggestion ? ` classList.${suggestion} の間違いですか？` : "";
          messages.push({
            line: lineIndex + 1,
            col: match.index + obj.length + 2,
            message: `classList.${prop} は存在しません。${suggestionText}`,
            type: "error",
          });
        }
      }
    }

    // Check for common typos in standalone identifiers (not after dot)
    const identRegex = /\b(consle|docuemnt|doucment|widnow|matH|aelrt|promtp|localSotrage|seTimeout|setInteval)\b/g;
    const typoMap: Record<string, string> = {
      consle: "console", docuemnt: "document", doucment: "document",
      widnow: "window", matH: "Math", aelrt: "alert",
      promtp: "prompt", localSotrage: "localStorage",
      seTimeout: "setTimeout", setInteval: "setInterval",
    };

    let identMatch;
    while ((identMatch = identRegex.exec(line)) !== null) {
      const typo = identMatch[1];
      const correct = typoMap[typo];
      if (correct) {
        messages.push({
          line: lineIndex + 1,
          col: identMatch.index + 1,
          message: `"${typo}" は未定義です。${correct} の間違いですか？`,
          type: "error",
        });
      }
    }
  });

  return messages;
}

function createLinter(tab: TabKey, onProblems: (msgs: LintMessage[]) => void) {
  return linter((view) => {
    const code = view.state.doc.toString();
    let messages: LintMessage[] = [];

    if (tab === "html") {
      messages = lintHtml(code);
    } else if (tab === "css") {
      messages = lintCss(code);
    } else if (tab === "js") {
      messages = lintJs(code);
    }

    if (tab !== "html") {
      messages.push(...checkFullWidthChars(code, {
        lineCommentPrefixes: tab === "js" ? ["//"] : [],
        blockCommentPairs: [["/*", "*/"]],
      }));
    }
    onProblems(messages);

    const diagnostics: Diagnostic[] = [];
    for (const msg of messages) {
      const lineNum = Math.max(1, Math.min(msg.line, view.state.doc.lines));
      const line = view.state.doc.line(lineNum);
      const from = line.from + Math.min(msg.col - 1, line.length);
      diagnostics.push({
        from,
        to: Math.min(from + 1, line.to),
        severity: msg.type === "error" ? "error" : "warning",
        message: msg.message,
      });
    }

    return diagnostics;
  });
}

const TAB_KEYS = ["html", "css", "js"] as const;
const PREVIEW_WIDTHS = [
  { label: "Mobile 375px", width: "375px" },
  { label: "Tablet 768px", width: "768px" },
  { label: "100%", width: "100%" },
] as const;
const PREVIEW_DELAY_MS = 600;
const CONSOLE_LIMIT = 200;
const FONT_SIZES = [12, 14, 16, 18];
const toolbarButton = `${playgroundButton} shrink-0 whitespace-nowrap max-sm:px-1.5 max-sm:text-xs`;

const editorTheme = EditorView.theme({
  "&": { height: "320px" },
  ".cm-content": { fontFamily: "ui-monospace, monospace", lineHeight: "1.6", padding: "8px 0" },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 8px 0 12px" },
  ".cm-scroller": { overflow: "auto" },
});
const textSize = (size: number) => EditorView.theme({ "&": { fontSize: `${size}px` } });
const hint = (enabled: boolean, code: string) => enabled && code ? cmPlaceholder(code) : [];
const wrapping = (enabled: boolean) => enabled ? EditorView.lineWrapping : [];

interface EditorTabState {
  state: EditorState;
  scroll?: ReturnType<EditorView["scrollSnapshot"]>;
}

export function CodePlayground(props: CodePlaygroundProps) {
  const { defaultHtml = "<h1>Hello World</h1>", defaultCss = "", defaultJs = "", mode = "all", storageKey } = props;
  const key = JSON.stringify([mode, storageKey, defaultHtml, defaultCss, defaultJs]);
  return <PlaygroundSession key={key} mode={mode} storageKey={storageKey} templates={props.templates}
    defaultHtml={defaultHtml} defaultCss={defaultCss} defaultJs={defaultJs} />;
}

function PlaygroundSession({
  defaultHtml, defaultCss, defaultJs, mode, storageKey, templates,
}: Required<Pick<CodePlaygroundProps, "defaultHtml" | "defaultCss" | "defaultJs" | "mode">> &
  Pick<CodePlaygroundProps, "storageKey" | "templates">) {
  const id = useId();
  const isLight = useDocumentTheme() === "light";
  const defaults = useMemo(() => ({ html: defaultHtml, css: defaultCss, js: defaultJs }), [defaultHtml, defaultCss, defaultJs]);
  const defaultsHash = useMemo(() => hashEditorCode(JSON.stringify(defaults)), [defaults]);
  const draftBase = `${mode}:${defaultsHash}`;
  const initialTab = mode === "css" ? "css" : mode === "javascript" ? "js" : "html";
  const tabs: readonly TabKey[] = mode === "all" ? TAB_KEYS : [initialTab];
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [code, setCode] = useState(defaults);
  const codeRef = useRef(defaults);
  const activeTabRef = useRef<TabKey>(initialTab);
  const rootRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDetailsElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView>(null);
  const statesRef = useRef<Record<TabKey, EditorTabState>>(null);
  const compartments = useMemo(() => ({ hint: new Compartment(), font: new Compartment(), wrap: new Compartment(), theme: new Compartment() }), []);
  const [showHint, setShowHint] = useState(true);
  const [fontSize, setFontSize] = useState(14);
  const [wrap, setWrap] = useState(true);
  const [problems, setProblems] = useState<LintMessage[]>([]);
  const [copyStatus, setCopyStatus] = useState("");
  const [draftNotice, setDraftNotice] = useState("");
  const [ready, setReady] = useState(false);
  const [shared, setShared] = useState(false);
  const [awaitingRun, setAwaitingRun] = useState(false);
  const [autoRun, setAutoRun] = useState(true);
  const [composing, setComposing] = useState(false);
  const [preview, setPreview] = useState<{ id: number; document: string }>();
  const lastRunCode = useRef<PlaygroundCode>(null);
  const runId = useRef(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState<(typeof PREVIEW_WIDTHS)[number]["width"]>("100%");
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [logs, setLogs] = useState<(ConsoleEntry & { sequence: number })[]>([]);
  const logSequence = useRef(0);
  const draft = useRef({ key: "", saved: JSON.stringify(defaults), ready: false, detached: false });

  const runCode = useCallback(() => {
    if (!draft.current.ready || viewRef.current?.composing) return;
    const current = codeRef.current;
    const nextRun = ++runId.current;
    lastRunCode.current = current;
    setAwaitingRun(false);
    setLogs([]);
    setPreview({ id: nextRun, document: createPreviewDocument(current, id, nextRun) });
  }, [id]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    function runShortcut() {
      runCode();
      return true;
    }
    function makeState(tab: TabKey): EditorTabState {
      return { state: EditorState.create({
        doc: defaults[tab],
        extensions: [
          basicSetup, getLanguageExtension(tab), compartments.theme.of(editorThemeExtension(false)), editorTheme, JAPANESE_PHRASES,
          EditorView.contentAttributes.of({ "aria-label": `${getTabInfo(tab).label} エディタ` }),
          compartments.hint.of(hint(true, defaults[tab])),
          compartments.font.of(textSize(14)),
          compartments.wrap.of(wrapping(true)),
          createLinter(tab, setProblems),
          Prec.high(keymap.of([
            { key: "Ctrl-Enter", run: runShortcut },
            { key: "Mod-Enter", run: runShortcut },
            { key: "Shift-Alt-f", run: (view) => formatEditor(view, tab) },
            indentWithTab,
          ])),
          EditorView.domEventObservers({
            compositionstart: () => setComposing(true),
            compositionend: () => setComposing(false),
          }),
          EditorView.updateListener.of((update) => {
            if (!update.docChanged) return;
            const next = { ...codeRef.current, [tab]: update.state.doc.toString() };
            codeRef.current = next;
            setCode(next);
          }),
        ],
      }) };
    }
    const states = { html: makeState("html"), css: makeState("css"), js: makeState("js") };
    const view = new EditorView({ state: states[initialTab].state, parent: containerRef.current });
    statesRef.current = states;
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
      statesRef.current = null;
    };
  }, [compartments, defaults, initialTab, runCode]);

  useLayoutEffect(() => {
    const view = viewRef.current;
    const states = statesRef.current;
    if (!view || !states) return;
    for (const tab of TAB_KEYS) {
      const effects = [
        compartments.hint.reconfigure(hint(showHint, defaults[tab])),
        compartments.font.reconfigure(textSize(fontSize)),
        compartments.wrap.reconfigure(wrapping(wrap)),
        compartments.theme.reconfigure(editorThemeExtension(isLight)),
      ];
      if (tab === activeTabRef.current) view.dispatch({ effects });
      else states[tab].state = states[tab].state.update({ effects }).state;
    }
  }, [compartments, defaults, fontSize, isLight, showHint, wrap]);

  function switchTab(tab: TabKey) {
    const view = viewRef.current;
    const states = statesRef.current;
    const previous = activeTabRef.current;
    if (!view || !states || tab === previous || view.composing) return;
    states[previous] = { state: view.state, scroll: view.scrollSnapshot() };
    activeTabRef.current = tab;
    setActiveTab(tab);
    setProblems([]);
    view.setState(states[tab].state);
    const scroll = states[tab].scroll;
    if (scroll) view.dispatch({ effects: scroll });
  }

  const applyCode = useCallback((next: PlaygroundCode) => {
    const view = viewRef.current;
    const states = statesRef.current;
    if (!view || !states) return;
    const normalized = { ...next };
    for (const tab of TAB_KEYS) {
      const slot = states[tab];
      const active = tab === activeTabRef.current;
      const state = active ? view.state : slot.state;
      const insert = state.toText(next[tab]);
      normalized[tab] = insert.toString();
      if (state.doc.eq(insert)) continue;
      const transaction = state.update({
        changes: { from: 0, to: state.doc.length, insert },
        annotations: isolateHistory.of("full"),
      });
      if (active) view.dispatch(transaction);
      else states[tab] = { state: transaction.state };
    }
    if (TAB_KEYS.every((tab) => codeRef.current[tab] === normalized[tab])) return;
    codeRef.current = normalized;
    setCode(normalized);
  }, []);

  const saveDraft = useCallback(() => {
    const session = draft.current;
    if (!session.ready || session.detached) return;
    const next = JSON.stringify(codeRef.current);
    if (next === session.saved) return;
    const status = writeEditorDraft(session.key, { v: 1, code: next, stdin: "", baseHash: defaultsHash, updatedAt: Date.now() });
    if (status === "saved") session.saved = next;
    else setDraftNotice("下書きを自動保存できませんでした。");
  }, [defaultsHash]);

  useEffect(() => {
    let disposed = false;
    let request = 0;
    const session = draft.current;
    const peers = storageKey ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-playground-draft]"))
      .filter((element) => element.dataset.playgroundDraft === draftBase);
    const ordinal = peers.findIndex((element) => element === rootRef.current);
    session.key = editorDraftKey("javascript", storageKey ?? `${window.location.pathname}:${draftBase}:${ordinal}`);
    const restored = parsePlaygroundCode(readEditorDraft(session.key)?.code ?? null);
    if (restored) {
      applyCode(restored);
      session.saved = JSON.stringify(codeRef.current);
      setDraftNotice("下書きを復元しました。");
    }

    async function loadHash() {
      const current = ++request;
      const hash = window.location.hash;
      if (storageKey && hash.startsWith("#code=")) {
        saveDraft();
        session.ready = false;
        setReady(false);
        setAutoRun(false);
        setAwaitingRun(true);
        setPreview(undefined);
        setLogs([]);
        runId.current++;
        lastRunCode.current = null;
        const payload = await decodeSharedCode(hash);
        if (disposed || current !== request || window.location.hash !== hash) return;
        const next = payload?.lang === "javascript" ? parsePlaygroundCode(payload.code) : null;
        if (next) {
          session.detached = true;
          setShared(true);
          setDraftNotice("");
          applyCode(next);
        } else {
          setDraftNotice("共有リンクを読み込めませんでした。");
        }
      }
      session.ready = true;
      setReady(true);
    }

    void loadHash();
    window.addEventListener("hashchange", loadHash);
    window.addEventListener("pagehide", saveDraft);
    return () => {
      disposed = true;
      window.removeEventListener("hashchange", loadHash);
      window.removeEventListener("pagehide", saveDraft);
      saveDraft();
    };
  }, [applyCode, draftBase, saveDraft, storageKey]);

  useEffect(() => {
    if (!ready || shared || composing) return;
    const timer = window.setTimeout(saveDraft, DRAFT_SAVE_DELAY);
    return () => window.clearTimeout(timer);
  }, [code, composing, ready, saveDraft, shared]);

  useEffect(() => {
    if (!ready || !autoRun || awaitingRun || composing || lastRunCode.current === code) return;
    const timer = window.setTimeout(() => {
      if (codeRef.current === code && lastRunCode.current !== code) runCode();
    }, PREVIEW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoRun, awaitingRun, code, composing, ready, runCode]);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const entry = readConsoleEntry(event.data, id, runId.current);
      if (!entry) return;
      const sequence = ++logSequence.current;
      setLogs((previous) => [...previous.slice(-(CONSOLE_LIMIT - 1)), { ...entry, sequence }]);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [id]);

  function returnToDraft() {
    const url = new URL(window.location.href);
    if (url.hash.startsWith("#code=")) {
      url.hash = "";
      window.history.replaceState(window.history.state, "", url);
    }
    runId.current++;
    lastRunCode.current = null;
    setPreview(undefined);
    setLogs([]);
    draft.current.detached = false;
    setShared(false);
    setAwaitingRun(false);
    applyCode(parsePlaygroundCode(readEditorDraft(draft.current.key)?.code ?? null) ?? defaults);
    draft.current.saved = JSON.stringify(codeRef.current);
    setDraftNotice("下書きに戻りました。");
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(codeRef.current[activeTabRef.current]);
      setCopyStatus("コードをコピーしました。");
    } catch {
      setCopyStatus("コードをコピーできませんでした。");
    }
  }

  const filename = getTabInfo(activeTab).filename;
  return (
    <div ref={rootRef} data-playground-draft={storageKey ? undefined : draftBase} style={editorColors(isLight)} className="playground overflow-hidden rounded-xl border border-[color:var(--editor-border)] bg-[var(--editor-surface)]">
      {templates && <PlaygroundWorkspace code={code} templates={templates} ready={ready && !composing} onLoad={applyCode} />}
      <div className="flex items-center justify-between gap-1 border-b border-[color:var(--editor-border)] bg-[var(--editor-panel)] px-2 py-2 sm:gap-2 sm:px-3">
        {tabs.length > 1 && (
          <select aria-label="編集する言語" value={activeTab} disabled={!ready || composing}
            className={`${playgroundButton} min-w-0 bg-[var(--editor-panel)] px-1 sm:hidden`}
            onChange={(event) => switchTab(event.target.value as TabKey)}>
            {tabs.map((tab) => <option key={tab} value={tab}>{getTabInfo(tab).label}</option>)}
          </select>
        )}
        <div role="group" aria-label="編集する言語" className={tabs.length > 1 ? "hidden gap-1 sm:flex" : "flex min-w-0"}>
          {tabs.map((tab) => {
            const info = getTabInfo(tab);
            return (
              <button key={tab} type="button" aria-pressed={activeTab === tab} disabled={!ready}
                className={`${playgroundButton} inline-flex items-center gap-2`} onClick={() => switchTab(tab)}>
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${info.accent}`} />
                {info.label}
              </button>
            );
          })}
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <label className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-xs text-[color:var(--editor-text)] sm:gap-2 sm:text-sm">
            <input type="checkbox" checked={autoRun} disabled={!ready || awaitingRun}
              onChange={(event) => setAutoRun(event.target.checked)} />
            自動実行
          </label>
          <button type="button" className="min-h-11 cursor-pointer rounded-md bg-emerald-700 px-2 text-sm sm:px-4 font-semibold text-neutral-50 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white disabled:opacity-50"
            disabled={!ready || composing} onClick={runCode}>▶ 実行</button>
          <ExportMenu html={code.html} css={code.css} js={code.js} />
        </div>
      </div>
      {(awaitingRun || shared) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-amber-600 bg-[var(--editor-panel)] px-3 py-2 text-sm text-[color:var(--editor-text)]">
          <p role="status">{awaitingRun ? (shared
            ? "共有コードを読み込みました。内容を確認してから「実行」を押してください。"
            : ready ? "コードを確認してから「実行」を押してください。" : "共有リンクを読み込み中です。")
            : "共有コードを編集中です。下書きは別に保存されています。"}</p>
          {shared && <button type="button" disabled={!ready} className={playgroundButton} onClick={returnToDraft}>下書きに戻る</button>}
        </div>
      )}
      {draftNotice && <p role="status" className="border-b border-[color:var(--editor-border)] px-3 py-2 text-sm text-[color:var(--editor-text)]">{draftNotice}</p>}
      <div className="grid lg:grid-cols-2">
        <section aria-label="コード編集" className="min-w-0 border-b border-[color:var(--editor-border)] lg:border-r lg:border-b-0">
          <div className="playground-editor-toolbar relative flex min-w-0 items-center gap-1 border-b border-[color:var(--editor-border)] px-2 py-2 sm:gap-2 sm:px-3">
            <span className="mr-auto min-w-0 truncate font-mono text-xs text-[color:var(--editor-muted)]" title={filename}>{filename}</span>
            <button type="button" className={toolbarButton} disabled={!ready}
              onClick={() => { if (viewRef.current) openSearchPanel(viewRef.current); }}>検索・置換</button>
            <button type="button" className={toolbarButton} disabled={!ready} onClick={copyCode}>コピー</button>
            <details ref={settingsRef} className="playground-settings"
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !event.currentTarget.open) return;
                event.preventDefault();
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }}>
              <summary className={`${toolbarButton} flex items-center`}>編集設定</summary>
              <div className="flex flex-wrap gap-2 rounded-md border border-[color:var(--editor-border)] bg-[var(--editor-panel)] p-2">
                <button type="button" className={playgroundButton} disabled={!ready || composing} onClick={() => {
                  const view = viewRef.current;
                  if (view && formatEditor(view, activeTab)) {
                    if (settingsRef.current) settingsRef.current.open = false;
                    view.focus();
                  }
                }}>{FORMAT_LABEL}</button>
                <button type="button" className={playgroundButton} disabled={!ready} aria-pressed={showHint} onClick={() => setShowHint(!showHint)}>ヒント</button>
                <button type="button" className={playgroundButton} disabled={!ready} aria-pressed={wrap} onClick={() => setWrap(!wrap)}>折り返し</button>
                <label className="flex items-center gap-1 px-1 text-sm text-[color:var(--editor-text)]">
                  文字サイズ
                  <select className="min-h-11 rounded border border-[color:var(--editor-border)] bg-[var(--editor-panel)] text-[color:var(--editor-text)]" value={fontSize}
                    onChange={(event) => setFontSize(Number(event.target.value))}>
                    {FONT_SIZES.map((size) => <option key={size} value={size}>{size}px</option>)}
                  </select>
                </label>
                <button type="button" className={playgroundButton} disabled={!ready || composing} onClick={() => applyCode(defaults)}>リセット</button>
                <button type="button" className={playgroundButton} disabled={!ready || composing} onClick={() => applyCode({ ...codeRef.current, [activeTab]: "" })}>全消去</button>
              </div>
            </details>
          </div>
          <p role="status" className="sr-only">{copyStatus}</p>
          <div ref={containerRef} inert={!ready} className="bg-[var(--editor-surface)]" />
          {problems.length > 0 && (
            <div className="border-t border-[color:var(--editor-border)] px-3 py-2">
              <h3 className="text-sm font-semibold text-[color:var(--editor-text)]">問題 {problems.length} 件</h3>
              <ul tabIndex={0} aria-label="問題の一覧" className="mt-1 max-h-32 space-y-1 overflow-auto text-xs text-[color:var(--editor-text)]">
                {problems.map((problem, index) => (
                  <li key={index} className="break-words">{problem.line}:{problem.col} {problem.type === "error" ? "エラー" : "警告"} {problem.message}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
        <section aria-label="プレビューとコンソール" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--editor-border)] bg-[var(--editor-panel)] px-3 py-2">
            <h3 className="text-sm font-semibold text-[color:var(--editor-text)]">プレビュー</h3>
            <div role="group" aria-label="プレビュー幅" className="flex flex-wrap gap-1">
              {PREVIEW_WIDTHS.map((preset) => (
                <button key={preset.width} type="button" className={playgroundButton}
                  aria-pressed={width === preset.width} onClick={() => setWidth(preset.width)}>{preset.label}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto bg-[var(--editor-bar)]">
            {preview ? <iframe ref={iframeRef} key={preview.id} srcDoc={preview.document} style={{ width }}
              className="mx-auto block h-72 max-w-none border-0 bg-white" sandbox="allow-scripts" title="プレビュー" />
              : <p className="grid h-72 place-items-center px-4 text-center text-sm text-[color:var(--editor-text)]">
                {ready ? "「実行」を押すとプレビューを表示します。" : "プレビューを準備しています。"}
              </p>}
          </div>
          <div className="border-t border-[color:var(--editor-border)] bg-[var(--editor-panel)] px-3 py-1">
            <div className="flex items-center justify-between gap-2">
              <button type="button" className={playgroundButton} aria-expanded={consoleOpen} aria-controls={`${id}-console`}
                onClick={() => setConsoleOpen(!consoleOpen)}>
                Console <span className="ml-1 rounded-full bg-[var(--editor-bar)] px-1.5 tabular-nums">{logs.length}</span>
              </button>
              <button type="button" className={playgroundButton} disabled={logs.length === 0} onClick={() => setLogs([])}>クリア</button>
            </div>
            <div id={`${id}-console`} hidden={!consoleOpen}>
              {logs.length === 0 ? <p className="py-2 text-xs text-[color:var(--editor-muted)]">ログはありません。</p> : (
                <ol tabIndex={0} aria-label="コンソールログ" className="max-h-40 overflow-auto py-1 font-mono text-xs">
                  {logs.map(({ sequence, type, level, args, line }) => (
                    <li key={sequence} data-level={level} className="playground-log flex gap-2 border-t border-[color:var(--editor-border)] py-1.5 text-[color:var(--editor-text)]">
                      <span className="shrink-0 font-semibold">{type === "unhandledrejection" ? "promise" : level}</span>
                      <span className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">{args.join(" ")}{line ? ` (行 ${line})` : ""}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
