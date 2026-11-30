# 独立仓库发布与维护

独立公开仓库：[AIPMAndy/FreeDanKoe](https://github.com/AIPMAndy/FreeDanKoe)，默认分支 main。站点部署与仓库开源是两个独立步骤。

## 本地使用

```bash
git clone https://github.com/AIPMAndy/FreeDanKoe.git
cd FreeDanKoe
node --test tests/*.test.cjs
python3 -m http.server 8000
```

在浏览器打开 http://localhost:8000，也可直接双击 index.html。无需 API、账号或后端。维护时先拉取最新分支，修改后运行测试，再提交；禁止未经核验的强制推送。

## GitHub Pages

仓库 Settings → Pages → Build and deployment → Deploy from a branch → main / root，保存配置。从 Settings → Pages 获取实际站点 URL，并确认部署成功后再公开分享。检查桌面/移动端布局、定位评分、收入模拟、行动清单、实验记录保存及 CSV/JSON 导出。

## 验收范围

- 本地 Node 测试 10 项通过（计算、边界、CSV 注入防护、链接、文档结构）。
- 浏览器视觉及端到端交互测试尚未完成；GitHub Actions 和 Pages 的远端状态须独立确认。
- 研究来源仅限公开可见内容，未获取付费产品、未审计作者业绩。
- 不得将客户信息、密钥或未经授权的材料提交到公开仓库。
