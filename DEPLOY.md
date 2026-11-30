# 独立仓库发布（维护者操作）

目标：`AIPMAndy/FreeDanKoe`，public，默认分支 `main`。当前发行包是完整的独立源码，不代表该 GitHub 仓库已存在。不要将现有 AIPMAndy/AIPMAndy 的整个仓库或私有仓库发布为本项目。

## Mac / Codex CLI

在解压后的 FreeDanKoe 目录内，确保已安装 GitHub CLI，登录正确账户（`gh auth status`，如果尚未登录，运行 `gh auth login`），确认所有文件可以公开。然后执行：

```bash
node --test tests/*.test.cjs
git init -b main
git add .
git commit -m "Release FreeDanKoe v0.2.0"
gh repo create AIPMAndy/FreeDanKoe --public --description "Independent open research on Dan Koe, personal brand, one-person business and AI workflows" --source=. --remote=origin --push
```

若目标仓库已存在，不运行创建命令，也不要强制推送；先检查该仓库的内容与分支。新建成功后在 GitHub 页面确认公开状态、main 分支、README 与 LICENSE。验证默认分支包含完整源码，而非只有 ZIP。

在仓库 Settings → Pages → Build and deployment → Deploy from a branch → main / root 保存配置。等待官方 Pages 部署成功后，从 Settings → Pages 获取真实站点链接。未确认之前不要传播预期地址作为已上线站点。检查桌面/移动端、表单、计算器、数据保存及 CSV/JSON 导出。GitHub Actions 会执行 Node 测试。

## 当前验收范围

- Node 测试 10 项通过（计算、边界、CSV 注入防护、链接、文档结构）。
- 当前执行环境浏览器禁止访问 file URL 与 localhost，未完成页面渲染及端到端交互测试。发布前应在实际浏览器完成。
- 文档列出公开资料的所见范围；未逐章阅读书籍、未访问付费产品、未审计作者业绩。
