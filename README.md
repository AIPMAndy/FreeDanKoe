# FreeDanKoe / 一人商业实验室

> 独立开源研究：理解 Dan Koe 的公开思想，构建自己的个人品牌、内容系统、可验证的产品和 AI 辅助一人商业。

**v0.2.0 · 2026-11-30 · AI 酋长 Andy 发起**  
不是官方授权项目；不复刻付费课程，不提供收益承诺。公开来源与项目原创方案明确区分。

[工作台源码（下载后本地打开）](index.html) · [研究报告](docs/RESEARCH.md) · [实战手册](docs/PLAYBOOK.md) · [经营实验](docs/EXPERIMENTS.md) · [AI 工作流](docs/AI.md) · [证据台账](docs/SOURCES.md) · [星觉科技](https://metaver.vip/)

**English:** Independent, non-affiliated research on Dan Koe’s public ideas, with local-first positioning, service-capacity simulation and business experiment tools. No income guarantees.

## 为什么 FreeDanKoe

研究对象不是一个人的文案风格，而是个人如何把独特的经历与知识转化成客户认可、媒体资产和商业产品。AI 降低执行成本，却不能替代真实经历、付费需求与责任。与其盲目涨粉，不如验证从注意力到客户结果的完整链路。

## 快速开始（不用账号、API 或后端）

下载本仓库或解压发行包，双击 `index.html`；也可执行 `python3 -m http.server 8000` 后打开本地 8000 端口。工作台包含定位评分、收入容量模拟、90 天行动计划与实验记录导出。数据仅保存在本地浏览器；请勿填入客户身份、密钥或敏感资料。

1. 从研究报告理解 2022—2026 年思想变化，不把观点当科学结论。
2. 用定位评分器选择一个可接触、可付费、可交付的客群。
3. 依据实验手册验证需求，再写出最小报价与内容母题。
4. 用收入模拟器找到增长瓶颈；执行 90 天路线，记录失败与结果。
5. 读来源、核验事实、贡献修订。不要搬运课程或复制作者文风冒充本人。

如需从命令行获取仓库并运行自动化检查（Node.js 22 与 Python 3）：

```sh
git clone https://github.com/AIPMAndy/FreeDanKoe.git
cd FreeDanKoe
node --test tests/*.test.cjs
python3 -m http.server 8000
```

打开 `http://localhost:8000`。浏览器视觉及端到端交互仍需验证；远端 Pages 尚未启用（2026-11-30 仓库元数据核验），不把源码链接当作在线体验。参见 [部署与验收说明](DEPLOY.md)。

## 项目结构

| 路径 | 作用 |
|---|---|
| `docs/RESEARCH.md` | 思想演变、原始商业模型、公开产品地图、适用性分析 |
| `docs/PLAYBOOK.md` | 定位、用户研究、写作、分发、获客、交付、复购与迭代 |
| `docs/AI.md` | AI 角色、提示词、工作流、验收和安全边界 |
| `docs/EXPERIMENTS.md` | 90 天路线、可复现实验、指标口径、情景推演 |
| `docs/SOURCES.md` | 一手证据与范围声明 |
| `templates/` | 可复制的定位、报价、内容、周复盘与数据台账 |
| `index.html`, `tools/` | 离线交互工作台，无外部依赖 |
| `tests/`, `.github/workflows/ci.yml` | 自动化计算与项目检查 |

## 关键选择

- 使用 MIT 许可原创代码；原创文档使用 CC BY 4.0。第三方文章、课程、书籍、商标与头像不随本项目重新授权。
- 项目发起方公开联系入口：AI 酋长 Andy，微信 `AIPMAndy` · [个人官网](https://metaver.vip/) · [公司官网](https://www.a6no1.cn/) · [咨询与服务](https://metaver.vip/services)。不公开其他私人联系方式。
- 数据与结果可导出；不收集用户数据、不植入分析脚本。无自动对外发布、抓取、营销或收款功能。
- 源码可部署为 GitHub Pages（Settings → Pages → Deploy from a branch → main / root），本地也能使用。

## 贡献与维护

[CONTRIBUTING](CONTRIBUTING.md) · [变更记录](CHANGELOG.md) · [代码许可证](LICENSE) · [文档许可证](LICENSE-DOCS.md)
