#!/bin/sh
# 启动本地预览服务器（默认 http://127.0.0.1:5173/）
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  export PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
fi
exec ./node_modules/.bin/vite --port 5173 --strictPort "$@"
