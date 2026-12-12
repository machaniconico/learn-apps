/* global importScripts, loadPyodide */
const indexURL = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
let runtimePromise;

function loadRuntime() {
  runtimePromise ??= Promise.resolve().then(async () => {
    importScripts(`${indexURL}pyodide.js`);
    const pyodide = await loadPyodide({ indexURL });
    const run = pyodide.runPython(`
import io
import json
import sys
import traceback
from types import ModuleType

def _run_playground(source, stdin):
    remaining = 200_000
    truncated = False

    class Output(io.StringIO):
        def write(self, text):
            nonlocal remaining, truncated
            length = len(text)
            if length > remaining:
                truncated = True
            part = text[:remaining]
            super().write(part)
            remaining -= len(part)
            return length

        # Keep the captured output available even if user code closes sys.stdout.
        def close(self):
            pass

    out, err = Output(), Output()
    saved_streams = sys.stdout, sys.stderr, sys.stdin
    saved_main = sys.modules.get("__main__")
    main = ModuleType("__main__")
    failed = False
    try:
        sys.stdout, sys.stderr, sys.stdin = out, err, io.StringIO(stdin)
        sys.modules["__main__"] = main
        exec(compile(source, "<playground>", "exec", dont_inherit=True), main.__dict__)
    except BaseException as error:
        if not isinstance(error, SystemExit) or error.code not in (None, 0):
            failed = True
            traceback.print_exception(error, file=err)
    finally:
        sys.stdout, sys.stderr, sys.stdin = saved_streams
        if saved_main is None:
            sys.modules.pop("__main__", None)
        else:
            sys.modules["__main__"] = saved_main

    warnings = "\\n[出力が上限の200,000文字を超えたため、省略しました。]" if truncated else ""
    return json.dumps({
        "stdout": out.getvalue(),
        "stderr": err.getvalue() + warnings,
        "exitCode": 1 if failed else 0,
        "status": "runtime_error" if failed else "success",
    })

_run_playground
`);
    return { pyodide, run };
  });
  return runtimePromise;
}

self.onmessage = async ({ data: { id, code, stdin } }) => {
  try {
    self.postMessage({ id, phase: "loading" });
    const { pyodide, run } = await loadRuntime();
    self.postMessage({ id, phase: "packages" });
    await pyodide.loadPackagesFromImports(code);
    self.postMessage({ id, phase: "running" });
    self.postMessage({ id, result: JSON.parse(run(code, stdin)) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
