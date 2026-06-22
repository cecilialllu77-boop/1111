# 液态玻璃 Liquid Glass

苹果风格"液态玻璃"效果的纯 HTML/CSS 实现。直接用浏览器打开 `index.html` 即可预览。

## 效果由三层叠加而成

液态玻璃 = 普通毛玻璃 **+ 折射扭曲 + 镜面高光**。少了后两层就只是普通的 glassmorphism。

| 层 | 实现 | 作用 |
|----|------|------|
| 1. 模糊层 (`.glass::before`) | `backdrop-filter: blur() saturate()` | 把背景虚化、提色 |
| 2. 折射扭曲 | SVG `feTurbulence` + `feDisplacementMap` | 用噪声把背景"扭"一下，做出玻璃边缘的折射流动感（**液态的关键**） |
| 3. 镜面高光描边 (`.glass::after`) | 渐变 + `mask` 挖空 | 边缘像被光照亮，体现厚度 |

外层再加 `box-shadow`（外阴影 + `inset` 内高光）营造体积感。

## 调参

改 `:root` 里的 CSS 变量即可：

- `--blur`：模糊强度
- `--tint`：玻璃本体淡色
- `--border-light`：高光描边颜色
- SVG 滤镜里的 `scale`（折射强度）、`baseFrequency`（折射纹理密度）

## 注意事项

- `backdrop-filter` 需要现代浏览器（Chrome / Edge / Safari）。
- 对 `::before` 同时用 `backdrop-filter` 和 `filter` 时，部分浏览器会有渲染差异；如需更强折射可加大 SVG `scale`。
- 想要"会动"的液态效果，可对 `feTurbulence` 的 `baseFrequency` 做 `animate` 动画。

## 想复刻具体样例？

把你的参考图（或样例代码）发我，我按图调 `--blur` / `scale` / 配色等参数对齐。
