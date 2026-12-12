import { afterEach, describe, expect, it, vi } from "vitest";
import { executeCode } from "../code-runner";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("executeCode", () => {
  it("classifies legacy compile and timeout responses", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(Response.json({ stdout: "", stderr: "compiler details", error: "Compilation Error" }))
      .mockResolvedValueOnce(Response.json({ stdout: "partial", error: "Time Limit Exceeded" })));
    expect(await executeCode("rust", "")).toMatchObject({
      status: "compile_error", stdout: "", stderr: "", compilationError: "compiler details",
    });
    expect(await executeCode("rust", "")).toMatchObject({ status: "timeout", stdout: "partial" });
  });

  it("preserves exit code and separates streams", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({
      status: "runtime_error", stdout: "before\n", stderr: "details\n", exitCode: 42,
    })));
    expect(await executeCode("rust", "")).toMatchObject({
      status: "runtime_error", exitCode: 42, stdout: "before\n", stderr: "details\n",
      durationMs: expect.any(Number),
    });
  });

  it("distinguishes a cancelled wait from the client timeout", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn((_url: string, { signal }: RequestInit) => new Promise(
      (_resolve, reject) => signal?.addEventListener("abort", () => reject(signal.reason)),
    )));
    const controller = new AbortController();
    const stopped = executeCode("rust", "", "", controller.signal);
    controller.abort();
    expect(await stopped).toMatchObject({ status: "cancelled" });
    const timedOut = executeCode("rust", "");
    await vi.advanceTimersByTimeAsync(30_000);
    expect(await timedOut).toMatchObject({ status: "timeout" });
  });

  it("classifies HTTP errors and invalid JSON as infrastructure failures", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(Response.json({ message: "Service unavailable" }, { status: 503 }))
      .mockResolvedValueOnce(new Response("invalid JSON")));
    expect(await executeCode("rust", "")).toMatchObject({
      status: "infrastructure_error", stderr: "Service unavailable",
    });
    expect(await executeCode("rust", "")).toMatchObject({ status: "infrastructure_error" });
  });
});
