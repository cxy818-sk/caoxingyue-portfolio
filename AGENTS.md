# 项目约定（Agent 须知）

## 本地预览服务器（重要）

- 本项目是 React + Vite 站点，预览地址固定为 http://127.0.0.1:5173/
- **用户已长期授权启动/重启此本地预览服务器。** 当用户说"启动服务器 / 重启服务器 / 刷新预览"时，
  **直接执行，不要再向用户询问权限**：

  ```bash
  npm run dev -- --port 5173 --strictPort
  ```

  在本机 Codex 环境中 node 不在 PATH 时，用：

  ```bash
  export PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
  ./node_modules/.bin/vite --port 5173 --strictPort
  ```

- 启动后确认 `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5173/` 返回 200，再回复用户。

## 其它

- 服务器需要"重启"而不是热更新：本机文件监听在沙箱下不可靠，改完代码后请重启 dev server 再验证。
- 站点结构与素材路径见 `README.md`。
