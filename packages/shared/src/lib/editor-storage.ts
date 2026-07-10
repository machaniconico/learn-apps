// FNV-1a (32-bit) hash of `source`, rendered in base36 and appended to `prefix`,
// to derive the localStorage autosave key for an editor. `prefix` carries each
// caller's exact separator (e.g. "ruby-editor-", "sql-editor:") so the produced
// string stays byte-for-byte identical to the twelve wrappers that previously
// inlined this hash — existing users' saved code must not be orphaned.
export function storageKeyFor(prefix: string, source: string): string {
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) {
    hash = Math.imul(hash ^ source.charCodeAt(i), 16777619);
  }
  return `${prefix}${(hash >>> 0).toString(36)}`;
}
