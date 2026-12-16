# foxtone 🦊

**从六种狐狸的毛色中取色的开源设计令牌系统。**

[主题图鉴](https://foxerw.github.io/foxtone/) · [设计令牌](https://foxerw.github.io/foxtone/#tokens) · [组件示例](https://foxerw.github.io/foxtone/#preview) · [主题工坊](https://foxerw.github.io/foxtone/#lab) · [接入指南](https://foxerw.github.io/foxtone/#start)

![赤狐主题插画](apps/playground/public/art/foxtone.webp)

设计令牌是界面视觉决策的"单一事实来源"：颜色、间距、字号、圆角、阴影、动效……全部以结构化数据定义，再编译成 CSS 变量与 TypeScript 常量，让多个应用共享同一套视觉语言，改一处、处处生效。

## 特性

- 🎨 **分层令牌**：primitive（原始刻度）→ semantic（语义别名），W3C DTCG 标准 JSON 源文件
- 🌗 **亮/暗模式**：每个主题一个预编译 CSS 文件，切换只需改一个 `data` 属性，零运行时成本
- 🏷️ **狐狸物种主题**：内置 `foxtone`（火狐）、`arctic`（北极狐）、`silver`（银狐）、`fennec`（耳廓狐）、`corsac`（沙狐）、`grayfox`（灰狐）六套品牌 × 亮暗，新增物种 = 新增一个语义 JSON
- 🎛️ **用户自定义**：`applyOverrides` 运行时覆盖 + `paletteFromColor` 从单色派生整套色阶
- ⚛️ **TypeScript 优先**：主题名、令牌名全部类型化，拼错即报错
- 🖼️ **令牌查询**：按 `Ctrl + K`（macOS 用 `⌘ + K`）搜索名称、中文分类或值，用方向键选择结果，按 `Enter` 定位令牌。可复制 CSS 变量、变量名或实际值。
- 🧩 **React 绑定**：[`foxtone-react`](packages/foxtone-react)（`<FoxThemeProvider>` + `useTheme`/`useTokens`/`useTokenValue`，含主题持久化）

## 内置主题

每个主题 = 一个「品牌 × 亮暗」对，切换只需改 `<html>` 的 `data-fox-theme`：

| 品牌 | 物种 | 品牌色 | 主题名 |
| --- | --- | --- | --- |
| `foxtone` | 火狐 · 赤狐 | `#f97316` 橙 | `foxtone-light` / `foxtone-dark` |
| `arctic` | 北极狐 | `#06b6d4` 冰青 | `arctic-light` / `arctic-dark` |
| `silver` | 银狐 | `#64748b` 银灰 | `silver-light` / `silver-dark` |
| `fennec` | 耳廓狐 | `#eab308` 沙金 | `fennec-light` / `fennec-dark` |
| `corsac` | 沙狐 | `#b78f6e` 沙棕 | `corsac-light` / `corsac-dark` |
| `grayfox` | 灰狐 | `#78716c` 灰棕 | `grayfox-light` / `grayfox-dark` |

## 安装

纯 CSS 项目可以在接入指南直接下载单个主题的完整样式表，或在主题工坊自定义品牌色、校验交互状态后导出。独立 CSS 使用 `:root`，不需要额外设置主题属性。JSON 导出为扁平的已解析值，和包内的分层源文件结构不同。

内置主题保留原始色值。部分品牌色搭配白字低于 4.5:1，正文和按钮用色请结合实际背景检查。主题工坊的“优化文字与交互色”会保留品牌底色，只调整导出中的文字和交互色。

通过 GitHub Release 的 tarball 安装（当前未发布到 npm 官方）：

```bash
npm install https://github.com/foXerw/foxtone/releases/download/v0.1.0/foxtone-0.1.0.tgz
npm install https://github.com/foXerw/foxtone/releases/download/v0.1.0/foxtone-react-0.1.0.tgz
```

或写进 `package.json`：

```json
{
  "dependencies": {
    "foxtone": "https://github.com/foXerw/foxtone/releases/download/v0.1.0/foxtone-0.1.0.tgz",
    "foxtone-react": "https://github.com/foXerw/foxtone/releases/download/v0.1.0/foxtone-react-0.1.0.tgz"
  }
}
```

## 快速上手

```ts
// 1. 引入样式：核心刻度 + 需要的主题
import 'foxtone/css/core.css';
import 'foxtone/css/themes/foxtone-light.css';
import 'foxtone/css/themes/foxtone-dark.css';

// 2. 切换主题：设置 <html data-fox-theme="foxtone-dark">
import { setTheme } from 'foxtone';
setTheme('foxtone', 'dark');

// 3. 在样式中消费令牌
// background: var(--fox-color-bg-surface);
// padding: var(--fox-space-4);

// 4. React 内联样式可用常量树
import { tokens } from 'foxtone';
<div style={{ background: tokens.color.bg.surface, padding: tokens.space['4'] }} />
```

### 用户自定义主题

```ts
import { applyOverrides, resetOverrides, paletteFromColor } from 'foxtone';

// 从一个品牌色派生 50~950 色阶（OKLCH，亮度严格单调）
const scale = paletteFromColor('#e11d48');

applyOverrides({
  'color-brand-bg': scale['500'],
  'color-brand-hover': scale['600'],
});
// ……随时恢复
resetOverrides();
```

## 令牌一览

| 类别 | CSS 变量示例 |
| --- | --- |
| 语义色彩（随主题变化） | `--fox-color-bg-canvas` `--fox-color-fg-default` `--fox-color-brand-bg` `--fox-color-state-danger-fg` |
| 间距（4px 刻度，0-12） | `--fox-space-4` = 16px |
| 字体 | `--fox-font-family-sans` `--fox-font-size-3` `--fox-font-weight-bold` |
| 圆角 | `--fox-radius-md` |
| 阴影 | `--fox-shadow-md` |
| 动效 | `--fox-motion-duration-base` `--fox-motion-easing-ease-out` |

全量数据见包内 `foxtone/tokens.json`。

## 本地开发

```bash
pnpm install        # 安装依赖
pnpm build          # 构建令牌 + 运行时 + demo 站
pnpm test           # 运行全部测试
pnpm dev            # 构建令牌后启动 playground 开发服务器
```

## 发布

本项目通过 **GitHub Release** 分发（不上传 npm 官方）。发版流程：

1. 版本号变化时，同步修改 `packages/foxtone/package.json` 与 `packages/foxtone-react/package.json` 的 `version`
2. 打 tag 并推送，CI 自动构建、打包 tarball、发布 release：

```bash
git tag v0.1.1 && git push origin v0.1.1
```

- 每次 release 附 `foxtone-<版本>.tgz` 与 `foxtone-react-<版本>.tgz` 两个资产，供上方 tarball URL 安装
- CI 会校验 tag（`vX.Y.Z`）与两个包的 `version` 一致，不一致则失败
- release notes 由 CI 基于上次 tag 以来的提交自动生成

## 仓库结构

```
packages/foxtone    核心包（tokens/ 令牌源 · build/ 构建脚本 · src/ 运行时 API）
packages/foxtone-react  React 绑定包（Provider + hooks，peer 依赖 foxtone 与 react）
apps/playground     官网（Vite + React，含令牌参考、示例、工坊与文档）
```

## 展示站维护

- GitHub Pages 使用 `/foxtone/` 基路径，子页使用 URL 哈希，可直接分享令牌链接。
- 新增主题时同步维护 `apps/playground/src/system.ts`、`main.tsx` 样式导入、启动时的主题列表和插画资源。
- `system.ts` 的 `release` 对应已发布的两个 GitHub 安装包，确认附件可下载后再更新。
- 字体、图标和插画由站点自身提供。构建结果中的 `licenses.txt` 收录第三方运行时与字体许可。组件示例使用原生 HTML 和 CSS，核心包不包含这些控件。

## 标准符合性

令牌源遵循 [W3C DTCG](https://tr.designtokens.org/format/) 格式：primitive → semantic 分层、`{a.b.c}` 别名引用、颜色/间距/字号/圆角/字重/字族均带 `$type`。阴影与动效缓动以原始 CSS 字符串直通（未设 `$type`），这是直接产出 CSS 变量的务实取舍——如需严格 DTCG 复合值（`shadow`/`cubicBezier`）可在后续版本补齐。

## License

MIT © foXerw
