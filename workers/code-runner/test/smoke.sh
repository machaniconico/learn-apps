#!/usr/bin/env bash
set -u

if [[ -z "${WORKER_URL:-}" ]]; then
  echo "Usage: WORKER_URL=https://<worker-url> $0" >&2
  exit 2
fi

# SQL is intentionally excluded: it runs in-browser via sql.js, not through this
# Worker/Glot. These are the 11 languages the Worker proxies to Glot.
langs=(c cpp csharp java go ruby php swift kotlin dart rust)

code_for() {
  case "$1" in
    c)
      printf '#include <stdio.h>\nint main(){printf("OK-c\\n");return 0;}'
      ;;
    cpp)
      printf '#include <iostream>\nint main(){std::cout<<"OK-cpp";}'
      ;;
    csharp)
      printf 'using System; class P{static void Main(){Console.WriteLine("OK-csharp");}}'
      ;;
    java)
      printf 'public class Main{public static void main(String[] a){System.out.println("OK-java");}}'
      ;;
    go)
      printf 'package main\nimport "fmt"\nfunc main(){fmt.Println("OK-go")}'
      ;;
    ruby)
      printf 'puts "OK-ruby"'
      ;;
    php)
      printf '<?php echo "OK-php";'
      ;;
    swift)
      printf 'print("OK-swift")'
      ;;
    kotlin)
      printf 'fun main(){println("OK-kotlin")}'
      ;;
    dart)
      printf 'void main(){print("OK-dart");}'
      ;;
    rust)
      printf 'fn main(){println!("OK-rust");}'
      ;;
    sql)
      printf "SELECT 'OK-sql';"
      ;;
    *)
      return 1
      ;;
  esac
}

json_payload() {
  local lang="$1"
  local code="$2"
  LANG_VALUE="$lang" CODE_VALUE="$code" python3 -c 'import json, os; print(json.dumps({"language": os.environ["LANG_VALUE"], "code": os.environ["CODE_VALUE"]}))'
}

json_stdout() {
  if command -v jq >/dev/null 2>&1; then
    jq -r '.stdout // ""'
  else
    python3 -c 'import json, sys; print(json.load(sys.stdin).get("stdout") or "")'
  fi
}

pass_count=0
fail_count=0

for lang in "${langs[@]}"; do
  expected="OK-$lang"
  code="$(code_for "$lang")"
  payload="$(json_payload "$lang" "$code")"

  response="$(curl -sS -X POST "$WORKER_URL" \
    -H 'Content-Type: application/json' \
    -d "$payload")"
  curl_status=$?

  if [[ $curl_status -ne 0 ]]; then
    echo "FAIL $lang (got: curl exited $curl_status)"
    fail_count=$((fail_count + 1))
    continue
  fi

  stdout="$(printf '%s' "$response" | json_stdout 2>/dev/null)"
  parse_status=$?

  if [[ $parse_status -ne 0 ]]; then
    echo "FAIL $lang (got: invalid JSON: $response)"
    fail_count=$((fail_count + 1))
    continue
  fi

  if [[ "$stdout" == *"$expected"* ]]; then
    echo "PASS $lang"
    pass_count=$((pass_count + 1))
  else
    echo "FAIL $lang (got: $stdout)"
    fail_count=$((fail_count + 1))
  fi
done

echo "Summary: $pass_count passed, $fail_count failed"

if [[ $fail_count -ne 0 ]]; then
  exit 1
fi
