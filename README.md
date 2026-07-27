# 液态玻璃 Liquid Glass

Vite + React + TypeScript + Tailwind CSS + [shadcn/ui](https://ui.shadcn.com) 项目。

## 快速开始

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 生产构建
```

## 目录结构

- `src/components/ui/` — shadcn/ui 组件（源码直接拷入项目，非 npm 包）
- `src/lib/utils.ts` — `cn()` 类名合并工具
- `src/index.css` — Tailwind v4 入口 + shadcn 主题 CSS 变量
- `components.json` — shadcn CLI 配置（组件别名、样式风格等）
- `legacy/liquid-glass.html` — 原始的纯 HTML/CSS 液态玻璃效果演示，独立可用，用浏览器直接打开即可预览

## 添加更多 shadcn/ui 组件

正常情况下可以用官方 CLI：

```bash
npx shadcn@latest add <component>
```

> 注：当前沙盒环境网络策略拦截了 `ui.shadcn.com`，CLI 联网拉取组件会失败。此仓库里的 `button`、`card` 组件是手动写入的标准 shadcn/ui (`new-york` 风格 / `neutral` 基色) 源码。在能访问 `ui.shadcn.com` 的环境下，CLI 命令可正常使用。

## 液态玻璃效果说明

液态玻璃 = 普通毛玻璃 **+ 折射扭曲 + 镜面高光**。少了后两层就只是普通的 glassmorphism。

| 层 | 实现 | 作用 |
|----|------|------|
| 1. 模糊层 (`.glass::before`) | `backdrop-filter: blur() saturate()` | 把背景虚化、提色 |
| 2. 折射扭曲 | SVG `feTurbulence` + `feDisplacementMap` | 用噪声把背景"扭"一下，做出玻璃边缘的折射流动感（**液态的关键**） |
| 3. 镜面高光描边 (`.glass::after`) | 渐变 + `mask` 挖空 | 边缘像被光照亮，体现厚度 |

外层再加 `box-shadow`（外阴影 + `inset` 内高光）营造体积感。调参方式见 `legacy/liquid-glass.html` 内的 CSS 变量注释。
