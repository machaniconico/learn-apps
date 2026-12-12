import { describe, expect, it } from "vitest";
import { compressToEncodedURIComponent } from "lz-string";
import { decodeSharedCode, encodeSharedCode, type SharedCode } from "../url-share";

const base: SharedCode = { v: 1, lang: "rust", code: 'fn main() { println!("Hello!"); }' };
const hashFor = (value: unknown) => `#code=v1:${compressToEncodedURIComponent(JSON.stringify(value))}`;

describe("URL sharing", () => {
  it.each([
    base,
    { ...base, code: '// 日本語 🦀\nprintln!("こんにちは");', stdin: "入力\n🍵", title: "試す：百円" },
    { ...base, code: "", stdin: "", title: "" },
  ])("round-trips $code", async (payload) => {
    const result = await encodeSharedCode(payload);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.hash).toMatch(/^#code=v1:/);
    expect(await decodeSharedCode(result.hash)).toEqual(payload);
  });

  it("accepts exactly 50,000 characters and rejects a longer payload", async () => {
    const code = "a".repeat(50_000);
    expect(await decodeSharedCode(hashFor({ ...base, code }))).toEqual({ ...base, code });
    const oversized = { ...base, code, stdin: "a" };
    await expect(encodeSharedCode(oversized)).resolves.toMatchObject({ ok: false, error: expect.stringContaining("ファイル") });
    await expect(decodeSharedCode(hashFor(oversized))).resolves.toBeNull();
  });

  it("enforces the compressed size limit even when the source fits", async () => {
    const code = Array.from({ length: 20_000 }, (_, index) => String.fromCharCode(0x4e00 + index)).join("");
    await expect(encodeSharedCode({ ...base, code })).resolves.toMatchObject({ ok: false, error: expect.stringContaining("ファイル") });
    await expect(decodeSharedCode(hashFor({ ...base, code }))).resolves.toBeNull();
  });

  it.each(["#code=v1:", "#code=v1:💢", "#code=v2:aaaa", "#other", "#code=v1:broken"])("rejects %s", async (hash) => {
    await expect(decodeSharedCode(hash)).resolves.toBeNull();
  });

  it("rejects altered hashes, unknown versions, non-JSON payloads, and invalid fields", async () => {
    for (const hash of [
      hashFor(base) + "a",
      hashFor({ ...base, v: 2 }),
      hashFor({ ...base, stdin: [] }),
      hashFor({ ...base, lang: "../rust" }),
      `#code=v1:${compressToEncodedURIComponent("{unfinished")}`,
    ]) {
      await expect(decodeSharedCode(hash)).resolves.toBeNull();
    }
  });
});
