# AXIS — YYC3-AXIS-AI-Automation-App

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-AXIS-AI-Automation-App/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-AXIS-AI-Automation-App/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-65%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

AXIS 是一个「智能自动化助手」移动端高保真交互原型（Simulation Mode），基于 React 19 + Vite 8 + Tailwind CSS 4 构建。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **完整任务流演示**：从启动引导（Splash/Intro 引导页）→ 首页 → 命令输入（Command）→ 执行计划（Execution）→ 结果页（Result）→ 任务详情（Details）的全链路页面导航，纯客户端状态机驱动。
- **AI 助手演示能力**：AI agents 列表（4 个就绪智能体）、建议命令、最近活动记录等首页分区。
- **语音交互原型**：Voice 页面模拟 “Hey AXIS” 唤醒词与语音输入状态机（idle → listening → done，Demo wake word）。
- **纯 SVG 动效orb**：程序化生成的星球轨道/星环/极光 strands 动画（无图片资源，全部由 `src/App.tsx` 数学生成）。
- **设置中心**：底部弹层（Sheet）式设置面板与语音偏好设置。
- **明确的仿真边界**：所有提示均声明为 Simulation mode，不执行任何真实 Android 系统动作。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["src/App.tsx 页面状态机"]
    B --> C["Home / Command / Voice / Agent"]
    B --> D["Execution / Result / Details"]
    B --> E["Setting（Sheet 弹层）"]
    C --> F["Orb SVG 动效组件"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），深色主题 `theme-color #080D18` |
| `src/main.tsx` | React 应用入口 |
| `src/App.tsx` | 全部页面、导航状态机、命令/语音/执行流演示与 SVG 视觉组件 |
| `src/index.css` | Tailwind CSS 4 样式与主题变量 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 原型为纯前端本地演示：无账号、无后端、无网络上传、无追踪。
- 所有自动化能力均为模拟展示（Simulation mode），不会触达真实设备或系统接口。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-axis-ai-automation-app/README.md) · [架构说明](./docs/yyc3-axis-ai-automation-app/yyc3-axis-ai-automation-app-架构说明.md) · [快速开始与构建测试](./docs/yyc3-axis-ai-automation-app/yyc3-axis-ai-automation-app-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-axis-ai-automation-app/yyc3-axis-ai-automation-app-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

AXIS is a high-fidelity mobile interaction prototype for an "intelligent automation assistant" (Simulation Mode), built with React 19, Vite 8 and Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Complete task-flow demo**: full navigation from onboarding (Splash/Intro) → Home → Command → Execution → Result → Details, driven by a client-side state machine.
- **AI assistant showcase**: Home sections for AI agents (4 ready), suggested commands and recent activity.
- **Voice interaction prototype**: a Voice page simulating the "Hey AXIS" wake word and an idle → listening → done state machine (demo wake word).
- **Pure-SVG animated orb**: procedurally generated planet/orbit/aurora-strand visuals — no image assets, all math-generated in `src/App.tsx`.
- **Settings center**: bottom-sheet style settings panels and voice preferences.
- **Explicit simulation boundary**: every surface states it is Simulation mode; no real Android actions are ever performed.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["src/App.tsx page state machine"]
    B --> C["Home / Command / Voice / Agent"]
    B --> D["Execution / Result / Details"]
    B --> E["Setting (bottom sheets)"]
    C --> F["Orb SVG animation component"]
```

### Security / Privacy

- Local-only frontend demo: no accounts, no backend, no network uploads, no tracking.
- All automation capabilities are simulated (Simulation mode) and never touch real devices or system APIs.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
