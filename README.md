# awesome-dsh-themes [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[![powered by dsh](https://img.shields.io/badge/powered__by-dsh-4D6BFE?logo=deepseek)](https://github.com/deepseek-ai/deepseek-harness)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![live gallery](https://img.shields.io/badge/live_gallery-dive_in-0ea5e9)](https://dsh.works/awesome-dsh-themes/)

<p align="center">
  <img src="docs/assets/banner.svg" alt="A whale diving through a bioluminescent sea of dsh themes" width="800">
</p>

A curated list of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) themes and `--dsw-*` token skins — 959 entries, 36 with live in-browser previews, 925 verified against a dsh release.

**[Open the live gallery](https://dsh.works/awesome-dsh-themes/)** — wild whales, token seas, and a little ❤️. Welcome.

Most awesome lists are prose. This one is data: [`data/themes.json`](data/themes.json) is the source of truth; this README is rendered from it. Build on the JSON directly:

```sh
curl -s https://raw.githubusercontent.com/dshworks/awesome-dsh-themes/main/data/themes.json
```

## Contents

- [The token seam](#the-token-seam)
- [Runtime](#runtime)
- [Token skins](#token-skins)
- [Skins](#skins)
- [Companions](#companions)
- [Fun / extras](#fun-extras)
- [Live gallery](#live-gallery)
- [Add a theme](#add-a-theme)
- [Roadmap](#roadmap)
- [License](#license)

## The token seam

Theming is ThemeRuntime over `--dsw-*` tokens: a static scale (`--dsw-static-*`) plus alias semantic layers (`--dsw-alias-*`). Built-in preference is `light` / `dark` / `system`. Five sheets ship in `@deepseek-ai/dsh-client-ui-theme`: `base`, `design-platform`, `scrollbar`, `gradient-shadow-text`, `shiki`.

The ThemeRuntime package is **not a theme store**. Its README says third-party themes are an extension point, not a product — registering one means overriding same-named alias variables, and there is no validation that an override set is complete.

The `dsh-theme` and `dsh-skin` GitHub topics keep growing; the discovery watch sweeps them and everything here landed as data from a real repo — nothing is invented. Entries marked *verified* were checked against the dsh version in their `verifiedAgainst` field.

## Runtime

ThemeRuntime over `--dsw-*` tokens. A lantern, not a marketplace.

### [dsh-client-ui-theme](https://github.com/deepseek-ai/deepseek-harness/tree/HEAD/packages/client/ui-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ThemeRuntime over --dsw-* tokens (static scale + alias semantic layers); light/dark/system. Five sheets: base, design-platform, scrollbar, gradient-shadow-text, shiki. Third-party themes are an extension point, not a product. Not a theme store.

**Repo:** [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness/tree/HEAD/packages/client/ui-theme) · **License:** MIT · **Package:** [`@deepseek-ai/dsh-client-ui-theme`](https://www.npmjs.com/package/@deepseek-ai/dsh-client-ui-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [packages/client/ui-theme/package.json#name](https://github.com/deepseek-ai/deepseek-harness/blob/HEAD/packages/client/ui-theme/package.json)

## Token skins

Community `--dsw-static-*` / `--dsw-alias-*` override sets that restyle the Web UI.

### [Arknights-flavor-theme](https://github.com/lzhhhhc/Arknights-flavor-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=Arknights-flavor-theme&scheme=dark"><img src="https://raw.githubusercontent.com/lzhhhhc/Arknights-flavor-theme/HEAD/screenshots/preview-main.png" width="360" alt="Arknights-flavor-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=Arknights-flavor-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Arknights theme skin for DSH Desktop (DeepSeek Harness)

```sh
dsh plugin --profile web add github:lzhhhhc/Arknights-flavor-theme
```

**Repo:** [lzhhhhc/Arknights-flavor-theme](https://github.com/lzhhhhc/Arknights-flavor-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [assets/theme-preview.css#--dsw-tokens](https://github.com/lzhhhhc/Arknights-flavor-theme/blob/HEAD/assets/theme-preview.css)

### [averita-dsh-theme-inspiration](https://github.com/Traveritas/averita-dsh-theme-inspiration)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=averita-dsh-theme-inspiration&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="averita-dsh-theme-inspiration preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=averita-dsh-theme-inspiration&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

AveritA's DSH：四套主题（昼雾 · 靛夜 / 冷晨 / 暮玫瑰 / 暮紫），背景二选一：点阵（四形可切、缩放 / 浓淡 / 动效 / 呼吸可调）或流光（移植个人站的噪声场，默认跟随主题取色，另有四套色板、缩放 / 浓淡 / 速率可调，明暗默认反转——浅色下白做底、深色只落在光带上），左上角字标与新会话首屏星标 / 文案可自定义（留空只留图标），「主题覆盖」四个区域总开关可回退原生品牌位 / 首屏 / 装饰，或关掉背景；品牌位与首屏模块里再各选图标是否换成星标（默认全开），另有位移动效。

```sh
dsh plugin --profile web add github:Traveritas/averita-dsh-theme-inspiration
```

**Repo:** [Traveritas/averita-dsh-theme-inspiration](https://github.com/Traveritas/averita-dsh-theme-inspiration) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Traveritas/averita-dsh-theme-inspiration/blob/HEAD/package.json)

### [celtic-adventure-skin](https://github.com/Junhousheng-Serena/celtic-adventure-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=celtic-adventure-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="celtic-adventure-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=celtic-adventure-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A dark Middle-earth-adventure skin (Celtic theme) for DeepSeek Harness: twilight castle line-art, tavern lanterns, a starfield with moon, and a six-emblem heraldic frieze.

```sh
dsh plugin --profile web add github:Junhousheng-Serena/celtic-adventure-skin
```

**Repo:** [Junhousheng-Serena/celtic-adventure-skin](https://github.com/Junhousheng-Serena/celtic-adventure-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [plugin/skin.js#--dsw-tokens](https://github.com/Junhousheng-Serena/celtic-adventure-skin/blob/HEAD/plugin/skin.js)

### [chiral-pulse](https://github.com/MoonShadow1976/chiral-pulse)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=chiral-pulse&scheme=dark"><img src="https://raw.githubusercontent.com/MoonShadow1976/chiral-pulse/HEAD/assets/chiral-pulse-hero.png" width="360" alt="chiral-pulse preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=chiral-pulse&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Death Stranding --dsw-* skin with a BB vital-signs monitor: amber-on-ink palette and a live heartbeat paper feed under the composer.

```sh
dsh plugin --profile web add github:MoonShadow1976/chiral-pulse
```

**Repo:** [MoonShadow1976/chiral-pulse](https://github.com/MoonShadow1976/chiral-pulse) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/style.ts#--dsw-tokens](https://github.com/MoonShadow1976/chiral-pulse/blob/HEAD/src/client/style.ts)

### [chuanban-dsh-theme](https://github.com/Anarcadia/chuanban-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=chuanban-dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="chuanban-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=chuanban-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 暖纸外观皮肤插件：Claude Desktop 暖白纸配色 + 更纱黑体两层字体（D143 absoulutely-chuanban 的 DSH 原生插件版，D148 Phase 1）

```sh
dsh plugin --profile web add github:Anarcadia/chuanban-dsh-theme
```

**Repo:** [Anarcadia/chuanban-dsh-theme](https://github.com/Anarcadia/chuanban-dsh-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Anarcadia/chuanban-dsh-theme/blob/HEAD/package.json)

### [claude-parchment-theme](https://github.com/RayYeung1989/claude-parchment-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=claude-parchment-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="claude-parchment-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=claude-parchment-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude-style parchment theme for the Web UI: warm paper palette, terracotta accents, serif titles, and full DSW token coverage.

```sh
dsh plugin --profile web add github:RayYeung1989/claude-parchment-theme
```

**Repo:** [RayYeung1989/claude-parchment-theme](https://github.com/RayYeung1989/claude-parchment-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/RayYeung1989/claude-parchment-theme/blob/HEAD/package.json)

### [claude-style-skin](https://github.com/TaiyakiOffical/claude-style-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=claude-style-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="claude-style-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=claude-style-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Style — Anthropic warm-editorial skin for the dsh web GUI, distilled from anthropic.com

```sh
dsh plugin --profile web add github:TaiyakiOffical/claude-style-skin
```

**Repo:** [TaiyakiOffical/claude-style-skin](https://github.com/TaiyakiOffical/claude-style-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/TaiyakiOffical/claude-style-skin/blob/HEAD/lib/client.js)

### [code-life-harness-skin](https://github.com/lianggangyao-tech/code-life-harness-skin/tree/HEAD/plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=code-life-harness-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="code-life-harness-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=code-life-harness-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

代码人生 Code Life · DeepSeek Harness 代码风皮肤（展示与反馈，非官方）

```sh
dsh plugin --profile web add github:lianggangyao-tech/code-life-harness-skin
```

**Repo:** [lianggangyao-tech/code-life-harness-skin](https://github.com/lianggangyao-tech/code-life-harness-skin/tree/HEAD/plugin) · **dsh:** 0.2.1-rc.5 · **Proof:** [plugin/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lianggangyao-tech/code-life-harness-skin/blob/HEAD/plugin/package.json)

### [codex-wallpaper-engine](https://github.com/SDKsun/codex-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=codex-wallpaper-engine&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="codex-wallpaper-engine preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=codex-wallpaper-engine&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Local Wallpaper Engine backgrounds and glass UI for Codex on Windows

```sh
dsh plugin --profile web add github:SDKsun/codex-wallpaper-engine
```

**Repo:** [SDKsun/codex-wallpaper-engine](https://github.com/SDKsun/codex-wallpaper-engine) · **dsh:** 0.2.1-rc.5 · **Proof:** [plugins/gpt-wallpaper/ui/dsh-shell.css#--dsw-tokens](https://github.com/SDKsun/codex-wallpaper-engine/blob/HEAD/plugins/gpt-wallpaper/ui/dsh-shell.css)

### [deepseek-gruvbox-themes](https://github.com/kuzmin-lemmi/deepseek-gruvbox-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-gruvbox-themes&scheme=dark"><img src="https://raw.githubusercontent.com/kuzmin-lemmi/deepseek-gruvbox-themes/HEAD/docs/previews/contact-sheet.png" width="360" alt="deepseek-gruvbox-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-gruvbox-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Seven Gruvbox themes for DeepSeek Harness, with a preview picker, persisted selection, and system light/dark following.

```sh
dsh plugin --profile web add github:kuzmin-lemmi/deepseek-gruvbox-themes
```

**Repo:** [kuzmin-lemmi/deepseek-gruvbox-themes](https://github.com/kuzmin-lemmi/deepseek-gruvbox-themes) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/index.js#--dsw-tokens](https://github.com/kuzmin-lemmi/deepseek-gruvbox-themes/blob/HEAD/lib/index.js)

### [deepseek-harness-liquid-glass-theme](https://github.com/Rainpomelo/dsh-liquid-glass-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-liquid-glass-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-liquid-glass-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-liquid-glass-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Liquid Glass & Live Wallpaper: a physical Snell-refraction fluid glassmorphism theme and dynamic wallpaper engine for Web surface

```sh
dsh plugin --profile web add github:Rainpomelo/dsh-liquid-glass-theme
```

**Repo:** [Rainpomelo/dsh-liquid-glass-theme](https://github.com/Rainpomelo/dsh-liquid-glass-theme) · **dsh:** 0.1.0-rc.7 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Rainpomelo/dsh-liquid-glass-theme/blob/HEAD/package.json)

### [deepseek-harness-liverpool-theme](https://github.com/pinkear/deepseek-harness-liverpool-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-liverpool-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-liverpool-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-liverpool-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Liverpool-inspired red and gold visual skin for DeepSeek Harness

```sh
dsh plugin --profile web add github:pinkear/deepseek-harness-liverpool-theme
```

**Repo:** [pinkear/deepseek-harness-liverpool-theme](https://github.com/pinkear/deepseek-harness-liverpool-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/pinkear/deepseek-harness-liverpool-theme/blob/HEAD/package.json)

### [deepseek-harness-plugin-image-skin](https://github.com/fufankeji/deepseek-harness-plugin-image-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-plugin-image-skin&scheme=dark"><img src="https://raw.githubusercontent.com/fufankeji/deepseek-harness-plugin-image-skin/main/.github/assets/readme/hero.png" width="360" alt="deepseek-harness-plugin-image-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-plugin-image-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Image-to-skin studio that turns a picture into an installable dsh Web skin plugin with light and dark adaptation.

```sh
dsh plugin --profile web add github:fufankeji/deepseek-harness-plugin-image-skin
```

**Repo:** [fufankeji/deepseek-harness-plugin-image-skin](https://github.com/fufankeji/deepseek-harness-plugin-image-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [examples/generated-plugin/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/fufankeji/deepseek-harness-plugin-image-skin/blob/HEAD/examples/generated-plugin/package.json)

### [deepseek-harness-shorekeeper-theme](https://github.com/SoliSpark/deepseek-harness-shorekeeper-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-shorekeeper-theme&scheme=dark"><img src="https://raw.githubusercontent.com/SoliSpark/deepseek-harness-shorekeeper-theme/HEAD/docs/previews/launch.gif" width="360" alt="deepseek-harness-shorekeeper-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-shorekeeper-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

守岸人主题：逐笔绘制的线稿启动动画 + 可替换图片/视频的全屏背景，侧边栏内可调节界面透明度。

```sh
dsh plugin --profile web add github:SoliSpark/deepseek-harness-shorekeeper-theme
```

**Repo:** [SoliSpark/deepseek-harness-shorekeeper-theme](https://github.com/SoliSpark/deepseek-harness-shorekeeper-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.template.js#--dsw-tokens](https://github.com/SoliSpark/deepseek-harness-shorekeeper-theme/blob/HEAD/client.template.js)

### [deepseek-harness-skin](https://github.com/HeiGeAi/deepseek-harness-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin&scheme=dark"><img src="https://raw.githubusercontent.com/HeiGeAi/deepseek-harness-skin/main/docs/images/skin-center.webp" width="360" alt="deepseek-harness-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

21 built-in Web UI skins plus one-image custom palettes: QQ 2007/2008, Miku, Genshin, Naruto, Wuthering Waves, and more, with contrast-preserving --dsw-* derivation.

```sh
bash scripts/install.sh /path/to/deepseek-harness
```

**Repo:** [HeiGeAi/deepseek-harness-skin](https://github.com/HeiGeAi/deepseek-harness-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [tree/packages/client/ui-theme/package.json#dsh.client](https://github.com/HeiGeAi/deepseek-harness-skin/blob/HEAD/tree/packages/client/ui-theme/package.json)

### [deepseek-harness-skin-xxuez](https://github.com/xxue-z/deepseek-harness-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin-xxuez&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-skin-xxuez preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin-xxuez&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme skin manager for DeepSeek Harness: Codex-Skins import, wallpaper skins, and an AI theme designer.

```sh
dsh plugin --profile web add github:xxue-z/deepseek-harness-skin
```

**Repo:** [xxue-z/deepseek-harness-skin](https://github.com/xxue-z/deepseek-harness-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/xxue-z/deepseek-harness-skin/blob/HEAD/client.js)

### [deepseek-harness-theme-linen](https://github.com/Chuyuxuan0v0/deepseek-harness-theme-linen)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-theme-linen&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-theme-linen preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-theme-linen&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Warm neutral theme for the DeepSeek Harness Web GUI: warmer surfaces, rounder corners, sharper default fonts, configured from a settings page.

```sh
dsh plugin --profile web add github:Chuyuxuan0v0/deepseek-harness-theme-linen
```

**Repo:** [Chuyuxuan0v0/deepseek-harness-theme-linen](https://github.com/Chuyuxuan0v0/deepseek-harness-theme-linen) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Chuyuxuan0v0/deepseek-harness-theme-linen/blob/HEAD/package.json)

### [deepseek-harness-themes](https://github.com/orxz/deepseek-harness-themes/tree/HEAD/packages/ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-themes&scheme=dark"><img src="https://raw.githubusercontent.com/orxz/deepseek-harness-themes/HEAD/screenshots/settings.png" width="360" alt="deepseek-harness-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Six alias-token themes: DeepSeek light, OLED, Dracula, Catppuccin Mocha, Tokyo Night, and GitHub Dark, with a Settings General picker.

```sh
dsh plugin --profile web add github:orxz/deepseek-harness-themes
```

**Repo:** [orxz/deepseek-harness-themes](https://github.com/orxz/deepseek-harness-themes/tree/HEAD/packages/ui) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/ui/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/orxz/deepseek-harness-themes/blob/HEAD/packages/ui/package.json)

### [deepseek-whale-wallpaper](https://github.com/HeShen-1/deepseek-whale-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-whale-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-whale-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-whale-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness particle-whale wallpaper for the web client

```sh
dsh plugin --profile web add github:HeShen-1/deepseek-whale-wallpaper
```

**Repo:** [HeShen-1/deepseek-whale-wallpaper](https://github.com/HeShen-1/deepseek-whale-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/HeShen-1/deepseek-whale-wallpaper/blob/HEAD/package.json)

### [dhs-theme-plugin](https://github.com/kongxiangyiren/dhs-theme-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dhs-theme-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dhs-theme-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dhs-theme-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme manager for the dsh Web UI: a Settings Theme section with Forest Green and Ocean Blue alias-token skins, plus upload-and-switch for custom JS themes persisted on disk.

```sh
dsh plugin --profile web add github:kongxiangyiren/dhs-theme-plugin
```

**Repo:** [kongxiangyiren/dhs-theme-plugin](https://github.com/kongxiangyiren/dhs-theme-plugin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/kongxiangyiren/dhs-theme-plugin/blob/HEAD/lib/client.js)

### [diana-dsh-theme](https://github.com/lanmengSakura/diana-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=diana-dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="diana-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=diana-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Diana day and night source overlay for DeepSeek Harness.

```sh
dsh plugin --profile web add github:lanmengSakura/diana-dsh-theme
```

**Repo:** [lanmengSakura/diana-dsh-theme](https://github.com/lanmengSakura/diana-dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [overlay/packages/client/ui-theme/src/styles/diana.css#--dsw-tokens](https://github.com/lanmengSakura/diana-dsh-theme/blob/HEAD/overlay/packages/client/ui-theme/src/styles/diana.css)

### [dph-archive-skin](https://github.com/Mlynary/dph-archive-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dph-archive-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dph-archive-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dph-archive-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A technical-dossier UI skin for DeepSeek Harness: theme alias overrides, zero-radius chrome, paper grid, hairline rules.

```sh
dsh plugin --profile web add github:Mlynary/dph-archive-skin
```

**Repo:** [Mlynary/dph-archive-skin](https://github.com/Mlynary/dph-archive-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [tokens/tokens.json#--dsw-tokens](https://github.com/Mlynary/dph-archive-skin/blob/HEAD/tokens/tokens.json)

### [ds-image-skin](https://github.com/ahren112/ds-image-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ds-image-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ds-image-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ds-image-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Upload an image, k-means extract a palette, generate light/dark --dsw-* tokens with WCAG contrast, and use the image as wallpaper.

```sh
dsh plugin --profile web add github:ahren112/ds-image-skin
```

**Repo:** [ahren112/ds-image-skin](https://github.com/ahren112/ds-image-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6

### [dsh-550c-skin](https://github.com/yannicksong0106/dsh-550c-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-550c-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-550c-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-550c-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

550C 皮肤：把 DeepSeek Harness 的整个界面换成 550C 控制台——四套磷光配色（琥珀/绿/青/白）、扫描线与暗角、等宽字体、机器读数栏，与 dsh-550c-boot 的开机片头同一套视觉。

```sh
dsh plugin --profile web add github:yannicksong0106/dsh-550c-skin
```

**Repo:** [yannicksong0106/dsh-550c-skin](https://github.com/yannicksong0106/dsh-550c-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yannicksong0106/dsh-550c-skin/blob/HEAD/package.json)

### [DSH-550W-Theme](https://github.com/qing-yylx/DSH-550W-Theme/tree/HEAD/custom-css)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-550W-Theme&scheme=dark"><img src="https://raw.githubusercontent.com/qing-yylx/DSH-550W-Theme/HEAD/preview-dark.PNG" width="360" alt="DSH-550W-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-550W-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A beautiful transparent theme for DSH

```sh
dsh plugin --profile web add github:qing-yylx/DSH-550W-Theme
```

**Repo:** [qing-yylx/DSH-550W-Theme](https://github.com/qing-yylx/DSH-550W-Theme/tree/HEAD/custom-css) · **dsh:** 0.2.2-rc.1 · **Proof:** [custom-css/custom.css#--dsw-tokens](https://github.com/qing-yylx/DSH-550W-Theme/blob/HEAD/custom-css/custom.css)

### [dsh-acrylic](https://github.com/N3kOk0/dsh-acrylic)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-acrylic&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-acrylic preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-acrylic&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Windows 10 (Fluent) acrylic theme for the DSH Web GUI and desktop app: Win10 light/dark --dsw-* token palette, site-wide square corners, and bounded backdrop-filter acrylic on the sidebar, task board and right-hand file panel. Dual-half plugin: a browser half that injects the stylesheet at runtime (required on the…

```sh
dsh plugin --profile web add github:N3kOk0/dsh-acrylic
```

**Repo:** [N3kOk0/dsh-acrylic](https://github.com/N3kOk0/dsh-acrylic) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/css.js#--dsw-tokens](https://github.com/N3kOk0/dsh-acrylic/blob/HEAD/lib/css.js)

### [dsh-adiv-theme](https://github.com/Age10-Moyu/dsh-adiv-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-adiv-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-adiv-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-adiv-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A warm parchment theme for DeepSeek Harness: paper-toned canvas, burnt-orange accent, ring-based depth, and a serif/sans typographic split.

```sh
dsh plugin --profile web add github:Age10-Moyu/dsh-adiv-theme
```

**Repo:** [Age10-Moyu/dsh-adiv-theme](https://github.com/Age10-Moyu/dsh-adiv-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Age10-Moyu/dsh-adiv-theme/blob/HEAD/lib/client.js)

### [dsh-alice-skin](https://github.com/wujiuyi55-sketch/dsh-alice-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-alice-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-alice-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-alice-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Alice Nation 主题皮肤:美化 DSH Web 界面,并提供多位角色的点击换装

```sh
dsh plugin --profile web add github:wujiuyi55-sketch/dsh-alice-skin
```

**Repo:** [wujiuyi55-sketch/dsh-alice-skin](https://github.com/wujiuyi55-sketch/dsh-alice-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/wujiuyi55-sketch/dsh-alice-skin/blob/HEAD/lib/client.js)

### [dsh-amadeus-skin-veagau](https://github.com/Veagau/dsh-amadeus-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-amadeus-skin-veagau&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-amadeus-skin-veagau preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-amadeus-skin-veagau&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A crimson terminal-inspired theme for DeepSeek Harness.

```sh
dsh plugin --profile web add github:Veagau/dsh-amadeus-skin
```

**Repo:** [Veagau/dsh-amadeus-skin](https://github.com/Veagau/dsh-amadeus-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Veagau/dsh-amadeus-skin/blob/HEAD/package.json)

### [dsh-angelina-themes](https://github.com/bilbillm/deepseek-harness-angelina-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelina-themes&scheme=dark"><img src="https://raw.githubusercontent.com/bilbillm/deepseek-harness-angelina-themes/main/src/assets/angelina-light-hero.webp" width="360" alt="dsh-angelina-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelina-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Angelina light and dark glass themes with restrained parallax for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:bilbillm/deepseek-harness-angelina-themes
```

**Repo:** [bilbillm/deepseek-harness-angelina-themes](https://github.com/bilbillm/deepseek-harness-angelina-themes) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/bilbillm/deepseek-harness-angelina-themes/blob/HEAD/package.json)

### [dsh-anime-theme](https://github.com/zxr2115-1/dsh-anime-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-theme&scheme=dark"><img src="https://raw.githubusercontent.com/zxr2115-1/dsh-anime-theme/HEAD/assets/preview.jpg" width="360" alt="dsh-anime-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 二次元壁纸主题插件：按需直取随机二次元图片作为背景，四档铺满方式、边缘羽化、毛玻璃适配与可拖动控制坞，原生适配深浅色主题。

```sh
dsh plugin --profile web add github:zxr2115-1/dsh-anime-theme
```

**Repo:** [zxr2115-1/dsh-anime-theme](https://github.com/zxr2115-1/dsh-anime-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/zxr2115-1/dsh-anime-theme/blob/HEAD/client.js)

### [dsh-any-background](https://github.com/Tkingxiao/dsh-any-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-any-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-any-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-any-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance plugin: custom theme colour via a PS-style colour wheel, background wallpaper with opacity and blur, main and settings surfaces styled separately.

```sh
dsh plugin --profile web add github:Tkingxiao/dsh-any-background
```

**Repo:** [Tkingxiao/dsh-any-background](https://github.com/Tkingxiao/dsh-any-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Tkingxiao/dsh-any-background/blob/HEAD/package.json)

### [dsh-any-background-plus](https://github.com/lilcandi/dsh-any-background-plus)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-any-background-plus&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-any-background-plus preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-any-background-plus&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance plugin for DeepSeek Harness: custom theme color (PS-style color wheel), background wallpaper with opacity/blur controls, and separate main/settings interface opacity.

```sh
dsh plugin --profile web add github:lilcandi/dsh-any-background-plus
```

**Repo:** [lilcandi/dsh-any-background-plus](https://github.com/lilcandi/dsh-any-background-plus) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lilcandi/dsh-any-background-plus/blob/HEAD/package.json)

### [dsh-aqua](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aqua&scheme=dark"><img src="https://raw.githubusercontent.com/WYH66666666/DSH/HEAD/assets/2.png" width="360" alt="dsh-aqua preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aqua&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aqua, a toggleable deep-sea theme layer for the DeepSeek Harness web surface.

```sh
dsh plugin --profile web add github:WYH66666666/DSH-Transparent-UI-Plugin
```

**Repo:** [WYH66666666/DSH-Transparent-UI-Plugin](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin) · **License:** MIT · **Package:** [`@deepseek-ai/dsh-client-ui-aqua`](https://www.npmjs.com/package/@deepseek-ai/dsh-client-ui-aqua) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/WYH66666666/DSH-Transparent-UI-Plugin/blob/HEAD/package.json)

### [DSH-Aqua-Theme](https://github.com/lcb522/DSH-Aqua-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Aqua-Theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Aqua-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Aqua-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aqua: a highly customizable glassmorphism theme for the Web surface — adjustable blur, frost, fluid or wallpaper backdrop, unified corners, and motion

```sh
dsh plugin --profile web add github:lcb522/DSH-Aqua-Theme
```

**Repo:** [lcb522/DSH-Aqua-Theme](https://github.com/lcb522/DSH-Aqua-Theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lcb522/DSH-Aqua-Theme/blob/HEAD/package.json)

### [dsh-aqua-theme-acdsh486](https://github.com/acdsh4869/dsh-aqua-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aqua-theme-acdsh486&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aqua-theme-acdsh486 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aqua-theme-acdsh486&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aqua: a highly customizable glassmorphism theme for the Web surface — adjustable blur, frost, fluid or wallpaper backdrop, unified corners, and motion

```sh
dsh plugin --profile web add github:acdsh4869/dsh-aqua-theme
```

**Repo:** [acdsh4869/dsh-aqua-theme](https://github.com/acdsh4869/dsh-aqua-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/acdsh4869/dsh-aqua-theme/blob/HEAD/package.json)

### [DSH-Aqua-Theme-shisiyuc](https://github.com/shisiyu-cmd/DSH-Aqua-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Aqua-Theme-shisiyuc&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Aqua-Theme-shisiyuc preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Aqua-Theme-shisiyuc&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aqua: a glassmorphism theme for the DSH Web UI with photo and video wallpapers, frosted-glass panels and adaptive text. Adapted for dsh 0.2.1-rc.3.

```sh
dsh plugin --profile web add github:shisiyu-cmd/DSH-Aqua-Theme
```

**Repo:** [shisiyu-cmd/DSH-Aqua-Theme](https://github.com/shisiyu-cmd/DSH-Aqua-Theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/shisiyu-cmd/DSH-Aqua-Theme/blob/HEAD/lib/client.js)

### [dsh-arcaea-theme](https://github.com/a1swg1159-pixel/dsh-arcaea-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-arcaea-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-arcaea-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-arcaea-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

An original high-key prismatic memory theme for the DeepSeek Harness web UI.

```sh
dsh plugin --profile web add github:a1swg1159-pixel/dsh-arcaea-theme
```

**Repo:** [a1swg1159-pixel/dsh-arcaea-theme](https://github.com/a1swg1159-pixel/dsh-arcaea-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/a1swg1159-pixel/dsh-arcaea-theme/blob/HEAD/package.json)

### [dsh-arknights-theme](https://github.com/Theflowyears/dsh-arknights-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-arknights-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Theflowyears/dsh-arknights-theme/HEAD/assets/0d555849af53296a423101fb2319e4d3-preview.webp" width="360" alt="dsh-arknights-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-arknights-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为《明日方舟》玩家在 DSH Web 上构建沉浸感：12 张整屏壁纸（按画面自适应的边缘虚化）、按每张图解算的玻璃与文字色、罗德岛图标体系，以及签字式的授权与选择交互。 / Building immersion for Arknights players on the DSH Web GUI: twelve full-screen wallpapers with per-image edge blur, glass and ink solved from each picture, Rhodes Island iconography…

```sh
dsh plugin --profile web add github:Theflowyears/dsh-arknights-theme
```

**Repo:** [Theflowyears/dsh-arknights-theme](https://github.com/Theflowyears/dsh-arknights-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [assets/skin.css#--dsw-tokens](https://github.com/Theflowyears/dsh-arknights-theme/blob/HEAD/assets/skin.css)

### [dsh-ascii-sharks-wallpaper](https://github.com/MouQianDi0/dsh-ascii-sharks-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ascii-sharks-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ascii-sharks-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ascii-sharks-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated ASCII sharks and fish schools drawn as the DeepSeek Harness window wallpaper.

```sh
dsh plugin --profile web add github:MouQianDi0/dsh-ascii-sharks-wallpaper
```

**Repo:** [MouQianDi0/dsh-ascii-sharks-wallpaper](https://github.com/MouQianDi0/dsh-ascii-sharks-wallpaper) · **dsh:** 0.2.1-rc.2

*repository returns 404 as of 2026-11-02*

### [dsh-assistant-skin](https://github.com/zanechen6/dsh-assistant-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-assistant-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-assistant-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-assistant-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DSH Web GUI 换上一套「助理皮肤」：黑蓝暗调主题 + 会话区形象（静图/循环片段）+ 形象切换 + 常驻与稀有触发的动作调度。不改 DSH 源码，卸载即还原。

```sh
dsh plugin --profile web add github:zanechen6/dsh-assistant-skin
```

**Repo:** [zanechen6/dsh-assistant-skin](https://github.com/zanechen6/dsh-assistant-skin) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zanechen6/dsh-assistant-skin/blob/HEAD/package.json)

### [dsh-asuka-school-theme](https://github.com/Yyyyyylor/dsh-asuka-school-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-asuka-school-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-asuka-school-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-asuka-school-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Asuka School // 02 theme for the DeepSeek Harness web UI.

```sh
dsh plugin --profile web add github:Yyyyyylor/dsh-asuka-school-theme
```

**Repo:** [Yyyyyylor/dsh-asuka-school-theme](https://github.com/Yyyyyylor/dsh-asuka-school-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Yyyyyylor/dsh-asuka-school-theme/blob/HEAD/package.json)

### [dsh-aurora](https://github.com/wenliang9527/dsh-themes/tree/HEAD/plugins/dsh-aurora/persist)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eight --dsw-* palettes for the dsh Web UI (aurora, sakura, bamboo, violet, amber, abyss, graphite, midnight), each with light and dark.

```sh
dsh plugin --profile web add github:wenliang9527/dsh-themes
```

**Repo:** [wenliang9527/dsh-themes](https://github.com/wenliang9527/dsh-themes/tree/HEAD/plugins/dsh-aurora/persist) · **dsh:** 0.1.1-rc.2 · **Proof:** [plugins/dsh-aurora/persist/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/wenliang9527/dsh-themes/blob/HEAD/plugins/dsh-aurora/persist/package.json)

### [dsh-aurora-skin](https://github.com/breaker505/dsh-aurora-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Three hand-tuned skins for DeepSeek Harness (DSH): Aurora (deep navy + electric cyan + warm coral), Paper (cool white + deep teal, daytime reading), and Hologram (near-black + lime-cyan, terminal vibes). Pure --dsw-alias-* token system, no core patches, persisted in localStorage.

```sh
dsh plugin --profile web add github:breaker505/dsh-aurora-skin
```

**Repo:** [breaker505/dsh-aurora-skin](https://github.com/breaker505/dsh-aurora-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/breaker505/dsh-aurora-skin/blob/HEAD/package.json)

### [dsh-aurora-wallpaper](https://github.com/wangkaxds/dsh-aurora-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine 壁纸作为 DeepSeek Harness 网页界面的动态背景（动态 Cordis 插件）

```sh
dsh plugin --profile web add github:wangkaxds/dsh-aurora-wallpaper
```

**Repo:** [wangkaxds/dsh-aurora-wallpaper](https://github.com/wangkaxds/dsh-aurora-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/client.js#--dsw-tokens](https://github.com/wangkaxds/dsh-aurora-wallpaper/blob/HEAD/src/client.js)

### [dsh-aurora-wallpaper-yibo06](https://github.com/YIBO06/dsh-aurora-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-wallpaper-yibo06&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora-wallpaper-yibo06 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-wallpaper-yibo06&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Generative aurora wallpaper for DeepSeek Harness: animated color fields with 13 palettes, breathing and motion controls, plus your own photo or video as the backdrop.

```sh
dsh plugin --profile web add github:YIBO06/dsh-aurora-wallpaper
```

**Repo:** [YIBO06/dsh-aurora-wallpaper](https://github.com/YIBO06/dsh-aurora-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/YIBO06/dsh-aurora-wallpaper/blob/HEAD/package.json)

### [dsh-ayanami-theme](https://github.com/ayanamirei0/dsh-ayanami-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ayanami-theme&scheme=dark"><img src="https://raw.githubusercontent.com/ayanamirei0/dsh-ayanami-theme/HEAD/preview.png" width="360" alt="dsh-ayanami-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ayanami-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ayanami Rei theme for DeepSeek Harness: a fixed anime backdrop and translucent ice-blue surfaces, with the stock layout and controls untouched.

```sh
dsh plugin --profile web add github:ayanamirei0/dsh-ayanami-theme
```

**Repo:** [ayanamirei0/dsh-ayanami-theme](https://github.com/ayanamirei0/dsh-ayanami-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ayanamirei0/dsh-ayanami-theme/blob/HEAD/lib/client.js)

### [dsh-azure-maid-skin](https://github.com/erha2777/dsh-azure-maid-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-azure-maid-skin&scheme=dark"><img src="https://raw.githubusercontent.com/erha2777/dsh-azure-maid-skin/HEAD/preview/dark1.png" width="360" alt="dsh-azure-maid-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-azure-maid-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

蓝瓷女仆 · Azure Maid —— 一个可跟随系统切换深浅色的 DSH Web GUI 主题皮肤:深蓝发色主调 / 蕾丝冷白提亮 / 青宝石点缀,覆盖 90 个语义 token

```sh
dsh plugin --profile web add github:erha2777/dsh-azure-maid-skin
```

**Repo:** [erha2777/dsh-azure-maid-skin](https://github.com/erha2777/dsh-azure-maid-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/styles/azure-maid.css#--dsw-tokens](https://github.com/erha2777/dsh-azure-maid-skin/blob/HEAD/lib/styles/azure-maid.css)

### [dsh-background-by-model](https://github.com/HarmlessFunny/dsh-background-by-model)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-by-model&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-by-model preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-by-model&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance plugin for DeepSeek Harness: an ordered list of model rules, each carrying its own wallpapers — every image with its own framing and theme color — plus layout mode, opacity and blur; the background follows the model you switch to, and a rule can rotate through several images on its own rhythm.

```sh
dsh plugin --profile web add github:HarmlessFunny/dsh-background-by-model
```

**Repo:** [HarmlessFunny/dsh-background-by-model](https://github.com/HarmlessFunny/dsh-background-by-model) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/HarmlessFunny/dsh-background-by-model/blob/HEAD/package.json)

### [dsh-background-image-asukaq01](https://github.com/ASUKAq01/dsh-background-image)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-image-asukaq01&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-image-asukaq01 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-image-asukaq01&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background image for the DeepSeek Harness Web UI, with adjustable opacity and blur.

```sh
dsh plugin --profile web add github:ASUKAq01/dsh-background-image
```

**Repo:** [ASUKAq01/dsh-background-image](https://github.com/ASUKAq01/dsh-background-image) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/ASUKAq01/dsh-background-image/blob/HEAD/client.js)

### [dsh-background-liuliyis](https://github.com/liuliyisui/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-liuliyis&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-liuliyis preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-liuliyis&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background plugin for the DeepSeek Harness Web GUI: a wallpaper (image/animated image/video) or the built-in aurora gradient painted on one layer behind the app, with frosted-glass chrome and a persisted settings namespace driven by a floating control panel.

```sh
dsh plugin --profile web add github:liuliyisui/dsh-background
```

**Repo:** [liuliyisui/dsh-background](https://github.com/liuliyisui/dsh-background) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/liuliyisui/dsh-background/blob/HEAD/package.json)

### [dsh-background-plugin](https://github.com/yzf-king/dsh-background-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background image with adjustable opacity, fit, blur and dim for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:yzf-king/dsh-background-plugin
```

**Repo:** [yzf-king/dsh-background-plugin](https://github.com/yzf-king/dsh-background-plugin) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yzf-king/dsh-background-plugin/blob/HEAD/package.json)

### [dsh-background-retmon23](https://github.com/retmon2333/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-retmon23&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-retmon23 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-retmon23&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 自定义背景壁纸：本机单图／文件夹轮播、透明模糊遮罩、侧栏与输入框扩展、樱花／雪花特效

```sh
dsh plugin --profile web add github:retmon2333/dsh-background
```

**Repo:** [retmon2333/dsh-background](https://github.com/retmon2333/dsh-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/retmon2333/dsh-background/blob/HEAD/lib/client.js)

### [dsh-background-studio](https://github.com/SoulZhou/dsh-background-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-studio&scheme=dark"><img src="https://raw.githubusercontent.com/SoulZhou/dsh-background-studio/HEAD/screenshots/canvas-custom.jpg" width="360" alt="dsh-background-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Multi-style backgrounds for DeepSeek Harness: six palettes, your own image, or any solid color, with adjustable backdrop opacity and a dedicated Background settings page.

```sh
dsh plugin --profile web add github:SoulZhou/dsh-background-studio
```

**Repo:** [SoulZhou/dsh-background-studio](https://github.com/SoulZhou/dsh-background-studio) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/SoulZhou/dsh-background-studio/blob/HEAD/client.js)

### [dsh-background-swapper](https://github.com/DevTarlow/dsh-background-swapper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-swapper&scheme=dark"><img src="https://raw.githubusercontent.com/DevTarlow/dsh-background-swapper/HEAD/screenshot.png" width="360" alt="dsh-background-swapper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-swapper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness plugin: set a photo as the harness background, name and paginate a library of them, and tint, blur or fade the interface on top.

```sh
dsh plugin --profile web add github:DevTarlow/dsh-background-swapper
```

**Repo:** [DevTarlow/dsh-background-swapper](https://github.com/DevTarlow/dsh-background-swapper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/DevTarlow/dsh-background-swapper/blob/HEAD/client.js)

### [dsh-background-wenhaoli](https://github.com/wenhaolin-svg/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-wenhaoli&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-wenhaoli preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-wenhaoli&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Replace the DeepSeek Harness solid background with your own image, with an in-app editor for fit, blur, veil and interface opacity.

```sh
dsh plugin --profile web add github:wenhaolin-svg/dsh-background
```

**Repo:** [wenhaolin-svg/dsh-background](https://github.com/wenhaolin-svg/dsh-background) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/wenhaolin-svg/dsh-background/blob/HEAD/client.js)

### [dsh-base16-skins](https://github.com/clevebitr/dsh-base16-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-base16-skins&scheme=dark"><img src="https://raw.githubusercontent.com/clevebitr/dsh-base16-skins/HEAD/skins/base16-nord/preview/dark.jpg" width="360" alt="dsh-base16-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-base16-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

配色方案，作为 DSH Web GUI 皮肤（ 的 v2 纯资产皮肤目录）。

```sh
dsh plugin --profile web add github:clevebitr/dsh-base16-skins
```

**Repo:** [clevebitr/dsh-base16-skins](https://github.com/clevebitr/dsh-base16-skins) · **dsh:** 0.1.1-rc.2 · **Proof:** [skins/base16-ayu-light/skin.css#--dsw-tokens](https://github.com/clevebitr/dsh-base16-skins/blob/HEAD/skins/base16-ayu-light/skin.css)

### [dsh-beige-theme](https://github.com/SweetCandy-gift/dsh-beige-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-beige-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-beige-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-beige-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

米黄色皮肤 — DeepSeek Harness 主题皮肤

```sh
dsh plugin --profile web add github:SweetCandy-gift/dsh-beige-theme
```

**Repo:** [SweetCandy-gift/dsh-beige-theme](https://github.com/SweetCandy-gift/dsh-beige-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/SweetCandy-gift/dsh-beige-theme/blob/HEAD/package.json)

### [dsh-bg](https://github.com/liulifu/dsh-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web background switcher: per-panel background images for the left sidebar and the right details drawer, plus a seamless whole-screen mode where both panels show one continuous image.

```sh
dsh plugin --profile web add github:liulifu/dsh-bg
```

**Repo:** [liulifu/dsh-bg](https://github.com/liulifu/dsh-bg) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/liulifu/dsh-bg/blob/HEAD/lib/client.js)

### [dsh-bg-changer](https://github.com/GIN0076/dsh-bg-changer)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-changer&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-changer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-changer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness background wallpaper plugin: upload an image and tune fit/scale/position/opacity/blur plus interface translucency, from a row at the bottom of Settings > General.

```sh
dsh plugin --profile web add github:GIN0076/dsh-bg-changer
```

**Repo:** [GIN0076/dsh-bg-changer](https://github.com/GIN0076/dsh-bg-changer) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/GIN0076/dsh-bg-changer/blob/HEAD/lib/client.js)

### [dsh-bg-new](https://github.com/sz1698/dsh-bg-new)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-new&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-new preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-new&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 插件：给 DeepSeek Harness 换网页界面背景（系统预设/纯色/渐变/图片/视频）。侧栏「壁纸」按钮弹出右侧抽屉，滚轮+拖动的小图同时管缩放与定位，支持毛玻璃质感、本地媒体伺服、客户端即时生效并持久化到 settings；模型也可用 bg_apply 工具直接换。

```sh
dsh plugin --profile web add github:sz1698/dsh-bg-new
```

**Repo:** [sz1698/dsh-bg-new](https://github.com/sz1698/dsh-bg-new) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/sz1698/dsh-bg-new/blob/HEAD/package.json)

### [dsh-bg-panel](https://github.com/theroi/dsh-bg-panel)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-panel&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-panel preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-panel&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

背景自定义面板：侧边栏列表入口，支持导入图片 / GIF / 视频做整页背景，带等比预览、裁剪器、历史图库，文件存在宿主目录里。

```sh
dsh plugin --profile web add github:theroi/dsh-bg-panel
```

**Repo:** [theroi/dsh-bg-panel](https://github.com/theroi/dsh-bg-panel) · **dsh:** 0.2.0-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/theroi/dsh-bg-panel/blob/HEAD/client.js)

### [dsh-bg-plugin-huangfur](https://github.com/huangfuren/dsh-bg-plugin/tree/HEAD/client-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-plugin-huangfur&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-plugin-huangfur preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-plugin-huangfur&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH plugin: persistent full-window background image - upload, live preview, opacity/brightness/mask/blur/position/fit, config persisted to disk. Two packages: host + client.

```sh
dsh plugin --profile web add github:huangfuren/dsh-bg-plugin
```

**Repo:** [huangfuren/dsh-bg-plugin](https://github.com/huangfuren/dsh-bg-plugin/tree/HEAD/client-bg) · **dsh:** 0.2.0-rc.2 · **Proof:** [client-bg/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/huangfuren/dsh-bg-plugin/blob/HEAD/client-bg/package.json)

### [dsh-bg-studio](https://github.com/yomo1024/dsh-bg-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-studio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 claude-style 主题加背景图、透明度、侧栏/导航字号与导航折叠的原生设置分区

```sh
dsh plugin --profile web add github:yomo1024/dsh-bg-studio
```

**Repo:** [yomo1024/dsh-bg-studio](https://github.com/yomo1024/dsh-bg-studio) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/yomo1024/dsh-bg-studio/blob/HEAD/lib/client.js)

### [dsh-bg-switcher](https://github.com/Bainianzzz/dsh-bg-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-switcher&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-switcher preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-switcher&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness plugin: switch the window background to a preset or a custom image URL

```sh
dsh plugin --profile web add github:Bainianzzz/dsh-bg-switcher
```

**Repo:** [Bainianzzz/dsh-bg-switcher](https://github.com/Bainianzzz/dsh-bg-switcher) · **dsh:** 0.2.0-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-bili-wallpaper](https://github.com/st21a1/dsh-bili-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bili-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/st21a1/dsh-bili-wallpaper/HEAD/assets/screenshot-settings.png" width="360" alt="dsh-bili-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bili-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Play a Bilibili live room or video behind the DeepSeek Harness Web GUI. Scan-login with your own account, paste a live-room link or video URL, pick the quality tier — with adjustable blur, scrim and panel opacity.

```sh
dsh plugin --profile web add github:st21a1/dsh-bili-wallpaper
```

**Repo:** [st21a1/dsh-bili-wallpaper](https://github.com/st21a1/dsh-bili-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/st21a1/dsh-bili-wallpaper/blob/HEAD/client.js)

### [dsh-bing-wallpaper](https://github.com/lmxcode/dsh-bing-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bing-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bing-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bing-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

必应每日壁纸作为 DeepSeek Harness 界面背景：每天自动更换，可选最近 30 天任意一天。Bing daily wallpaper for DeepSeek Harness: auto-refresh every day, pin any of the last 30 days.

```sh
dsh plugin --profile web add github:lmxcode/dsh-bing-wallpaper
```

**Repo:** [lmxcode/dsh-bing-wallpaper](https://github.com/lmxcode/dsh-bing-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lmxcode/dsh-bing-wallpaper/blob/HEAD/package.json)

### [dsh-black-whale](https://github.com/147228/dsh-black-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-black-whale&scheme=dark"><img src="https://raw.githubusercontent.com/147228/dsh-black-whale/main/preview/dark.png" width="360" alt="dsh-black-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-black-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Black Whale Lab --dsw-* token skin for the dsh Web UI: 黑鲸 × 夕小瑶 laboratory look.

```sh
dsh plugin --profile web add github:147228/dsh-black-whale
```

**Repo:** [147228/dsh-black-whale](https://github.com/147228/dsh-black-whale) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/black-whale.module.css#--dsw-tokens](https://github.com/147228/dsh-black-whale/blob/HEAD/src/client/black-whale.module.css)

### [dsh-blockworld-theme](https://github.com/zebbkira/dsh-blockworld-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blockworld-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-blockworld-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blockworld-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A deterministic block-world skin and context castle for the DeepSeek Harness web GUI.

```sh
dsh plugin --profile web add github:zebbkira/dsh-blockworld-theme
```

**Repo:** [zebbkira/dsh-blockworld-theme](https://github.com/zebbkira/dsh-blockworld-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zebbkira/dsh-blockworld-theme/blob/HEAD/package.json)

### [dsh-blue-whale](https://github.com/starslittle/dsh-blue-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blue-whale&scheme=dark"><img src="https://raw.githubusercontent.com/starslittle/dsh-blue-whale/HEAD/docs/compare-brand.png" width="360" alt="dsh-blue-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blue-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Official DeepSeek Chat blue-whale default skin for DeepSeek Harness. Light and dark follow the built-in appearance; brand tokens use #4D6BFE.

```sh
dsh plugin --profile web add github:starslittle/dsh-blue-whale
```

**Repo:** [starslittle/dsh-blue-whale](https://github.com/starslittle/dsh-blue-whale) · **License:** MIT · **Package:** [`dsh-blue-whale`](https://www.npmjs.com/package/dsh-blue-whale) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/starslittle/dsh-blue-whale/blob/HEAD/package.json)

### [dsh-blur-theme](https://github.com/hashdiana/dsh-blur-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blur-theme&scheme=dark"><img src="https://raw.githubusercontent.com/hashdiana/dsh-blur-theme/main/p1.png" width="360" alt="dsh-blur-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blur-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Frosted-glass --dsw-* theme for the dsh Web UI: floating rounded sidebar, frosted header, floating composer, and a live blur slider.

```sh
dsh plugin --profile web add github:hashdiana/dsh-blur-theme
```

**Repo:** [hashdiana/dsh-blur-theme](https://github.com/hashdiana/dsh-blur-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/hashdiana/dsh-blur-theme/blob/HEAD/package.json)

### [dsh-bright-focus-theme](https://github.com/gh503/dsh-bright-focus-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bright-focus-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bright-focus-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bright-focus-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

明亮专注主题：明亮活泼、光影层次、玻璃透明感、可读性优先；设置页可调强调色/背景图/透明度/配套主题；白天黑夜跟随官方外观设置。

```sh
dsh plugin --profile web add github:gh503/dsh-bright-focus-theme
```

**Repo:** [gh503/dsh-bright-focus-theme](https://github.com/gh503/dsh-bright-focus-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/gh503/dsh-bright-focus-theme/blob/HEAD/lib/client.js)

### [dsh-bubble-skins](https://github.com/copyninja123/dsh-bubble-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bubble-skins&scheme=dark"><img src="https://raw.githubusercontent.com/copyninja123/dsh-bubble-skins/HEAD/assets/screenshots/glass.png" width="360" alt="dsh-bubble-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bubble-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 用户消息气泡样式库：为 Web 界面提供多套可切换的用户气泡皮肤 \| Multi-style user message bubble skins for the DSH Web GUI

```sh
dsh plugin --profile web add github:copyninja123/dsh-bubble-skins
```

**Repo:** [copyninja123/dsh-bubble-skins](https://github.com/copyninja123/dsh-bubble-skins) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/copyninja123/dsh-bubble-skins/blob/HEAD/client.js)

### [dsh-card-theme](https://github.com/DaSea/dsh-card-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-card-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-card-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-card-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI theme studio with three palettes (Nord, Solarized, One Dark), per-mode customization (accent, background, foreground, translucent sidebar, contrast, background image), an optional card layout for the left/center/right shell columns…

```sh
dsh plugin --profile web add github:DaSea/dsh-card-theme
```

**Repo:** [DaSea/dsh-card-theme](https://github.com/DaSea/dsh-card-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/DaSea/dsh-card-theme/blob/HEAD/package.json)

### [dsh-catppuccin](https://github.com/zhijun-dai/Catppuccin-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-catppuccin&scheme=dark"><img src="https://raw.githubusercontent.com/zhijun-dai/dsh-Catppuccin/HEAD/assets/preview.webp" width="360" alt="dsh-catppuccin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-catppuccin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Catppuccin pastel themes for DeepSeek Harness: Latte, Frappe, Macchiato, and Mocha.

```sh
dsh plugin --profile web add github:zhijun-dai/Catppuccin-dsh-theme
```

**Repo:** [zhijun-dai/Catppuccin-dsh-theme](https://github.com/zhijun-dai/Catppuccin-dsh-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhijun-dai/Catppuccin-dsh-theme/blob/HEAD/package.json)

### [dsh-catppuccin-nonamelego](https://github.com/NoNameLeGo/dsh-catppuccin-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-catppuccin-nonamelego&scheme=dark"><img src="https://raw.githubusercontent.com/NoNameLeGo/dsh-catppuccin/HEAD/assets/previews/latte.png" width="360" alt="dsh-catppuccin-nonamelego preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-catppuccin-nonamelego&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Catppuccin themes for the DeepSeek Harness web GUI: Latte, Frappe, Macchiato and Mocha.

```sh
dsh plugin --profile web add github:NoNameLeGo/dsh-catppuccin-theme
```

**Repo:** [NoNameLeGo/dsh-catppuccin-theme](https://github.com/NoNameLeGo/dsh-catppuccin-theme) · **License:** MIT · **Package:** [`dsh-catppuccin`](https://www.npmjs.com/package/dsh-catppuccin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/NoNameLeGo/dsh-catppuccin-theme/blob/HEAD/package.json)

### [dsh-chat-background](https://github.com/yezitotempeace/dsh-chat-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-chat-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

聊天背景美化：12 套随深浅主题自适应的渐变预设、本地图片/视频、清晰度、透明度、亮度、对比度、饱和度、缩放、遮罩与界面玻璃质感

```sh
dsh plugin --profile web add github:yezitotempeace/dsh-chat-background
```

**Repo:** [yezitotempeace/dsh-chat-background](https://github.com/yezitotempeace/dsh-chat-background) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/yezitotempeace/dsh-chat-background/blob/HEAD/lib/client.js)

### [dsh-chat-skin](https://github.com/1m01m0/dsh-chat-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-chat-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Client plugin with six gradient presets, custom wallpaper, and a Settings General skin card.

```sh
dsh plugin --profile web add github:1m01m0/dsh-chat-skin
```

**Repo:** [1m01m0/dsh-chat-skin](https://github.com/1m01m0/dsh-chat-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/1m01m0/dsh-chat-skin/blob/HEAD/package.json)

### [dsh-chat-skin-huangyua](https://github.com/huangyuanhu3-dev/dsh-chat-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin-huangyua&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-chat-skin-huangyua preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin-huangyua&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 DSH 聊天换背景：深浅遮罩、毛玻璃、CSS 动画、字体与 emoji 图标，全部实时预览并持久保存。

```sh
dsh plugin --profile web add github:huangyuanhu3-dev/dsh-chat-skin
```

**Repo:** [huangyuanhu3-dev/dsh-chat-skin](https://github.com/huangyuanhu3-dev/dsh-chat-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/huangyuanhu3-dev/dsh-chat-skin/blob/HEAD/client.js)

### [dsh-chat-wallpaper](https://github.com/LeeRolling/dsh-chat-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-chat-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

缁?DeepSeek Harness 鐨勫紑鍦鸿棰?+ 鑱婂ぉ搴曞浘 + 澶у瓧妯箙鎻掍欢锛氬紑鏈哄姩鐢讳箣鍚庡叏灞忔挱涓€娈佃棰戙€佹挱瀹屾贰鍑轰氦鍥炶亰澶╋紝搴曞浘涓庡ぇ瀛楃敱鐢ㄦ埛鑷€夈€侫 fullscreen intro video + chat wallpaper + big text banner plugin for DSH.

```sh
dsh plugin --profile web add github:LeeRolling/dsh-chat-wallpaper
```

**Repo:** [LeeRolling/dsh-chat-wallpaper](https://github.com/LeeRolling/dsh-chat-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/LeeRolling/dsh-chat-wallpaper/blob/HEAD/lib/client.js)

### [dsh-chat-wallpaper-yuxiangw](https://github.com/yuxiangwhn/dsh-chat-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-wallpaper-yuxiangw&scheme=dark"><img src="https://raw.githubusercontent.com/yuxiangwhn/dsh-chat-wallpaper/HEAD/assets/wallpaper-preview.jpg" width="360" alt="dsh-chat-wallpaper-yuxiangw preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-wallpaper-yuxiangw&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Image wallpaper behind the DeepSeek Harness chat UI: glass surfaces in front of it, frosted composer and user bubbles, +5px of blur once a conversation has content, and a frosted backdrop behind settings-style overlays.

```sh
dsh plugin --profile web add github:yuxiangwhn/dsh-chat-wallpaper
```

**Repo:** [yuxiangwhn/dsh-chat-wallpaper](https://github.com/yuxiangwhn/dsh-chat-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/yuxiangwhn/dsh-chat-wallpaper/blob/HEAD/lib/client.js)

### [dsh-cindy-skin](https://github.com/nothing688/dsh-cindy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cindy-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cindy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cindy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cindy 皮肤 for DSH Desktop — 以官方 ctx.theme 扩展点覆盖设计 token（Cindy 暖象牙/中性近黑色板、Inter 字体、12px 容器圆角、零阴影、150/200/250ms 动效），不修改 app.asar。

```sh
dsh plugin --profile web add github:nothing688/dsh-cindy-skin
```

**Repo:** [nothing688/dsh-cindy-skin](https://github.com/nothing688/dsh-cindy-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/nothing688/dsh-cindy-skin/blob/HEAD/package.json)

### [dsh-classic-colorways](https://github.com/heiyouhu/dsh-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-classic-colorways&scheme=dark"><img src="https://raw.githubusercontent.com/heiyouhu/dsh-themes/main/assets/previews/nord-dark.png" width="360" alt="dsh-classic-colorways preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-classic-colorways&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance skin pack for the DeepSeek Harness Web GUI: Nord, Gruvbox, Solarized, Dracula, and Tokyo Night, each with light and dark variants.

```sh
dsh plugin --profile web add github:heiyouhu/dsh-themes
```

**Repo:** [heiyouhu/dsh-themes](https://github.com/heiyouhu/dsh-themes) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/heiyouhu/dsh-themes/blob/HEAD/package.json)

### [dsh-claude-code-desktop-theme](https://github.com/165890/dsh-claude-code-desktop-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-code-desktop-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-code-desktop-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-code-desktop-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Code desktop look for the DeepSeek Harness Web GUI: warm cream surfaces, terracotta accent, serif interface, Absolutely code palette, real session status dots, composer HUD, diff review drawer and the merged usage overview card.

```sh
dsh plugin --profile web add github:165890/dsh-claude-code-desktop-theme
```

**Repo:** [165890/dsh-claude-code-desktop-theme](https://github.com/165890/dsh-claude-code-desktop-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/165890/dsh-claude-code-desktop-theme/blob/HEAD/package.json)

### [dsh-claude-code-theme](https://github.com/Klop233/dsh-claude-code-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-code-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-code-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-code-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Desktop visual theme for the DeepSeek Harness Web GUI — warm paper palette, terracotta accent, readable prose, quiet surfaces and a continuous composer.

```sh
dsh plugin --profile web add github:Klop233/dsh-claude-code-theme
```

**Repo:** [Klop233/dsh-claude-code-theme](https://github.com/Klop233/dsh-claude-code-theme) · **dsh:** 0.2.0-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-claude-desktop-theme](https://github.com/zkforge/dsh-claude-desktop-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-desktop-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-desktop-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-desktop-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Code Desktop-style theme for DeepSeek Harness (DSH) Desktop on macOS and Windows, with light/dark themes, model/effort pickers and an interactive pixel whale

```sh
dsh plugin --profile web add github:zkforge/dsh-claude-desktop-theme
```

**Repo:** [zkforge/dsh-claude-desktop-theme](https://github.com/zkforge/dsh-claude-desktop-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zkforge/dsh-claude-desktop-theme/blob/HEAD/package.json)

### [dsh-claude-skin](https://github.com/xiang9916/dsh-claude-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-skin&scheme=dark"><img src="https://raw.githubusercontent.com/xiang9916/dsh-claude-skin/HEAD/preview/dark.png" width="360" alt="dsh-claude-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude 风格 DSH Web 界面皮肤（fork 自 @pakiknowledge/dsh-client-ui-skin-claude）：暖黑画布、陶橙点缀、Anthropic 字体模式、跟随原生亮/暗主题

```sh
dsh plugin --profile web add github:xiang9916/dsh-claude-skin
```

**Repo:** [xiang9916/dsh-claude-skin](https://github.com/xiang9916/dsh-claude-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/xiang9916/dsh-claude-skin/blob/HEAD/lib/client.js)

### [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-style&scheme=dark"><img src="https://raw.githubusercontent.com/Nwflower/dsh-claude-style/HEAD/docs/screenshots/claude-home-dark.png" width="360" alt="dsh-claude-style preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-style&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Code Desktop theme for DeepSeek Harness (dsh) web GUI — visual & interaction overhaul

```sh
dsh plugin --profile web add github:Nwflower/dsh-claude-style
```

**Repo:** [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) · **dsh:** 0.1.7-rc.2 · **Proof:** [src/features/account/account-footer.css#--dsw-tokens](https://github.com/Nwflower/dsh-claude-style/blob/HEAD/src/features/account/account-footer.css)

### [dsh-claude-theme](https://github.com/chajiuqqq/dsh-claude-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude-style --dsw-* interface theme for the dsh Web UI.

```sh
dsh plugin --profile web add github:chajiuqqq/dsh-claude-theme
```

**Repo:** [chajiuqqq/dsh-claude-theme](https://github.com/chajiuqqq/dsh-claude-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/chajiuqqq/dsh-claude-theme/blob/HEAD/package.json)

### [dsh-claude-theme-aklnaaw](https://github.com/aklnaaw/dsh-claude-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-aklnaaw&scheme=dark"><img src="https://raw.githubusercontent.com/aklnaaw/dsh-claude-theme/HEAD/claude/preview/dark.jpg" width="360" alt="dsh-claude-theme-aklnaaw preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-aklnaaw&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude-style theme for the DeepSeek Harness Web GUI: warm cream canvas, serif reading text, coral accent — plus a clickable pixel Clawd crab.

```sh
dsh plugin --profile web add github:aklnaaw/dsh-claude-theme
```

**Repo:** [aklnaaw/dsh-claude-theme](https://github.com/aklnaaw/dsh-claude-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [claude/skin.css#--dsw-tokens](https://github.com/aklnaaw/dsh-claude-theme/blob/HEAD/claude/skin.css)

### [dsh-claude-theme-jipika](https://github.com/jipika/dsh-claude-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-jipika&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-theme-jipika preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-jipika&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude warm-ivory appearance for DeepSeek Harness: color tokens + serif typography, extracted verbatim from dsh-animation-optimization. Appearance only — no behavioral layer, so it coexists with dsh-smooth-stream.

```sh
dsh plugin --profile web add github:jipika/dsh-claude-theme
```

**Repo:** [jipika/dsh-claude-theme](https://github.com/jipika/dsh-claude-theme) · **dsh:** 0.1.7-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-claude-theme-runhuach](https://github.com/RunhuaChen/dsh-claude-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-runhuach&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-theme-runhuach preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-runhuach&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude 风格主题：暖纸质底色、赤陶强调色、Anthropic 字体，界面字号跟随正文设置缩放。A Claude-flavoured theme for DeepSeek Harness.

```sh
dsh plugin --profile web add github:RunhuaChen/dsh-claude-theme
```

**Repo:** [RunhuaChen/dsh-claude-theme](https://github.com/RunhuaChen/dsh-claude-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/RunhuaChen/dsh-claude-theme/blob/HEAD/package.json)

### [dsh-clay-theme](https://github.com/Tongnianbutongyang/dsh-clay-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-clay-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-clay-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-clay-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

软陶（Clay）主题：支持浅色模式（奶油底 + 马卡龙光晕）与深色模式（黑巧克力底 + 酒红角落光晕）；柔和浮雕、圆角与选中高亮，随 DSH 浅/深色模式自动切换。

```sh
dsh plugin --profile web add github:Tongnianbutongyang/dsh-clay-theme
```

**Repo:** [Tongnianbutongyang/dsh-clay-theme](https://github.com/Tongnianbutongyang/dsh-clay-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [clay.css#--dsw-tokens](https://github.com/Tongnianbutongyang/dsh-clay-theme/blob/HEAD/clay.css)

### [dsh-client-background](https://github.com/imcp-pro/dsh-client-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Replaces the dsh Web client base background with a randomly switching public Unsplash image, revealed through translucent base surfaces.

```sh
dsh plugin --profile web add github:imcp-pro/dsh-client-background
```

**Repo:** [imcp-pro/dsh-client-background](https://github.com/imcp-pro/dsh-client-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/background.ts#--dsw-tokens](https://github.com/imcp-pro/dsh-client-background/blob/HEAD/src/client/background.ts)

### [dsh-client-theme-cyber](https://github.com/readfish/dsh-client-theme-cyber)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-theme-cyber&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-theme-cyber preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-theme-cyber&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyber Sand theme for DeepSeek Harness Web: a dark cyber-city palette (from the reference images) plus a background.

```sh
dsh plugin --profile web add github:readfish/dsh-client-theme-cyber
```

**Repo:** [readfish/dsh-client-theme-cyber](https://github.com/readfish/dsh-client-theme-cyber) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/readfish/dsh-client-theme-cyber/blob/HEAD/package.json)

### [dsh-client-ui-mc-skin](https://github.com/lyingice/dsh-client-ui-mc-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-mc-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-mc-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-mc-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Minecraft-styled theme for the DeepSeek Harness Web client — pixel bevels, MC GUI palette, on/off switch, persistent toggles, and an optional Minecraft AE pixel font streamed on demand by the host half. · 为 DSH Web 客户端准备的 Minecraft 风格主题：像素立体按钮、MC 调色板、开关图、可持久化的开关，以及可选的 Minecraft AE 像素字体。

```sh
dsh plugin --profile web add github:lyingice/dsh-client-ui-mc-skin
```

**Repo:** [lyingice/dsh-client-ui-mc-skin](https://github.com/lyingice/dsh-client-ui-mc-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lyingice/dsh-client-ui-mc-skin/blob/HEAD/package.json)

### [dsh-client-ui-skin-bayern](https://github.com/dirtywork22/dsh-client-ui-skin-bayern)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-bayern&scheme=dark"><img src="https://raw.githubusercontent.com/dirtywork22/dsh-client-ui-skin-bayern/HEAD/preview/dark.png" width="360" alt="dsh-client-ui-skin-bayern preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-bayern&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

FC Bayern München skin for the dsh web GUI: home-red / away-white canvases, five backdrops (real match photo, drawn shirt, squad wall, Allianz-Arena, plain), 19 first-team players, 4 accent colours.

```sh
dsh plugin --profile web add github:dirtywork22/dsh-client-ui-skin-bayern
```

**Repo:** [dirtywork22/dsh-client-ui-skin-bayern](https://github.com/dirtywork22/dsh-client-ui-skin-bayern) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/dirtywork22/dsh-client-ui-skin-bayern/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-inaba-meguru](https://github.com/mol-inko/dsh-client-ui-skin-inaba-meguru)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-inaba-meguru&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-inaba-meguru preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-inaba-meguru&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

因幡巡主题皮肤（Inaba Meguru skin）for DSH Web: 三档出场强度、深/浅两版照片墙、满屏立绘、设置页。素材走 assets/ 同源路由，官方图需自备（仓库不含）。

```sh
dsh plugin --profile web add github:mol-inko/dsh-client-ui-skin-inaba-meguru
```

**Repo:** [mol-inko/dsh-client-ui-skin-inaba-meguru](https://github.com/mol-inko/dsh-client-ui-skin-inaba-meguru) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/mol-inko/dsh-client-ui-skin-inaba-meguru/blob/HEAD/client.js)

### [dsh-client-ui-skin-kitty](https://github.com/luongthimydieu/dsh-client-ui-skin-kitty)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-kitty&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-kitty preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-kitty&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hello Kitty (凯蒂猫) theme skin for the DeepSeek Harness (DSH) Web UI — pink alias-token palette with a custom wallpaper. Static profile plugin: the theme and wallpaper restore automatically on every Harness start.

```sh
dsh plugin --profile web add github:luongthimydieu/dsh-client-ui-skin-kitty
```

**Repo:** [luongthimydieu/dsh-client-ui-skin-kitty](https://github.com/luongthimydieu/dsh-client-ui-skin-kitty) · **dsh:** 0.2.1-rc.2 · **Proof:** [theme.css#--dsw-tokens](https://github.com/luongthimydieu/dsh-client-ui-skin-kitty/blob/HEAD/theme.css)

### [dsh-client-ui-skin-saber](https://github.com/IanGely/dsh-client-ui-skin-saber)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-saber&scheme=dark"><img src="https://raw.githubusercontent.com/IanGely/dsh-client-ui-skin-saber/HEAD/preview.png" width="360" alt="dsh-client-ui-skin-saber preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-saber&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Saber 昼夜双壁纸皮肤：DSH 皮肤插件（客户端注入样式表 + /skin-saber 静态资源路由 + 宿主 index 注入）

```sh
dsh plugin --profile web add github:IanGely/dsh-client-ui-skin-saber
```

**Repo:** [IanGely/dsh-client-ui-skin-saber](https://github.com/IanGely/dsh-client-ui-skin-saber) · **dsh:** 0.2.2-rc.1 · **Proof:** [assets/theme.css#--dsw-tokens](https://github.com/IanGely/dsh-client-ui-skin-saber/blob/HEAD/assets/theme.css)

### [dsh-client-ui-solarized-grid](https://github.com/EYEjunnnn/dsh-client-ui-solarized-grid)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-solarized-grid&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-solarized-grid preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-solarized-grid&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Solarized Light palette (plus Solarized Dark) and a notebook grid background for the DSH Web client, with a styled user-message bubble

```sh
dsh plugin --profile web add github:EYEjunnnn/dsh-client-ui-solarized-grid
```

**Repo:** [EYEjunnnn/dsh-client-ui-solarized-grid](https://github.com/EYEjunnnn/dsh-client-ui-solarized-grid) · **dsh:** 0.2.0-rc.2 · **Proof:** [token-sheets/base_css_default.css#--dsw-tokens](https://github.com/EYEjunnnn/dsh-client-ui-solarized-grid/blob/HEAD/token-sheets/base_css_default.css)

### [dsh-client-ui-wallpaper-gnk478](https://github.com/gnk478/dsh-client-ui-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-wallpaper-gnk478&scheme=dark"><img src="https://raw.githubusercontent.com/gnk478/dsh-client-ui-wallpaper/HEAD/docs/screenshot.png" width="360" alt="dsh-client-ui-wallpaper-gnk478 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-wallpaper-gnk478&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把本地图片/视频（Dynamic Wallpaper.app 素材）用作 DSH 桌面客户端壁纸：铺满窗口、背景模糊、面板/左右侧栏独立透明度、自动深浅字、视频缩略图、轮换与播放列表同步。· Use local images or videos as the DSH desktop client background.

```sh
dsh plugin --profile web add github:gnk478/dsh-client-ui-wallpaper
```

**Repo:** [gnk478/dsh-client-ui-wallpaper](https://github.com/gnk478/dsh-client-ui-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/gnk478/dsh-client-ui-wallpaper/blob/HEAD/lib/client.js)

### [dsh-cngtn-pond](https://github.com/cngtn/dsh-cngtn-pond)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cngtn-pond&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cngtn-pond preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cngtn-pond&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A paper-and-ink theme for the DeepSeek Harness Web GUI: warm paper surfaces, hairline strokes, a monospace type ramp, near-square corners, and a living ASCII koi pond drawn behind the whole shell.

```sh
dsh plugin --profile web add github:cngtn/dsh-cngtn-pond
```

**Repo:** [cngtn/dsh-cngtn-pond](https://github.com/cngtn/dsh-cngtn-pond) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/cngtn/dsh-cngtn-pond/blob/HEAD/package.json)

### [dsh-codex-theme-olzer032](https://github.com/Olzer032/dsh-codex-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-theme-olzer032&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-codex-theme-olzer032 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-theme-olzer032&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Measured OpenAI Codex colour layer for the DeepSeek Harness Web UI: 118 --dsw-* token overrides pixel-sampled from the running Codex app, plus five palettes built on Codex's own appearance model.

```sh
dsh plugin --profile web add github:Olzer032/dsh-codex-theme
```

**Repo:** [Olzer032/dsh-codex-theme](https://github.com/Olzer032/dsh-codex-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Olzer032/dsh-codex-theme/blob/HEAD/package.json)

### [dsh-columbina-theme](https://github.com/hyposelen1a/dsh-columbina-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-columbina-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-columbina-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-columbina-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Genshin Impact Columbina (哥伦比娅) themed plugin for DeepSeek Harness Web: preset/custom background images with a translucent mask, per light/dark scheme palettes, and a special glow for the active conversation title.

```sh
dsh plugin --profile web add github:hyposelen1a/dsh-columbina-theme
```

**Repo:** [hyposelen1a/dsh-columbina-theme](https://github.com/hyposelen1a/dsh-columbina-theme) · **dsh:** 0.1.0-rc.7 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/hyposelen1a/dsh-columbina-theme/blob/HEAD/package.json)

### [dsh-columbina-theme-sn](https://github.com/Columbla/dsh-columbina-theme-sn)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-columbina-theme-sn&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-columbina-theme-sn preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-columbina-theme-sn&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Columbina themed glassmorphism skin for DeepSeek Harness — patch edition: theme-takeover switch, background upload with blur/clarity sliders, editable hero title.

```sh
dsh plugin --profile web add github:Columbla/dsh-columbina-theme-sn
```

**Repo:** [Columbla/dsh-columbina-theme-sn](https://github.com/Columbla/dsh-columbina-theme-sn) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Columbla/dsh-columbina-theme-sn/blob/HEAD/lib/client.js)

### [dsh-cp2077-theme](https://github.com/lh15626127422-cloud/dsh-cp2077-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cp2077-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cp2077-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cp2077-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk 2077 themed UI for the DeepSeek Harness Web GUI

```sh
dsh plugin --profile web add github:lh15626127422-cloud/dsh-cp2077-theme
```

**Repo:** [lh15626127422-cloud/dsh-cp2077-theme](https://github.com/lh15626127422-cloud/dsh-cp2077-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lh15626127422-cloud/dsh-cp2077-theme/blob/HEAD/package.json)

### [dsh-crt-skins](https://github.com/laohankk/dsh-crt-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-skins&scheme=dark"><img src="https://raw.githubusercontent.com/laohankk/dsh-crt-skins/HEAD/packages/skins/crt-terminal/preview/preview.png" width="360" alt="dsh-crt-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Two retro terminal skins for the DeepSeek Harness Web UI: a green phosphor CRT terminal and a Fallout-style Pip-Boy amber screen.

```sh
dsh plugin --profile web add github:laohankk/dsh-crt-skins
```

**Repo:** [laohankk/dsh-crt-skins](https://github.com/laohankk/dsh-crt-skins) · **dsh:** 0.2.0-rc.2 · **Proof:** [packages/skins/crt-terminal/lib/client.js#--dsw-tokens](https://github.com/laohankk/dsh-crt-skins/blob/HEAD/packages/skins/crt-terminal/lib/client.js)

### [dsh-crt-theme](https://github.com/WJNCT55555/dsh-crt-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-crt-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dual-palette CRT terminal skin for DSH Web: Unit-02 black/red/orange/amber and Unit-01 violet/acid-green instruments with fine CRT meters and scan-striped branding.

```sh
dsh plugin --profile web add github:WJNCT55555/dsh-crt-theme
```

**Repo:** [WJNCT55555/dsh-crt-theme](https://github.com/WJNCT55555/dsh-crt-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/WJNCT55555/dsh-crt-theme/blob/HEAD/package.json)

### [dsh-crt-theme-kinglhy2](https://github.com/kinglhy2006/dsh-crt-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-theme-kinglhy2&scheme=dark"><img src="https://raw.githubusercontent.com/kinglhy2006/dsh-crt-theme/HEAD/docs/preview.png" width="360" alt="dsh-crt-theme-kinglhy2 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crt-theme-kinglhy2&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

CRT terminal skin for DeepSeek Harness: black-green phosphor palette, scanlines, mono type.

```sh
dsh plugin --profile web add github:kinglhy2006/dsh-crt-theme
```

**Repo:** [kinglhy2006/dsh-crt-theme](https://github.com/kinglhy2006/dsh-crt-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/kinglhy2006/dsh-crt-theme/blob/HEAD/client.js)

### [dsh-csdn-theme](https://github.com/d0ublecl1ck/dsh-csdn-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-csdn-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-csdn-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-csdn-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

CSDN 风格的 DSH Web 主题：CSDN 品牌色与博文正文排版（加粗/下划线/引用/表格/代码等）双层接入，浅色与深色各一套。

```sh
dsh plugin --profile web add github:d0ublecl1ck/dsh-csdn-theme
```

**Repo:** [d0ublecl1ck/dsh-csdn-theme](https://github.com/d0ublecl1ck/dsh-csdn-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/d0ublecl1ck/dsh-csdn-theme/blob/HEAD/package.json)

### [dsh-cursor-theme](https://github.com/auki-zy/dsh-cursor-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cursor-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cursor-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cursor-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Customize the PC mouse cursor for every UI state inside DeepSeek Harness. 在 DSH 里自定义鼠标各种状态的图案。

```sh
dsh plugin --profile web add github:auki-zy/dsh-cursor-theme
```

**Repo:** [auki-zy/dsh-cursor-theme](https://github.com/auki-zy/dsh-cursor-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/auki-zy/dsh-cursor-theme/blob/HEAD/package.json)

### [dsh-custom-background-aiwritte](https://github.com/ai-written/dsh-custom-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-background-aiwritte&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-background-aiwritte preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-background-aiwritte&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background image with site-wide frosted glass for the DeepSeek Harness web GUI

```sh
dsh plugin --profile web add github:ai-written/dsh-custom-background
```

**Repo:** [ai-written/dsh-custom-background](https://github.com/ai-written/dsh-custom-background) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/index.js#--dsw-tokens](https://github.com/ai-written/dsh-custom-background/blob/HEAD/lib/index.js)

### [dsh-custom-theme](https://github.com/Sparrived/dsh-custom-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

User-editable CSS themes and background images for the DSH Web GUI and Desktop app, with pickers in Settings

```sh
dsh plugin --profile web add github:Sparrived/dsh-custom-theme
```

**Repo:** [Sparrived/dsh-custom-theme](https://github.com/Sparrived/dsh-custom-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [themes/gov.css#--dsw-tokens](https://github.com/Sparrived/dsh-custom-theme/blob/HEAD/themes/gov.css)

### [dsh-custom-theme-cndoin](https://github.com/cndoin/dsh-custom-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-cndoin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-theme-cndoin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-cndoin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Paste a tweakcn theme CSS into DeepSeek Harness and get light + dark palettes, with optional wallpaper and a liquid-glass composer

```sh
dsh plugin --profile web add github:cndoin/dsh-custom-theme
```

**Repo:** [cndoin/dsh-custom-theme](https://github.com/cndoin/dsh-custom-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/cndoin/dsh-custom-theme/blob/HEAD/package.json)

### [dsh-custom-theme-km5473](https://github.com/km5473/dsh-customizable-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-km5473&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-theme-km5473 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-km5473&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

可自定义的 DSH 外观主题：壁纸、明暗两套配色（十六进制）、主题名称与描述、欢迎语、明暗模式名称、六款表情与表情名称，均可改并支持配置文件导入导出；聊天框效果为高斯模糊开关 + 高级模糊开关

```sh
dsh plugin --profile web add github:km5473/dsh-customizable-theme
```

**Repo:** [km5473/dsh-customizable-theme](https://github.com/km5473/dsh-customizable-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/km5473/dsh-customizable-theme/blob/HEAD/package.json)

### [dsh-custom-theme-yogemow](https://github.com/YOGEMOW/dsh-custom-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-yogemow&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-theme-yogemow preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-yogemow&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 自定义主题：多套主题可新建与切换，配色、背景图、背景音乐、首屏立绘与多条文案（顺序或随机）都可修改。 · DSH Custom Theme: switchable themes with palettes, wallpaper, background music, hero artwork and multi-line copy.

```sh
dsh plugin --profile web add github:YOGEMOW/dsh-custom-theme
```

**Repo:** [YOGEMOW/dsh-custom-theme](https://github.com/YOGEMOW/dsh-custom-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/YOGEMOW/dsh-custom-theme/blob/HEAD/package.json)

### [dsh-customTheme](https://github.com/lixiaoyao-1024/dsh-customTheme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-customTheme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-customTheme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-customTheme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper, video backgrounds, glass/transparent surfaces and portable JSON skins for the DeepSeek Harness UI (desktop client and Web GUI).

```sh
dsh plugin --profile web add github:lixiaoyao-1024/dsh-customTheme
```

**Repo:** [lixiaoyao-1024/dsh-customTheme](https://github.com/lixiaoyao-1024/dsh-customTheme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lixiaoyao-1024/dsh-customTheme/blob/HEAD/package.json)

### [DSH-CustomWallpapers-Glassmorphism-Theme](https://github.com/sujiu0616-art/DSH-CustomWallpapers-Glassmorphism-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-CustomWallpapers-Glassmorphism-Theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-CustomWallpapers-Glassmorphism-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-CustomWallpapers-Glassmorphism-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dsh可自定义壁纸玻璃风主题

```sh
dsh plugin --profile web add github:sujiu0616-art/DSH-CustomWallpapers-Glassmorphism-Theme
```

**Repo:** [sujiu0616-art/DSH-CustomWallpapers-Glassmorphism-Theme](https://github.com/sujiu0616-art/DSH-CustomWallpapers-Glassmorphism-Theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [plugins/client.js#--dsw-tokens](https://github.com/sujiu0616-art/DSH-CustomWallpapers-Glassmorphism-Theme/blob/HEAD/plugins/client.js)

### [dsh-cutesnowgirl-background](https://github.com/haihaiaicode/dsh-cutesnowgirl-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cutesnowgirl-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cutesnowgirl-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cutesnowgirl-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A video workspace background with translucent composer surfaces for DeepSeek Harness.

```sh
dsh plugin --profile web add github:haihaiaicode/dsh-cutesnowgirl-background
```

**Repo:** [haihaiaicode/dsh-cutesnowgirl-background](https://github.com/haihaiaicode/dsh-cutesnowgirl-background) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/style.css#--dsw-tokens](https://github.com/haihaiaicode/dsh-cutesnowgirl-background/blob/HEAD/lib/style.css)

### [dsh-cyberpunk-theme](https://github.com/ai7603/dsh-cyberpunk-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyberpunk-theme&scheme=dark"><img src="https://raw.githubusercontent.com/ai7603/dsh-cyberpunk-theme/HEAD/docs/screenshots/session-light.png" width="360" alt="dsh-cyberpunk-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyberpunk-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk 2077 (Night City) theme for DeepSeek Harness — installable as a permanent composition plugin or a dynamic Cordis plugin.

```sh
dsh plugin --profile web add github:ai7603/dsh-cyberpunk-theme
```

**Repo:** [ai7603/dsh-cyberpunk-theme](https://github.com/ai7603/dsh-cyberpunk-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ai7603/dsh-cyberpunk-theme/blob/HEAD/package.json)

### [dsh-cyrene-theme](https://github.com/berhbro/dsh-cyrene-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyrene-theme&scheme=dark"><img src="https://raw.githubusercontent.com/berhbro/dsh-cyrene-theme/HEAD/tools/hero-mock.png" width="360" alt="dsh-cyrene-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyrene-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

昔涟（Cyrene）主题：粉白渐变毛玻璃 UI + 侧边栏可编辑的人格设定

```sh
dsh plugin --profile web add github:berhbro/dsh-cyrene-theme
```

**Repo:** [berhbro/dsh-cyrene-theme](https://github.com/berhbro/dsh-cyrene-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/berhbro/dsh-cyrene-theme/blob/HEAD/lib/client.js)

### [dsh-deepsea-theme](https://github.com/i1j/dsh-krill-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepsea-theme&scheme=dark"><img src="https://raw.githubusercontent.com/i1j/dsh-deepsea-theme/HEAD/assets/plankton-1.0.gif" width="360" alt="dsh-deepsea-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepsea-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Deep Sea dark token theme for the DeepSeek Harness web UI, overriding --dsw-alias and --dsw-static tokens.

```sh
dsh plugin --profile web add github:i1j/dsh-krill-theme
```

**Repo:** [i1j/dsh-krill-theme](https://github.com/i1j/dsh-krill-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/deepsea.css#--dsw-tokens](https://github.com/i1j/dsh-krill-theme/blob/HEAD/src/client/deepsea.css)

### [dsh-deepseek-theme-studio](https://github.com/tuibe/dsh-deepseek-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-theme-studio&scheme=dark"><img src="https://raw.githubusercontent.com/tuibe/dsh-deepseek-theme-studio/HEAD/screenshots/01-main-view.png" width="360" alt="dsh-deepseek-theme-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-theme-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 官网视觉语言的 DSH Web 主题工作台：毛玻璃 / 液化(流体) / 量子化(Q1-Q4) 三类效果，全部参数可调、可持久化、可程序化调用。

```sh
dsh plugin --profile web add github:tuibe/dsh-deepseek-theme-studio
```

**Repo:** [tuibe/dsh-deepseek-theme-studio](https://github.com/tuibe/dsh-deepseek-theme-studio) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/tuibe/dsh-deepseek-theme-studio/blob/HEAD/lib/client.js)

### [dsh-deepseek-webchat-claude-skin](https://github.com/dhdkfkfkf/dsh-deepseek-webchat-claude-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-webchat-claude-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-deepseek-webchat-claude-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-webchat-claude-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude-style skin (dark and light) for the DeepSeek webchat panel — injected as CSS only, no DOM changes, no network requests.

```sh
dsh plugin --profile web add github:dhdkfkfkf/dsh-deepseek-webchat-claude-skin
```

**Repo:** [dhdkfkfkf/dsh-deepseek-webchat-claude-skin](https://github.com/dhdkfkfkf/dsh-deepseek-webchat-claude-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/dhdkfkfkf/dsh-deepseek-webchat-claude-skin/blob/HEAD/client.js)

### [dsh-desktop-wallpaper](https://github.com/Raylen-berry/dsh-desktop-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-desktop-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Desktop 底图工坊：按类型两级浏览的换底图 + 输入框琉璃卡面与对话框特效（流萤/气泡/落樱/雨丝 4 种）插件。**换台机器：装完必须重启 DSH Desktop（client 半在启动时 compose）；底图本体自 v1.5.5 起不进 git（走 Release 资产，v1.6.0 起为 39 张**原始文件、无损**、合计约 820MB；clone 完要先跑一次「下载底图」；v1.6.1 起 host 供图不再限 3840、原图原样送 ⇒ 超宽屏/8K 直接吃原图），而设置（当前底图/特效/配色/卡面阴影）在 $DSH_HOME/dsh-bg-atelier、不随仓库走 ⇒

```sh
dsh plugin --profile web add github:Raylen-berry/dsh-desktop-wallpaper
```

**Repo:** [Raylen-berry/dsh-desktop-wallpaper](https://github.com/Raylen-berry/dsh-desktop-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Raylen-berry/dsh-desktop-wallpaper/blob/HEAD/package.json)

### [dsh-desktop-wallpaper-chate111](https://github.com/chate111/dsh-desktop-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-wallpaper-chate111&scheme=dark"><img src="https://raw.githubusercontent.com/chate111/dsh-desktop-wallpaper/HEAD/docs/screenshot-entry.png" width="360" alt="dsh-desktop-wallpaper-chate111 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-wallpaper-chate111&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Purpose-built for DSH Desktop 的壁纸插件：把本地文件夹当壁纸库（或直接用内置示例图），静态图与 mp4/webm 视频都能当壁纸，面板内手动点选，暗化 / 模糊 / 透出三条滑杆可拖，并按区域差异化透出（顶部原生菜单栏与底部输入卡片保持不透明、左侧栏比主内容区少透出 15% 并额外压暗 20%）。

```sh
dsh plugin --profile web add github:chate111/dsh-desktop-wallpaper
```

**Repo:** [chate111/dsh-desktop-wallpaper](https://github.com/chate111/dsh-desktop-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/chate111/dsh-desktop-wallpaper/blob/HEAD/lib/client.js)

### [dsh-diy-skin](https://github.com/Chang-An2002/dsh-diy-skin/tree/HEAD/dsh-diy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-diy-skin&scheme=dark"><img src="https://raw.githubusercontent.com/Chang-An2002/dsh-diy-skin/HEAD/preview/art/meme.webp" width="360" alt="dsh-diy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-diy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH插件：可添加壁纸、图片、GIF，自定义并保存UI配色方案（零运行时依赖）

```sh
dsh plugin --profile web add github:Chang-An2002/dsh-diy-skin
```

**Repo:** [Chang-An2002/dsh-diy-skin](https://github.com/Chang-An2002/dsh-diy-skin/tree/HEAD/dsh-diy-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [dsh-diy-skin/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Chang-An2002/dsh-diy-skin/blob/HEAD/dsh-diy-skin/package.json)

### [dsh-dracula-theme](https://github.com/ossFrankFrank/dsh-dracula-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dracula-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-dracula-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dracula-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dracula theme for DeepSeek Harness: the classic dark palette (plus the Soft variant) registered into the built-in theme runtime

```sh
dsh plugin --profile web add github:ossFrankFrank/dsh-dracula-theme
```

**Repo:** [ossFrankFrank/dsh-dracula-theme](https://github.com/ossFrankFrank/dsh-dracula-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ossFrankFrank/dsh-dracula-theme/blob/HEAD/package.json)

### [dsh-ds-home-bg](https://github.com/Alphauni-x/dsh-ds-home-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ds-home-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ds-home-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ds-home-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep-navy aurora background theme for the DeepSeek Harness web UI: layered radial glows, a fine grid and a drifting halftone whale, following the host Appearance setting.

```sh
dsh plugin --profile web add github:Alphauni-x/dsh-ds-home-bg
```

**Repo:** [Alphauni-x/dsh-ds-home-bg](https://github.com/Alphauni-x/dsh-ds-home-bg) · **dsh:** 0.1.1-rc.2 · **Proof:** [index.js#--dsw-tokens](https://github.com/Alphauni-x/dsh-ds-home-bg/blob/HEAD/index.js)

### [dsh-dshomepage-skin](https://github.com/SiriusWJ/dsh-dshomepage-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dshomepage-skin&scheme=dark"><img src="https://raw.githubusercontent.com/SiriusWJ/dsh-dshomepage-skin/HEAD/docs/preview-dark.png" width="360" alt="dsh-dshomepage-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dshomepage-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness homepage-style background skin for the DSH 0.2.x desktop app and dsh web: WebGL fluid, dot grid and digital whale, dark and light variants.

```sh
dsh plugin --profile web add github:SiriusWJ/dsh-dshomepage-skin
```

**Repo:** [SiriusWJ/dsh-dshomepage-skin](https://github.com/SiriusWJ/dsh-dshomepage-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/SiriusWJ/dsh-dshomepage-skin/blob/HEAD/lib/client.js)

### [dsh-dynamic-background](https://github.com/njuptlzf/dsh-dynamic-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-dynamic-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness (DSH) 动态背景切换插件：上传 GIF/WebP 动图与静态图、内置 12 色纯色调色板，定时丝滑交叉淡入淡出切换页面背景，聊天区自动叠加主题色保护层。

```sh
dsh plugin --profile web add github:njuptlzf/dsh-dynamic-background
```

**Repo:** [njuptlzf/dsh-dynamic-background](https://github.com/njuptlzf/dsh-dynamic-background) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/njuptlzf/dsh-dynamic-background/blob/HEAD/package.json)

### [dsh-dynamic-bg](https://github.com/mengjiemy/dsh-dynamic-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-dynamic-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 DSH 铺整屏动态背景：静态图 / GIF / 视频三种都支持，配可调蒙版、模糊、不透明度与面板半透明。只改 CSS 变量、不碰哈希类名。

```sh
dsh plugin --profile web add github:mengjiemy/dsh-dynamic-bg
```

**Repo:** [mengjiemy/dsh-dynamic-bg](https://github.com/mengjiemy/dsh-dynamic-bg) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/mengjiemy/dsh-dynamic-bg/blob/HEAD/lib/client.js)

### [dsh-dynamic-wallpaper](https://github.com/Willmylife/dsh-dynamic-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-dynamic-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dynamic-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated wallpaper plugin for DeepSeek Harness: 8 built-in canvas backgrounds (particles, meteor shower, starfield, waves, rain, bubbles, matrix, aurora) plus custom video import, with speed/density/opacity/blur controls and durable localStorage persistence

```sh
dsh plugin --profile web add github:Willmylife/dsh-dynamic-wallpaper
```

**Repo:** [Willmylife/dsh-dynamic-wallpaper](https://github.com/Willmylife/dsh-dynamic-wallpaper) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Willmylife/dsh-dynamic-wallpaper/blob/HEAD/package.json)

### [dsh-endfield-theme](https://github.com/INnoVationEE/dsh-endfield-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-endfield-theme&scheme=dark"><img src="https://raw.githubusercontent.com/INnoVationEE/dsh-endfield-theme/HEAD/docs/field-terminal-preview.png" width="360" alt="dsh-endfield-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-endfield-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

The Terminal — an unofficial Arknights: Endfield-inspired theme for the DeepSeek Harness Web UI with usage monitoring wigdet.

```sh
dsh plugin --profile web add github:INnoVationEE/dsh-endfield-theme
```

**Repo:** [INnoVationEE/dsh-endfield-theme](https://github.com/INnoVationEE/dsh-endfield-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [endfield.css#--dsw-tokens](https://github.com/INnoVationEE/dsh-endfield-theme/blob/HEAD/endfield.css)

### [dsh-endfield-theme-longxian](https://github.com/Longxiangjunlin/dsh-endfield-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-endfield-theme-longxian&scheme=dark"><img src="https://raw.githubusercontent.com/Longxiangjunlin/dsh-endfield-theme/HEAD/preview/dark.jpg" width="360" alt="dsh-endfield-theme-longxian preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-endfield-theme-longxian&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《明日方舟：终末地》主题 for the DeepSeek Harness Web GUI — 炭黑 + 警戒黄工业 HUD、开屏动画、对话区背景。 / Arknights: Endfield theme for the DSH Web GUI: charcoal + hazard-yellow industrial HUD, boot splash, conversation backdrop.

```sh
dsh plugin --profile web add github:Longxiangjunlin/dsh-endfield-theme
```

**Repo:** [Longxiangjunlin/dsh-endfield-theme](https://github.com/Longxiangjunlin/dsh-endfield-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [client/splash.css#--dsw-tokens](https://github.com/Longxiangjunlin/dsh-endfield-theme/blob/HEAD/client/splash.css)

### [dsh-eva-skin](https://github.com/luwendi-qq/dsh-eva-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-eva-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EVA cel-shade skin for the DeepSeek Harness Web GUI: ink outlines, hard shadows, scanlines, session status rails. Pure client-side CSS token overrides.

```sh
dsh plugin --profile web add github:luwendi-qq/dsh-eva-skin
```

**Repo:** [luwendi-qq/dsh-eva-skin](https://github.com/luwendi-qq/dsh-eva-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/luwendi-qq/dsh-eva-skin/blob/HEAD/lib/client.js)

### [dsh-eva-skins](https://github.com/Iris-change/dsh-eva-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-eva-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Four EVA skins (UNIT-02 / UNIT-00 / UNIT-01 / UNIT-08) for the DeepSeek Harness desktop app: boot sequence, palette, sidebar, frame, in-app switcher.

```sh
dsh plugin --profile web add github:Iris-change/dsh-eva-skins
```

**Repo:** [Iris-change/dsh-eva-skins](https://github.com/Iris-change/dsh-eva-skins) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Iris-change/dsh-eva-skins/blob/HEAD/package.json)

### [dsh-extensions-wallpaperskin](https://github.com/haibala-aii/dsh-extensions-wallpaperskin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-extensions-wallpaperskin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-extensions-wallpaperskin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-extensions-wallpaperskin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Use local Wallpaper Engine images, videos, and scene textures as the DeepSeek Harness web background

```sh
dsh plugin --profile web add github:haibala-aii/dsh-extensions-wallpaperskin
```

**Repo:** [haibala-aii/dsh-extensions-wallpaperskin](https://github.com/haibala-aii/dsh-extensions-wallpaperskin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/haibala-aii/dsh-extensions-wallpaperskin/blob/HEAD/package.json)

### [dsh-eye-care](https://github.com/Anionex/dsh-eye-care)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eye-care&scheme=dark"><img src="https://raw.githubusercontent.com/Anionex/dsh-eye-care/HEAD/assets/eye-care-light.png" width="360" alt="dsh-eye-care preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eye-care&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Warm light, warm dark, and system-aware eye-care palettes for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:Anionex/dsh-eye-care
```

**Repo:** [Anionex/dsh-eye-care](https://github.com/Anionex/dsh-eye-care) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Anionex/dsh-eye-care/blob/HEAD/package.json)

### [dsh-eye-care-theme](https://github.com/houguofei/dsh-eye-care-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eye-care-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-eye-care-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eye-care-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eye-care (warm paper) theme for DeepSeek Harness: a third palette beside light/dark, a Settings switch, and a one-click sidebar toggle.

```sh
dsh plugin --profile web add github:houguofei/dsh-eye-care-theme
```

**Repo:** [houguofei/dsh-eye-care-theme](https://github.com/houguofei/dsh-eye-care-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/houguofei/dsh-eye-care-theme/blob/HEAD/package.json)

### [dsh-eyecare-bg](https://github.com/Sorphone/dsh-eyecare-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eyecare-bg&scheme=dark"><img src="https://raw.githubusercontent.com/Sorphone/dsh-eyecare-bg/HEAD/preview-mock.png" width="360" alt="dsh-eyecare-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eyecare-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把 DSH Web / 桌面版的背景换成护眼绿：宿主侧注入样式覆盖 31 个背景 token（画布/卡片/侧栏/输入框/代码块…），并把自己的设置分区注册进 DSH 设置页（settings.section 槽位）。不改字体字号布局，零依赖。

```sh
dsh plugin --profile web add github:Sorphone/dsh-eyecare-bg
```

**Repo:** [Sorphone/dsh-eyecare-bg](https://github.com/Sorphone/dsh-eyecare-bg) · **dsh:** 0.2.2-rc.1 · **Proof:** [host.js#--dsw-tokens](https://github.com/Sorphone/dsh-eyecare-bg/blob/HEAD/host.js)

### [dsh-eyecare-theme](https://github.com/Cocowwy/dsh-plugin-eyecare-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eyecare-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-eyecare-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eyecare-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Customizable eye-care palettes for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:Cocowwy/dsh-plugin-eyecare-theme
```

**Repo:** [Cocowwy/dsh-plugin-eyecare-theme](https://github.com/Cocowwy/dsh-plugin-eyecare-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Cocowwy/dsh-plugin-eyecare-theme/blob/HEAD/package.json)

### [dsh-f1-skin](https://github.com/frank-fan-818/dsh-f1-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-f1-skin&scheme=dark"><img src="https://raw.githubusercontent.com/frank-fan-818/dsh-f1-skin/HEAD/docs/screenshots/settings-panel.png" width="360" alt="dsh-f1-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-f1-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

F1 Race Control themed skin for the DeepSeek Harness Web UI — Red Bull / Ferrari / McLaren / Mercedes team themes with broadcast photo backdrops, native settings panel, dark & light.

```sh
dsh plugin --profile web add github:frank-fan-818/dsh-f1-skin
```

**Repo:** [frank-fan-818/dsh-f1-skin](https://github.com/frank-fan-818/dsh-f1-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/frank-fan-818/dsh-f1-skin/blob/HEAD/lib/client.js)

### [dsh-fellowmoon-theme](https://github.com/aeonsscope/dsh-fellowmoon-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-fellowmoon-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-fellowmoon-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-fellowmoon-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

FellowMoon 主题：以《新月同行》超现象管理局「橙·黑·白」配色重构的 DSH 桌面主题（含侧栏个人背景与 CPO 开机动画）

```sh
dsh plugin --profile web add github:aeonsscope/dsh-fellowmoon-theme
```

**Repo:** [aeonsscope/dsh-fellowmoon-theme](https://github.com/aeonsscope/dsh-fellowmoon-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/aeonsscope/dsh-fellowmoon-theme/blob/HEAD/package.json)

### [dsh-firefly-bg](https://github.com/levitate403/dsh-firefly-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-bg&scheme=dark"><img src="https://raw.githubusercontent.com/levitate403/dsh-firefly-bg/HEAD/assets/screenshots/01-chat-rooftop.jpg" width="360" alt="dsh-firefly-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Firefly-themed wallpaper background for the DeepSeek Harness Web GUI: four hand-picked wallpapers, a canvas firefly field, and sliders for veil, blur, particles and panel transparency. Works in dark and light themes.

```sh
dsh plugin --profile web add github:levitate403/dsh-firefly-bg
```

**Repo:** [levitate403/dsh-firefly-bg](https://github.com/levitate403/dsh-firefly-bg) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/levitate403/dsh-firefly-bg/blob/HEAD/client.js)

### [dsh-firefly-skin](https://github.com/zzzhengqi/dsh-firefly-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-skin&scheme=dark"><img src="https://raw.githubusercontent.com/zzzhengqi/dsh-firefly-skin/HEAD/screenshots/boot.jpg" width="360" alt="dsh-firefly-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

流萤 Firefly 皮肤：为 DeepSeek Harness Web 客户端提供「线条起笔 → 上色 → 睁眼」载入动画、夜航配色、环境萤火与重播按钮。

```sh
dsh plugin --profile web add github:zzzhengqi/dsh-firefly-skin
```

**Repo:** [zzzhengqi/dsh-firefly-skin](https://github.com/zzzhengqi/dsh-firefly-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/zzzhengqi/dsh-firefly-skin/blob/HEAD/src/theme.css)

### [dsh-firefly-spring-skin](https://github.com/kang200862/dsh-firefly-spring-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-spring-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-firefly-spring-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-firefly-spring-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

流萤「春日手信」主题皮肤 for DeepSeek Harness — Firefly "Spring Missive" theme skin: 春草绿配色 + 玻璃面板 + 桌面立绘 + 春日橱窗背景

```sh
dsh plugin --profile web add github:kang200862/dsh-firefly-spring-skin
```

**Repo:** [kang200862/dsh-firefly-spring-skin](https://github.com/kang200862/dsh-firefly-spring-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/kang200862/dsh-firefly-spring-skin/blob/HEAD/package.json)

### [dsh-fish-theme](https://github.com/xuyixi992/dsh-fish-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-fish-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-fish-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-fish-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

鲸鱼娘配色 · 双层水印 · 终端风深色主题 for DeepSeek Harness Web (source MIT / artwork CC BY-NC-SA 4.0)

```sh
dsh plugin --profile web add github:xuyixi992/dsh-fish-theme
```

**Repo:** [xuyixi992/dsh-fish-theme](https://github.com/xuyixi992/dsh-fish-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xuyixi992/dsh-fish-theme/blob/HEAD/package.json)

### [dsh-flash-skin](https://github.com/tcgbp/dsh-flash-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-flash-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-flash-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-flash-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Flash Skin: a session-state-driven portrait skin for DeepSeek Harness whose backdrop swaps character portraits with the session state. In composite mode a score is computed in real time from token usage, context pressure, reasoning effort and token speed, mapped straight onto the group's actual frame count…

```sh
dsh plugin --profile web add github:tcgbp/dsh-flash-skin
```

**Repo:** [tcgbp/dsh-flash-skin](https://github.com/tcgbp/dsh-flash-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/tcgbp/dsh-flash-skin/blob/HEAD/package.json)

### [dsh-folder-wallpaper](https://github.com/feng183043996/dsh-folder-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-folder-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-folder-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-folder-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 照片壁纸轮播：读取本地文件夹里的照片，作为界面背景自动轮播，并把面板做成半透明毛玻璃。

```sh
dsh plugin --profile web add github:feng183043996/dsh-folder-wallpaper
```

**Repo:** [feng183043996/dsh-folder-wallpaper](https://github.com/feng183043996/dsh-folder-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/feng183043996/dsh-folder-wallpaper/blob/HEAD/client.js)

### [dsh-four-seasons-theme](https://github.com/czj527/dsh-four-seasons-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-four-seasons-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-four-seasons-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-four-seasons-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Four-seasons --dsw-* theme for the dsh Web GUI: seasonal palettes, weather particles, day/night, moon, and a night lamp.

```sh
dsh plugin --profile web add github:czj527/dsh-four-seasons-theme
```

**Repo:** [czj527/dsh-four-seasons-theme](https://github.com/czj527/dsh-four-seasons-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/czj527/dsh-four-seasons-theme/blob/HEAD/package.json)

### [dsh-frosted-glass-theme](https://github.com/H2137-yh/dsh-frosted-glass-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-frosted-glass-theme&scheme=dark"><img src="https://raw.githubusercontent.com/H2137-yh/dsh-frosted-glass-theme/HEAD/assets/screenshot-1.png" width="360" alt="dsh-frosted-glass-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-frosted-glass-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Frosted glass theme for DeepSeek Harness: translucent blurred glass panels floating over a soft colorful backdrop. · 磨砂玻璃主题：半透明毛玻璃面板 + 柔和彩色玻璃底图，浅色/深色两套。

```sh
dsh plugin --profile web add github:H2137-yh/dsh-frosted-glass-theme
```

**Repo:** [H2137-yh/dsh-frosted-glass-theme](https://github.com/H2137-yh/dsh-frosted-glass-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/H2137-yh/dsh-frosted-glass-theme/blob/HEAD/client.js)

### [dsh-gbc-theme](https://github.com/stephqin686/dsh-gbc-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gbc-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-gbc-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gbc-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

GIRLS BAND CRY / 空の箱 — animated wallpaper and DeepSeek Harness glass theme

```sh
dsh plugin --profile web add github:stephqin686/dsh-gbc-theme
```

**Repo:** [stephqin686/dsh-gbc-theme](https://github.com/stephqin686/dsh-gbc-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/dsh-theme.css#--dsw-tokens](https://github.com/stephqin686/dsh-gbc-theme/blob/HEAD/src/dsh-theme.css)

### [dsh-gemini-cat-theme](https://github.com/StevenYang37/dsh-gemini-cat-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gemini-cat-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-gemini-cat-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gemini-cat-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Gemini 紫夜主题与角色装饰 for DeepSeek Harness Desktop (Windows and macOS)

```sh
dsh plugin --profile web add github:StevenYang37/dsh-gemini-cat-theme
```

**Repo:** [StevenYang37/dsh-gemini-cat-theme](https://github.com/StevenYang37/dsh-gemini-cat-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [plugin/gemini-cat-theme/src/theme-client.js#--dsw-tokens](https://github.com/StevenYang37/dsh-gemini-cat-theme/blob/HEAD/plugin/gemini-cat-theme/src/theme-client.js)

### [dsh-genshin-klee-theme](https://github.com/GGGinnnnn/dsh-genshin-klee-theme/tree/HEAD/dsh-klee-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-genshin-klee-theme&scheme=dark"><img src="https://raw.githubusercontent.com/GGGinnnnn/dsh-genshin-klee-theme/HEAD/dsh-klee-theme/assets/hero-mark.png" width="360" alt="dsh-genshin-klee-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-genshin-klee-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把 DSH Web 界面换成可莉主题：按窗口比例切换背景、替换「探索未至之境」旁边的图标、整套配色取自背景图主色调。

```sh
dsh plugin --profile web add github:GGGinnnnn/dsh-genshin-klee-theme
```

**Repo:** [GGGinnnnn/dsh-genshin-klee-theme](https://github.com/GGGinnnnn/dsh-genshin-klee-theme/tree/HEAD/dsh-klee-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [dsh-klee-theme/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/GGGinnnnn/dsh-genshin-klee-theme/blob/HEAD/dsh-klee-theme/package.json)

### [dsh-genshin-skin](https://github.com/bupianlizhugui/dsh-genshin-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-genshin-skin&scheme=dark"><img src="https://raw.githubusercontent.com/bupianlizhugui/dsh-genshin-skin/HEAD/src/client/assets/genshin-snezhnaya.jpeg" width="360" alt="dsh-genshin-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-genshin-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Snezhnaya Genshin-inspired skin: gold tokens and a snow-palace wallpaper.

```sh
dsh plugin --profile web add github:bupianlizhugui/dsh-genshin-skin
```

**Repo:** [bupianlizhugui/dsh-genshin-skin](https://github.com/bupianlizhugui/dsh-genshin-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/bupianlizhugui/dsh-genshin-skin/blob/HEAD/package.json)

### [dsh-glass-mood-theme](https://github.com/xuemengchan/dsh-glass-mood-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-mood-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-mood-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-mood-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 网页界面的玻璃拟态主题：随情绪切换的调色板、每状态一段 MP4/WebM 壁纸、逐面板玻璃、不透明的内容表面、随内容变化的光线与压暗、按压形变，并应答减弱透明 / 增强对比度 / 减弱动效。

```sh
dsh plugin --profile web add github:xuemengchan/dsh-glass-mood-theme
```

**Repo:** [xuemengchan/dsh-glass-mood-theme](https://github.com/xuemengchan/dsh-glass-mood-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xuemengchan/dsh-glass-mood-theme/blob/HEAD/package.json)

### [dsh-glass-skin](https://github.com/Lenandy/dsh-glass-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Acrylic-style glass skin for the DSH web UI: a translucent canvas and sidebar over a blurred backdrop, in the spirit of Windows Terminal's acrylic window.

```sh
dsh plugin --profile web add github:Lenandy/dsh-glass-skin
```

**Repo:** [Lenandy/dsh-glass-skin](https://github.com/Lenandy/dsh-glass-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Lenandy/dsh-glass-skin/blob/HEAD/package.json)

### [dsh-glass-skin-abyss202](https://github.com/abyss2021/dsh-glass-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-abyss202&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-skin-abyss202 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-abyss202&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Clear glass skin for the Harness Web UI: aurora or a chosen image canvas, translucent panes, one hairline

```sh
dsh plugin --profile web add github:abyss2021/dsh-glass-skin
```

**Repo:** [abyss2021/dsh-glass-skin](https://github.com/abyss2021/dsh-glass-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/abyss2021/dsh-glass-skin/blob/HEAD/package.json)

### [dsh-glass-skin-inkstain](https://github.com/InkStain258/dsh-glass-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-inkstain&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-skin-inkstain preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-inkstain&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Acrylic / frosted-glass appearance for DeepSeek Harness: translucent UI over the native Windows window material, layered on top of any active theme.

```sh
dsh plugin --profile web add github:InkStain258/dsh-glass-skin
```

**Repo:** [InkStain258/dsh-glass-skin](https://github.com/InkStain258/dsh-glass-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/InkStain258/dsh-glass-skin/blob/HEAD/package.json)

### [dsh-glass-skin-yesang09](https://github.com/yesang0924-beep/dsh-glass-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-yesang09&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-skin-yesang09 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-skin-yesang09&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Glass Skin — a glass-material theme for the DeepSeek Harness Web UI. The material ladder, reading scale, states and scene rules are frozen; the wallpaper is the only variable.

```sh
dsh plugin --profile web add github:yesang0924-beep/dsh-glass-skin
```

**Repo:** [yesang0924-beep/dsh-glass-skin](https://github.com/yesang0924-beep/dsh-glass-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/yesang0924-beep/dsh-glass-skin/blob/HEAD/package.json)

### [dsh-glass-theme](https://github.com/Ayelsh/dsh-glass-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Ayelsh/dsh-glass-theme/HEAD/assets/screenshots/settings-dark.png" width="360" alt="dsh-glass-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Apple Liquid Glass material system for the DeepSeek Harness Web UI. A pure-CSS skin that redraws every surface: floating glass chrome over an ambient light field.

```sh
dsh plugin --profile web add github:Ayelsh/dsh-glass-theme
```

**Repo:** [Ayelsh/dsh-glass-theme](https://github.com/Ayelsh/dsh-glass-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Ayelsh/dsh-glass-theme/blob/HEAD/lib/client.js)

### [dsh-glass-theme-cnayu](https://github.com/cnayu/dsh-glass-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-theme-cnayu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-theme-cnayu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-theme-cnayu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

柔光玻璃 (Soft Light Glass) theme plugin for DeepSeek Harness: frosted-glass UI, settings toggle, chat-area image/video wallpaper with volume control. DeepSeek Harness 玻璃主题插件。

```sh
dsh plugin --profile web add github:cnayu/dsh-glass-theme
```

**Repo:** [cnayu/dsh-glass-theme](https://github.com/cnayu/dsh-glass-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [soft-glass.css#--dsw-tokens](https://github.com/cnayu/dsh-glass-theme/blob/HEAD/soft-glass.css)

### [dsh-glass-ui-theme](https://github.com/lkdxzhxi/dsh-glass-ui-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-ui-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glass-ui-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glass-ui-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DeepSeek Harness 打造的液态玻璃 UI 主题：磨砂玻璃+边缘折射、可调透明度/模糊/色调、自定义字体、背景图与动态壁纸（多图轮播）、自定义 CSS、柔和动画。

```sh
dsh plugin --profile web add github:lkdxzhxi/dsh-glass-ui-theme
```

**Repo:** [lkdxzhxi/dsh-glass-ui-theme](https://github.com/lkdxzhxi/dsh-glass-ui-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lkdxzhxi/dsh-glass-ui-theme/blob/HEAD/package.json)

### [dsh-grok-night-theme](https://github.com/saber0616/dsh-grok-night-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-grok-night-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-grok-night-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-grok-night-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Grok Night: a GrokBot-inspired warm-charcoal theme with amber accents for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:saber0616/dsh-grok-night-theme
```

**Repo:** [saber0616/dsh-grok-night-theme](https://github.com/saber0616/dsh-grok-night-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/saber0616/dsh-grok-night-theme/blob/HEAD/package.json)

### [dsh-gui-customization](https://github.com/LAN-TINA-WS/dsh-gui-customization/tree/HEAD/packages/dsh-gui-customization)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gui-customization&scheme=dark"><img src="https://raw.githubusercontent.com/LAN-TINA-WS/dsh-gui-customization/master/docs/screenshots/gui-customization.png" width="360" alt="dsh-gui-customization preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gui-customization&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nous-blue theme workshop: four presets plus 13 custom colors, ambient glow, and a file-picker wallpaper, persisted in Settings.

```sh
dsh plugin --profile web add github:LAN-TINA-WS/dsh-gui-customization
```

**Repo:** [LAN-TINA-WS/dsh-gui-customization](https://github.com/LAN-TINA-WS/dsh-gui-customization/tree/HEAD/packages/dsh-gui-customization) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-gui-customization/package.json#dsh.bundle](https://github.com/LAN-TINA-WS/dsh-gui-customization/blob/HEAD/packages/dsh-gui-customization/package.json)

### [dsh-gundam-graphite-theme](https://github.com/machi12/dsh-gundam-graphite-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gundam-graphite-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-gundam-graphite-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gundam-graphite-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

高达·石墨：DSH Desktop 黑灰壁纸皮肤，含流体粒子与鼠标弹性网络。

```sh
dsh plugin --profile web add github:machi12/dsh-gundam-graphite-theme
```

**Repo:** [machi12/dsh-gundam-graphite-theme](https://github.com/machi12/dsh-gundam-graphite-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/machi12/dsh-gundam-graphite-theme/blob/HEAD/package.json)

### [DSH-H.D.D-skin](https://github.com/tonyZ1987/DSH-H.D.D-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-H.D.D-skin&scheme=dark"><img src="https://raw.githubusercontent.com/tonyZ1987/DSH-H.D.D-skin/HEAD/docs/hero.jpg" width="360" alt="DSH-H.D.D-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-H.D.D-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Fairy H.D.D skin for DeepSeek Harness: Hollow Zero-inspired glass UI, HDD wireframe hero with reflection, status eye that mirrors the agent state, and a full sidebar/composer restyle.

```sh
dsh plugin --profile web add github:tonyZ1987/DSH-H.D.D-skin
```

**Repo:** [tonyZ1987/DSH-H.D.D-skin](https://github.com/tonyZ1987/DSH-H.D.D-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/tonyZ1987/DSH-H.D.D-skin/blob/HEAD/lib/client.js)

### [dsh-handdrawn-skin](https://github.com/dd598/dsh-handdrawn-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-handdrawn-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-handdrawn-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-handdrawn-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

手绘素描风皮肤：纸 + 墨的单色观感 —— 墨黑强调色、牛皮纸颗粒、马克笔轻描边、铅笔细线、楷体标题。

```sh
dsh plugin --profile web add github:dd598/dsh-handdrawn-skin
```

**Repo:** [dd598/dsh-handdrawn-skin](https://github.com/dd598/dsh-handdrawn-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [client/client.js#--dsw-tokens](https://github.com/dd598/dsh-handdrawn-skin/blob/HEAD/client/client.js)

### [dsh-helloai-theme](https://github.com/hello-heyongping/dsh-helloai-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-helloai-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-helloai-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-helloai-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

HelloAI Theme: ten selectable color themes for the DeepSeek Harness web GUI, plus an inline editor to add, reference, edit, rename and delete your own themes, with optional glass styling and token overrides.

```sh
dsh plugin --profile web add github:hello-heyongping/dsh-helloai-theme
```

**Repo:** [hello-heyongping/dsh-helloai-theme](https://github.com/hello-heyongping/dsh-helloai-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/hello-heyongping/dsh-helloai-theme/blob/HEAD/package.json)

### [dsh-hermes-taiji-skin](https://github.com/haoyu-qi/dsh-hermes-taiji-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hermes-taiji-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hermes-taiji-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hermes-taiji-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

乾坤问道 V3：八位传统神明加持、真实推理状态联动、每日卦象与纸墨金主题。

```sh
dsh plugin --profile web add github:haoyu-qi/dsh-hermes-taiji-skin
```

**Repo:** [haoyu-qi/dsh-hermes-taiji-skin](https://github.com/haoyu-qi/dsh-hermes-taiji-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/haoyu-qi/dsh-hermes-taiji-skin/blob/HEAD/package.json)

### [dsh-hero-theme](https://github.com/Lhy723/dsh-hero-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hero-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hero-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hero-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

HeroUI v3 theme builder for DeepSeek Harness Web and its embedded Desktop workspace — live Accent, Base, Font Family, Radius, Radius Form and Light/Dark/System controls with generated tokens, brand gradient, opaque surfaces and HeroUI motion.

```sh
dsh plugin --profile web add github:Lhy723/dsh-hero-theme
```

**Repo:** [Lhy723/dsh-hero-theme](https://github.com/Lhy723/dsh-hero-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Lhy723/dsh-hero-theme/blob/HEAD/package.json)

### [dsh-homepage-skin-yushixxh](https://github.com/yushi-xxh/dsh-homepage-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-homepage-skin-yushixxh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-homepage-skin-yushixxh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-homepage-skin-yushixxh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness homepage-style background skin: WebGL fluid, dot grid and digital whale. Dark and light variants included.

```sh
dsh plugin --profile web add github:yushi-xxh/dsh-homepage-skin
```

**Repo:** [yushi-xxh/dsh-homepage-skin](https://github.com/yushi-xxh/dsh-homepage-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/yushi-xxh/dsh-homepage-skin/blob/HEAD/package.json)

### [dsh-hu-tao-skin](https://github.com/MistyRain-field/dsh-hu-tao-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hu-tao-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hu-tao-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hu-tao-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Genshin Impact Hu Tao (往生堂) skin for the DeepSeek Harness web GUI (dsh web): crimson/ink/gold palette, plum-blossom and spirit-butterfly ambience.

```sh
dsh plugin --profile web add github:MistyRain-field/dsh-hu-tao-skin
```

**Repo:** [MistyRain-field/dsh-hu-tao-skin](https://github.com/MistyRain-field/dsh-hu-tao-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/MistyRain-field/dsh-hu-tao-skin/blob/HEAD/lib/client.js)

### [dsh-image-skin-hwaynpix](https://github.com/Hwayn-pixel/dsh-image-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin-hwaynpix&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-image-skin-hwaynpix preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin-hwaynpix&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Region & sticker image skin for the DSH (DeepSeek Harness) web UI - paint the window, center, sidebar, welcome, right panel and composer with your own images, GIFs or videos, plus two draggable stickers, from a settings submenu.

```sh
dsh plugin --profile web add github:Hwayn-pixel/dsh-image-skin
```

**Repo:** [Hwayn-pixel/dsh-image-skin](https://github.com/Hwayn-pixel/dsh-image-skin) · **dsh:** 0.1.7-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Hwayn-pixel/dsh-image-skin/blob/HEAD/lib/client.js)

### [dsh-image-skin-youhui1](https://github.com/YouHui1/dsh-image-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin-youhui1&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-image-skin-youhui1 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin-youhui1&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: set a background image and adapt the theme colors (background + text + brand + borders) to the image palette.

```sh
dsh plugin --profile web add github:YouHui1/dsh-image-skin
```

**Repo:** [YouHui1/dsh-image-skin](https://github.com/YouHui1/dsh-image-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/YouHui1/dsh-image-skin/blob/HEAD/package.json)

### [dsh-image-theme](https://github.com/Carpon39038/dsh-image-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Carpon39038/dsh-image-theme/main/docs/preview.png" width="360" alt="dsh-image-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Warp-inspired image-to-theme plugin: extract a five-color Lab palette from an uploaded background, map it onto --dsw-* glass surfaces, and use the image as a full-window wallpaper.

```sh
dsh plugin --profile web add github:Carpon39038/dsh-image-theme
```

**Repo:** [Carpon39038/dsh-image-theme](https://github.com/Carpon39038/dsh-image-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Carpon39038/dsh-image-theme/blob/HEAD/package.json)

### [dsh-ink-green](https://github.com/lyq326/dsh-ink-green)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-green&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ink-green preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-green&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

自建墨绿配色 for DeepSeek Harness —— 同一色相（140–150°）的低饱和绿，只留一个高饱和亮绿做强调色

```sh
dsh plugin --profile web add github:lyq326/dsh-ink-green
```

**Repo:** [lyq326/dsh-ink-green](https://github.com/lyq326/dsh-ink-green) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lyq326/dsh-ink-green/blob/HEAD/package.json)

### [dsh-ink-poem-wallpaper](https://github.com/linbei0203-zh/dsh-ink-poem-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-poem-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/linbei0203-zh/dsh-ink-poem-wallpaper/HEAD/docs/preview.png" width="360" alt="dsh-ink-poem-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-poem-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ink-wash poetry wallpaper for DeepSeek Harness: a daily couplet from the Chinese poetry corpus, set in calligraphy on a generated ink-wash landscape.

```sh
dsh plugin --profile web add github:linbei0203-zh/dsh-ink-poem-wallpaper
```

**Repo:** [linbei0203-zh/dsh-ink-poem-wallpaper](https://github.com/linbei0203-zh/dsh-ink-poem-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/linbei0203-zh/dsh-ink-poem-wallpaper/blob/HEAD/client.js)

### [dsh-ink-splash](https://github.com/xiaobaga281/dsh-ink-splash)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-splash&scheme=dark"><img src="https://raw.githubusercontent.com/xiaobaga281/dsh-ink-splash/HEAD/docs/hero.jpg" width="360" alt="dsh-ink-splash preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ink-splash&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ink-wash splash animation and matching theme for DeepSeek Harness — the DeepSeek wordmark is painted by a single ink front that also wakes the landscape behind it; three independent axes (brush / motion / artwork) chosen from a dedicated Settings sub-page · 水墨开屏动画与配套主题：一条墨锋同时描绘字标与背景山水，字标、运笔、画面三轴可在设置子页自由搭配

```sh
dsh plugin --profile web add github:xiaobaga281/dsh-ink-splash
```

**Repo:** [xiaobaga281/dsh-ink-splash](https://github.com/xiaobaga281/dsh-ink-splash) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/ink.css#--dsw-tokens](https://github.com/xiaobaga281/dsh-ink-splash/blob/HEAD/lib/ink.css)

### [dsh-inkblade-theme](https://github.com/xwtaidev/dsh-inkblade-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-inkblade-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-inkblade-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-inkblade-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Inkblade paper-and-ink theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:xwtaidev/dsh-inkblade-theme
```

**Repo:** [xwtaidev/dsh-inkblade-theme](https://github.com/xwtaidev/dsh-inkblade-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xwtaidev/dsh-inkblade-theme/blob/HEAD/package.json)

### [dsh-jarvis-theme](https://github.com/best0127/dsh-jarvis-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jarvis-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-jarvis-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jarvis-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

J.A.R.V.I.S. HUD skin and arc-reactor boot sequence for the DSH web client.

```sh
dsh plugin --profile web add github:best0127/dsh-jarvis-theme
```

**Repo:** [best0127/dsh-jarvis-theme](https://github.com/best0127/dsh-jarvis-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/best0127/dsh-jarvis-theme/blob/HEAD/client.js)

### [dsh-jcc-theme](https://github.com/liuyaguang8023/dsh-jcc-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jcc-theme&scheme=dark"><img src="https://raw.githubusercontent.com/liuyaguang8023/dsh-jcc-theme/HEAD/assets/screenshot-dark.png" width="360" alt="dsh-jcc-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jcc-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Golden Spatula fan theme for the DeepSeek Harness Web GUI: an original hextech arena backdrop with a golden spatula crest, four accent palettes, a hex-board lattice, aura/dust ambience, soft or sharp corners, and a floating hex-core panel. 金铲铲同人主题：原创海克斯竞技场背景、四套强化色、氛围光效、圆润/锐利棱角与海克斯核心面板。

```sh
dsh plugin --profile web add github:liuyaguang8023/dsh-jcc-theme
```

**Repo:** [liuyaguang8023/dsh-jcc-theme](https://github.com/liuyaguang8023/dsh-jcc-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [preview/tokens.css#--dsw-tokens](https://github.com/liuyaguang8023/dsh-jcc-theme/blob/HEAD/preview/tokens.css)

### [dsh-jellyfish-theme](https://github.com/ailixiya24865-alt/dsh-jellyfish-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jellyfish-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-jellyfish-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jellyfish-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep-Sea Jellyfish theme for the Deepseek Harness Web UI: bioluminescent abyss palette plus an illustration as the shell backdrop.

```sh
dsh plugin --profile web add github:ailixiya24865-alt/dsh-jellyfish-theme
```

**Repo:** [ailixiya24865-alt/dsh-jellyfish-theme](https://github.com/ailixiya24865-alt/dsh-jellyfish-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.tpl.js#--dsw-tokens](https://github.com/ailixiya24865-alt/dsh-jellyfish-theme/blob/HEAD/client.tpl.js)

### [dsh-jinhsi-skin](https://github.com/Mauit06/dsh-jinhsi-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jinhsi-skin&scheme=dark"><img src="https://raw.githubusercontent.com/Mauit06/dsh-jinhsi-skin/HEAD/skin/preview/dark.jpg" width="360" alt="dsh-jinhsi-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-jinhsi-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Jinhsi (Wuthering Waves) theme for the DeepSeek Harness web GUI — installs the skin into the Skin Center's user skin directory.

```sh
dsh plugin --profile web add github:Mauit06/dsh-jinhsi-skin
```

**Repo:** [Mauit06/dsh-jinhsi-skin](https://github.com/Mauit06/dsh-jinhsi-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin/patches.css#--dsw-tokens](https://github.com/Mauit06/dsh-jinhsi-skin/blob/HEAD/skin/patches.css)

### [dsh-joi-channel-theme](https://github.com/tpmoonchefryan/dsh-joi-channel-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-joi-channel-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-joi-channel-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-joi-channel-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

轴伊 Joi 双衣装主题（Joi-Flowers / Joi-Library）for DeepSeek Harness — unofficial, non-commercial fan theme plugin

```sh
dsh plugin --profile web add github:tpmoonchefryan/dsh-joi-channel-theme
```

**Repo:** [tpmoonchefryan/dsh-joi-channel-theme](https://github.com/tpmoonchefryan/dsh-joi-channel-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/tpmoonchefryan/dsh-joi-channel-theme/blob/HEAD/package.json)

### [dsh-kanso-theme](https://github.com/icewind/dsh-kanso-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kanso-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-kanso-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kanso-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kanso (kanso.nvim) colorscheme for the DeepSeek Harness web UI

```sh
dsh plugin --profile web add github:icewind/dsh-kanso-theme
```

**Repo:** [icewind/dsh-kanso-theme](https://github.com/icewind/dsh-kanso-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/icewind/dsh-kanso-theme/blob/HEAD/package.json)

### [dsh-kaze-tachinu-theme](https://github.com/suuuuunamei/dsh-kaze-tachinu-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kaze-tachinu-theme&scheme=dark"><img src="https://raw.githubusercontent.com/suuuuunamei/dsh-kaze-tachinu-theme/HEAD/docs/screenshots/chat-main.png" width="360" alt="dsh-kaze-tachinu-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kaze-tachinu-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kaze Tachinu (The Wind Rises) theme for DeepSeek Harness Web GUI — dynamic Cordis plugin source (host + client halves) plus an installable dsh bundle, with wallpaper/logo assets

```sh
dsh plugin --profile web add github:suuuuunamei/dsh-kaze-tachinu-theme
```

**Repo:** [suuuuunamei/dsh-kaze-tachinu-theme](https://github.com/suuuuunamei/dsh-kaze-tachinu-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin/kaze-tachinu/skin.css#--dsw-tokens](https://github.com/suuuuunamei/dsh-kaze-tachinu-theme/blob/HEAD/skin/kaze-tachinu/skin.css)

### [dsh-kimetsu-theme](https://github.com/leemax1688/dsh-kimetsu-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kimetsu-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-kimetsu-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kimetsu-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kimetsu no Yaiba skin for the DeepSeek Harness Web UI: night-forest palette over the stable --dsw-* token layer, breathing-style wallpaper rotation, a flame band and a toggle dock.

```sh
dsh plugin --profile web add github:leemax1688/dsh-kimetsu-theme
```

**Repo:** [leemax1688/dsh-kimetsu-theme](https://github.com/leemax1688/dsh-kimetsu-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/leemax1688/dsh-kimetsu-theme/blob/HEAD/package.json)

### [dsh-Kinich-theme](https://github.com/Xian-JL/dsh-Kinich-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Kinich-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-Kinich-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Kinich-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Modern Jungle Kinich & Ajaw UI for DeepSeek Harness Web with live official DeepSeek balance monitoring and a CNY low-balance alert state.

```sh
dsh plugin --profile web add github:Xian-JL/dsh-Kinich-theme
```

**Repo:** [Xian-JL/dsh-Kinich-theme](https://github.com/Xian-JL/dsh-Kinich-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Xian-JL/dsh-Kinich-theme/blob/HEAD/package.json)

### [dsh-leafy-skin](https://github.com/badai147/dsh-leafy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-leafy-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-leafy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-leafy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Leafy — an eye-friendly green skin that folds the DSH Web GUI's --dsw-* palette into leafy greens (light + dark).

```sh
dsh plugin --profile web add github:badai147/dsh-leafy-skin
```

**Repo:** [badai147/dsh-leafy-skin](https://github.com/badai147/dsh-leafy-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/badai147/dsh-leafy-skin/blob/HEAD/package.json)

### [dsh-liang-skin](https://github.com/kingOfSoySauce/dsh-liang-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liang-skin&scheme=dark"><img src="https://raw.githubusercontent.com/kingOfSoySauce/dsh-liang-skin/HEAD/docs/preview.png" width="360" alt="dsh-liang-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liang-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

An opt-in adaptive reasoning slider skin for DeepSeek Harness.

```sh
dsh plugin --profile web add github:kingOfSoySauce/dsh-liang-skin
```

**Repo:** [kingOfSoySauce/dsh-liang-skin](https://github.com/kingOfSoySauce/dsh-liang-skin) · **Package:** [`dsh-client-liang-intensity-skin`](https://www.npmjs.com/package/dsh-client-liang-intensity-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kingOfSoySauce/dsh-liang-skin/blob/HEAD/package.json)

### [dsh-light-green-theme](https://github.com/catEatRabbit/dsh-light-green-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-light-green-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-light-green-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-light-green-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 浅绿主题：一套从截图逐点采样的浅绿配色，覆盖 --dsw-* 令牌，并让选中的菜单与会话行加粗。A light-green theme plugin for DeepSeek Harness.

```sh
dsh plugin --profile web add github:catEatRabbit/dsh-light-green-theme
```

**Repo:** [catEatRabbit/dsh-light-green-theme](https://github.com/catEatRabbit/dsh-light-green-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/catEatRabbit/dsh-light-green-theme/blob/HEAD/package.json)

### [dsh-lightweight-wallpaper](https://github.com/KHWLGH/dsh-lightweight-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-lightweight-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/KHWLGH/dsh-lightweight-wallpaper/HEAD/screenshots/darkmode.png" width="360" alt="dsh-lightweight-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-lightweight-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Lightweight wallpaper plugin for DeepSeek Harness: Bing daily, Wikimedia art, Cleveland CC0, and local upload, with paged browsing, recent-used history, cache management, a small cached host proxy and a thumbnail cache.

```sh
dsh plugin --profile web add github:KHWLGH/dsh-lightweight-wallpaper
```

**Repo:** [KHWLGH/dsh-lightweight-wallpaper](https://github.com/KHWLGH/dsh-lightweight-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/client.js#--dsw-tokens](https://github.com/KHWLGH/dsh-lightweight-wallpaper/blob/HEAD/src/client.js)

### [DSH-Liquid-Glass-Theme](https://github.com/SuperSgdk/DSH-Liquid-Glass-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Liquid-Glass-Theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Liquid-Glass-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Liquid-Glass-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH液态玻璃皮肤插件：可调玻璃模糊、磨砂、壁纸与动态背景

```sh
dsh plugin --profile web add github:SuperSgdk/DSH-Liquid-Glass-Theme
```

**Repo:** [SuperSgdk/DSH-Liquid-Glass-Theme](https://github.com/SuperSgdk/DSH-Liquid-Glass-Theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/SuperSgdk/DSH-Liquid-Glass-Theme/blob/HEAD/package.json)

### [dsh-liquid-theme](https://github.com/more-nico/dshLiquidTheme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liquid-theme&scheme=dark"><img src="https://raw.githubusercontent.com/more-nico/dshLiquidTheme/HEAD/assets/home.png" width="360" alt="dsh-liquid-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liquid-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

macOS-style floating Liquid Glass theme for DeepSeek Harness Web UI

```sh
dsh plugin --profile web add github:more-nico/dshLiquidTheme
```

**Repo:** [more-nico/dshLiquidTheme](https://github.com/more-nico/dshLiquidTheme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/more-nico/dshLiquidTheme/blob/HEAD/package.json)

### [dsh-liya-skin](https://github.com/feverZHONG/dsh-liya-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liya-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-liya-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-liya-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

莉娅 DSH 皮肤插件：壁纸（wallpapers/ 缩略图选择 + 透明度滑条 + host 持久化）+ 莉娅星月皮肤层（星月装饰/标题栏品牌/状态投影，卸载全还原）；皮肤层开关走 settings 配置卡，保存即时生效。v0.4.1 修复 settingsScope 重复 bind 导致皮肤层开关永不生效的坑。

```sh
dsh plugin --profile web add github:feverZHONG/dsh-liya-skin
```

**Repo:** [feverZHONG/dsh-liya-skin](https://github.com/feverZHONG/dsh-liya-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/feverZHONG/dsh-liya-skin/blob/HEAD/package.json)

### [dsh-local-background-yidao200](https://github.com/yidao2000/dsh-local-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-local-background-yidao200&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-local-background-yidao200 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-local-background-yidao200&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

本地背景图 / Local wallpaper for DSH：从你自己的文件夹里随机取一张当聊天背景；界面里选目录、调透明度，改完立刻见效，不依赖任何第三方皮肤

```sh
dsh plugin --profile web add github:yidao2000/dsh-local-background
```

**Repo:** [yidao2000/dsh-local-background](https://github.com/yidao2000/dsh-local-background) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/yidao2000/dsh-local-background/blob/HEAD/client.js)

### [dsh-luotianyi-skin](https://github.com/lty-hongsejinwei/dsh-luotianyi-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luotianyi-skin&scheme=dark"><img src="https://raw.githubusercontent.com/lty-hongsejinwei/dsh-luotianyi-skin/HEAD/docs/preview.png" width="360" alt="dsh-luotianyi-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luotianyi-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

洛天依 (Luo Tianyi) theme skin for the DeepSeek Harness Web GUI — balloon-summer wallpaper, sidebar vocalist cutout and a 洛天依 brand mark in #66CCFF.

```sh
dsh plugin --profile web add github:lty-hongsejinwei/dsh-luotianyi-skin
```

**Repo:** [lty-hongsejinwei/dsh-luotianyi-skin](https://github.com/lty-hongsejinwei/dsh-luotianyi-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/lty-hongsejinwei/dsh-luotianyi-skin/blob/HEAD/lib/client.js)

### [dsh-luvian-ui-wallpaper](https://github.com/EnernityLune/dsh-luvian-ui-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luvian-ui-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-luvian-ui-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luvian-ui-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Luvian UI wallpaper theme plugin for DeepSeek Harness web UI. Bring-your-own-assets, stable selector contracts, official theme/slots APIs.

```sh
dsh plugin --profile web add github:EnernityLune/dsh-luvian-ui-wallpaper
```

**Repo:** [EnernityLune/dsh-luvian-ui-wallpaper](https://github.com/EnernityLune/dsh-luvian-ui-wallpaper) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/EnernityLune/dsh-luvian-ui-wallpaper/blob/HEAD/package.json)

### [dsh-macos-theme](https://github.com/dataizu/dsh-whale-aqua-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-macos-theme&scheme=dark"><img src="https://raw.githubusercontent.com/dataizu/dsh-macos-theme/HEAD/screenshots/whale-animation.gif" width="360" alt="dsh-macos-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-macos-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

macOS-style Web theme with Apple colors, frosted chrome, and an underwater whale background.

```sh
dsh plugin --profile web add github:dataizu/dsh-whale-aqua-theme
```

**Repo:** [dataizu/dsh-whale-aqua-theme](https://github.com/dataizu/dsh-whale-aqua-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [dsh-vision/package.json#dsh.client](https://github.com/dataizu/dsh-whale-aqua-theme/blob/HEAD/dsh-vision/package.json)

### [dsh-mamba-theme](https://github.com/wangq32801-dev/dsh-mamba-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mamba-theme&scheme=dark"><img src="https://raw.githubusercontent.com/wangq32801-dev/dsh-mamba-theme/HEAD/preview.png" width="360" alt="dsh-mamba-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mamba-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Black-and-gold mamba Web theme: pure black canvas, mamba-gold accents, and a hero black-mamba backdrop.

```sh
dsh plugin --profile web add github:wangq32801-dev/dsh-mamba-theme
```

**Repo:** [wangq32801-dev/dsh-mamba-theme](https://github.com/wangq32801-dev/dsh-mamba-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/wangq32801-dev/dsh-mamba-theme/blob/HEAD/package.json)

### [dsh-march7th-skin](https://github.com/fishfromsky/dsh-march7th-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-march7th-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-march7th-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-march7th-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Standalone pluggable March 7th (Honkai: Star Rail) skin for the dsh web GUI: theme tokens, night background, and character art flanking the input. Not part of the default web-app — add this package to a profile bundle to enable.

```sh
dsh plugin --profile web add github:fishfromsky/dsh-march7th-skin
```

**Repo:** [fishfromsky/dsh-march7th-skin](https://github.com/fishfromsky/dsh-march7th-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/fishfromsky/dsh-march7th-skin/blob/HEAD/package.json)

### [dsh-material](https://github.com/jaychoumylove/dsh-material)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-material&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-material preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-material&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Material Theme for DSH Desktop — the official Material Theme palette set (32 palettes: Oceanic, Palenight, Darker, Deep Ocean and 28 more) with the official accent table and syntax colours

```sh
dsh plugin --profile web add github:jaychoumylove/dsh-material
```

**Repo:** [jaychoumylove/dsh-material](https://github.com/jaychoumylove/dsh-material) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/jaychoumylove/dsh-material/blob/HEAD/package.json)

### [dsh-material-you](https://github.com/mtaech/dsh-material-you/tree/HEAD/theme-material-you)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-material-you&scheme=dark"><img src="https://raw.githubusercontent.com/mtaech/dsh-material-you/main/demo.png" width="360" alt="dsh-material-you preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-material-you&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Material You (M3) --dsw-* skin: HCT tonal palette from seed #3B82F6 and Maple Mono NF CN, light blue-and-white plus dark.

```sh
dsh plugin --profile web add github:mtaech/dsh-material-you
```

**Repo:** [mtaech/dsh-material-you](https://github.com/mtaech/dsh-material-you/tree/HEAD/theme-material-you) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/mtaech/dsh-material-you/blob/HEAD/package.json)

### [dsh-matrix-theme-sshirkit](https://github.com/SShiRkiT/dsh-matrix-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme-sshirkit&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matrix-theme-sshirkit preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme-sshirkit&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Matrix — a dark, glassmorphic theme for the DeepSeek Harness web UI

```sh
dsh plugin --profile web add github:SShiRkiT/dsh-matrix-theme
```

**Repo:** [SShiRkiT/dsh-matrix-theme](https://github.com/SShiRkiT/dsh-matrix-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/SShiRkiT/dsh-matrix-theme/blob/HEAD/package.json)

### [dsh-matrix-theme-zengrz](https://github.com/zengrz/dsh-matrix-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme-zengrz&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matrix-theme-zengrz preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme-zengrz&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

The Matrix movie theme for the dsh web GUI as an installable plugin: the selectable 'matrix' theme (green-on-black palette), a digital-rain ambient backdrop, and its General-settings toggle

```sh
dsh plugin --profile web add github:zengrz/dsh-matrix-theme
```

**Repo:** [zengrz/dsh-matrix-theme](https://github.com/zengrz/dsh-matrix-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zengrz/dsh-matrix-theme/blob/HEAD/package.json)

### [dsh-matugen](https://github.com/Nocehi/dsh-matugen)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matugen&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matugen preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matugen&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Matugen and DankMaterialShell palette bridge for DeepSeek Harness web themes.

```sh
dsh plugin --profile web add github:Nocehi/dsh-matugen
```

**Repo:** [Nocehi/dsh-matugen](https://github.com/Nocehi/dsh-matugen) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/Nocehi/dsh-matugen/blob/HEAD/package.json)

### [dsh-md3-monet-background](https://github.com/banka2101/dsh-md3-monet-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-md3-monet-background&scheme=dark"><img src="https://raw.githubusercontent.com/banka2101/dsh-md3-monet-background/HEAD/docs/screenshots/home-dunes.png" width="360" alt="dsh-md3-monet-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-md3-monet-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 自定义全窗背景插件，使用 Google Material Design 3 莫奈取色自动生成浅色与深色主题。

```sh
dsh plugin --profile web add github:banka2101/dsh-md3-monet-background
```

**Repo:** [banka2101/dsh-md3-monet-background](https://github.com/banka2101/dsh-md3-monet-background) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/banka2101/dsh-md3-monet-background/blob/HEAD/client.js)

### [dsh-md3-theme](https://github.com/N3kOk0/dsh-md3-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-md3-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-md3-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-md3-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Material Design 3 (Material You) theme for the DSH Web GUI, seeded with DeepSeek blue. Re-tokens --dsw-* surfaces, labels, brand, states and adds MD3 shape / state-layer / elevation / motion via the official webServer.tapIndex seam.

```sh
dsh plugin --profile web add github:N3kOk0/dsh-md3-theme
```

**Repo:** [N3kOk0/dsh-md3-theme](https://github.com/N3kOk0/dsh-md3-theme) · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-miku-skin](https://github.com/stushansusu/dsh-miku-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-miku-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-miku-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-miku-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hatsune Miku --dsw-* token skin: blue-purple-magenta gradients, frosted panels, custom wallpaper, light and dark.

```sh
dsh plugin --profile web add github:stushansusu/dsh-miku-skin
```

**Repo:** [stushansusu/dsh-miku-skin](https://github.com/stushansusu/dsh-miku-skin) · **License:** BSD-3-Clause · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-08-19*

### [dsh-mimo-skin](https://github.com/RonnyJung2021/dsh-mimo-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mimo-skin&scheme=dark"><img src="https://raw.githubusercontent.com/RonnyJung2021/dsh-mimo-skin/HEAD/docs/preview-card.png" width="360" alt="dsh-mimo-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mimo-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

MiMo skin for the DSH Web GUI: the warm off-white editorial page, hairline black rules, serif reading face and orange accent of mimo.xiaomi.com

```sh
dsh plugin --profile web add github:RonnyJung2021/dsh-mimo-skin
```

**Repo:** [RonnyJung2021/dsh-mimo-skin](https://github.com/RonnyJung2021/dsh-mimo-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/RonnyJung2021/dsh-mimo-skin/blob/HEAD/lib/client.js)

### [dsh-minimalist-themes](https://github.com/mykeura/dsh-minimalist-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minimalist-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-minimalist-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minimalist-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Minimalist Themes plugin: adapts the Minimalist theme collection palettes to the DSH --dsw-* token system and adds a picker card under Settings > Plugins

```sh
dsh plugin --profile web add github:mykeura/dsh-minimalist-themes
```

**Repo:** [mykeura/dsh-minimalist-themes](https://github.com/mykeura/dsh-minimalist-themes) · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-mist-ink-theme](https://github.com/EnderBull/dsh-mist-ink-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mist-ink-theme&scheme=dark"><img src="https://raw.githubusercontent.com/EnderBull/dsh-mist-ink-theme/HEAD/screenshots/landing.webp" width="360" alt="dsh-mist-ink-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mist-ink-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Mist Ink — a softer graphite dark theme with frosted glass for the DeepSeek Harness Web GUI.

```sh
dsh plugin --profile web add github:EnderBull/dsh-mist-ink-theme
```

**Repo:** [EnderBull/dsh-mist-ink-theme](https://github.com/EnderBull/dsh-mist-ink-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/EnderBull/dsh-mist-ink-theme/blob/HEAD/src/theme.css)

### [dsh-model-select-skin](https://github.com/zxk175/dsh-model-select-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-select-skin&scheme=dark"><img src="https://raw.githubusercontent.com/zxk175/dsh-model-select-skin/HEAD/docs/preview-dark.png" width="360" alt="dsh-model-select-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-select-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

胶囊芯片风格的模型选择器皮肤：遮蔽 composer 的模型选择位，重做触发器与下拉菜单。

```sh
dsh plugin --profile web add github:zxk175/dsh-model-select-skin
```

**Repo:** [zxk175/dsh-model-select-skin](https://github.com/zxk175/dsh-model-select-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/zxk175/dsh-model-select-skin/blob/HEAD/client.js)

### [dsh-modern-skin](https://github.com/gavinlee9051/dsh-modern-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-modern-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-modern-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-modern-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Modern Agent-client skin for the dsh Web UI with five switchable palettes.

```sh
dsh plugin --profile web add github:gavinlee9051/dsh-modern-skin
```

**Repo:** [gavinlee9051/dsh-modern-skin](https://github.com/gavinlee9051/dsh-modern-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/gavinlee9051/dsh-modern-skin/blob/HEAD/package.json)

### [dsh-morandi-theme](https://github.com/xwtaidev/dsh-morandi-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-morandi-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-morandi-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-morandi-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A restrained paper-and-ink Morandi theme for DeepSeek Harness.

```sh
dsh plugin --profile web add github:xwtaidev/dsh-morandi-theme
```

**Repo:** [xwtaidev/dsh-morandi-theme](https://github.com/xwtaidev/dsh-morandi-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xwtaidev/dsh-morandi-theme/blob/HEAD/package.json)

### [dsh-moss-background](https://github.com/MQ-lifes/dsh-moss-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-moss-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-moss-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-moss-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

MOSS 550W dual-layer background: the MOSS awakening shot as a persistent UI background, a translucent moving Earth layer on top, plus a deep-space glass skin.

```sh
dsh plugin --profile web add github:MQ-lifes/dsh-moss-background
```

**Repo:** [MQ-lifes/dsh-moss-background](https://github.com/MQ-lifes/dsh-moss-background) · **dsh:** 0.2.2-rc.1 · **Proof:** [skin.css#--dsw-tokens](https://github.com/MQ-lifes/dsh-moss-background/blob/HEAD/skin.css)

### [dsh-motion-background](https://github.com/ZhaoAndy821/dsh-motion-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-motion-background&scheme=dark"><img src="https://raw.githubusercontent.com/ZhaoAndy821/dsh-motion-background/HEAD/docs/preview/meteor.gif" width="360" alt="dsh-motion-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-motion-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH WebUI 动态背景 —— 可插拔效果内核。效果以 mod 形式放在 mods/ 目录，放进文件夹即多一个效果。内核为原创代码，不含任何第三方着色器

```sh
dsh plugin --profile web add github:ZhaoAndy821/dsh-motion-background
```

**Repo:** [ZhaoAndy821/dsh-motion-background](https://github.com/ZhaoAndy821/dsh-motion-background) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ZhaoAndy821/dsh-motion-background/blob/HEAD/lib/client.js)

### [dsh-myskin](https://github.com/WTStarMark/dsh-myskin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-myskin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-myskin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-myskin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 通用皮肤框架：可视化自定义 + 实时预览 + 「皮肤管理」设置页。非侵入式、可逆覆盖层；适配 DSH 0.1.7-rc.2 / 0.2.0-rc.1（Web 与 Desktop 共用同一条客户端插件管线）。

```sh
dsh plugin --profile web add github:WTStarMark/dsh-myskin
```

**Repo:** [WTStarMark/dsh-myskin](https://github.com/WTStarMark/dsh-myskin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/WTStarMark/dsh-myskin/blob/HEAD/package.json)

### [dsh-nachoneko-theme](https://github.com/TheMyceliumOfAntan/dsh-nachoneko-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nachoneko-theme&scheme=dark"><img src="https://raw.githubusercontent.com/TheMyceliumOfAntan/dsh-nachoneko-theme/main/assets/screenshot.png" width="360" alt="dsh-nachoneko-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nachoneko-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Nachoneko (甘城猫猫) skin for the dsh Web GUI: #A3D3FF --dsw-static-*/--dsw-alias-* override set, full-screen wallpaper, frosted-glass sidebar/composer/code blocks and a settings-panel corner art, shipped as a self-contained dsh bundle+client plugin.

```sh
dsh plugin --profile web add github:TheMyceliumOfAntan/dsh-nachoneko-theme
```

**Repo:** [TheMyceliumOfAntan/dsh-nachoneko-theme](https://github.com/TheMyceliumOfAntan/dsh-nachoneko-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [assets/nachoneko.css#--dsw-tokens](https://github.com/TheMyceliumOfAntan/dsh-nachoneko-theme/blob/HEAD/assets/nachoneko.css)

*Confirmed --dsw-alias-* override set (deepseek/blue static scales + alias layers) and boot roster on 0.1.0-rc.6; a fresh main-UI boot stall was reported on one machine -- client.js payload was cut 440KB -> 238KB (wallpaper base64 deduped) in response, and a local no-cache fresh boot reaches the main chat UI, but the stall is not independently re-confirmed fixed. Hashed module-class overrides (frame/conversation/composer/settings) are pinned to 0.1.0-rc.6.*

### [dsh-naiwa-skin](https://github.com/Reddddddds/dsh-naiwa-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-naiwa-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-naiwa-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-naiwa-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

奶娃皮肤：DeepSeek Harness web 界面的可插拔皮肤插件 —— 通过主题系统注册独立的 naiwa-light/naiwa-dark 主题（不修改默认皮肤），内置设置开关，卸载即回默认。A pluggable Naiwa skin for the DSH web UI: standalone registered themes, settings toggle, default skin stays untouched.

```sh
dsh plugin --profile web add github:Reddddddds/dsh-naiwa-skin
```

**Repo:** [Reddddddds/dsh-naiwa-skin](https://github.com/Reddddddds/dsh-naiwa-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Reddddddds/dsh-naiwa-skin/blob/HEAD/package.json)

### [dsh-nebula-theme](https://github.com/gioguarin/dsh-nebula-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nebula-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-nebula-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nebula-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ember-nebula theme for the DeepSeek Harness web client: a filamented night sky with a live fire field that stays calm while idle and rises while an agent thinks.

```sh
dsh plugin --profile web add github:gioguarin/dsh-nebula-theme
```

**Repo:** [gioguarin/dsh-nebula-theme](https://github.com/gioguarin/dsh-nebula-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/gioguarin/dsh-nebula-theme/blob/HEAD/package.json)

### [dsh-needy-skin](https://github.com/DESTINYwang0428/dsh-needy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-needy-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-needy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-needy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 界面美化小部件：随机壁纸背景 + 界面字样随机替换（默认内置《主播女孩重度依赖》成就文案，可自定义）

```sh
dsh plugin --profile web add github:DESTINYwang0428/dsh-needy-skin
```

**Repo:** [DESTINYwang0428/dsh-needy-skin](https://github.com/DESTINYwang0428/dsh-needy-skin) · **dsh:** 0.1.7-rc.2 · **Proof:** [random-wallpaper.mjs#--dsw-tokens](https://github.com/DESTINYwang0428/dsh-needy-skin/blob/HEAD/random-wallpaper.mjs)

### [dsh-nene-theme](https://github.com/mizuhara37/dsh-nene-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nene-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-nene-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nene-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

草薙宁宁同人主题（DeepSeek Harness 客户端插件）：日夜背景 + 可拖动立绘 + 状态台词

```sh
dsh plugin --profile web add github:mizuhara37/dsh-nene-theme
```

**Repo:** [mizuhara37/dsh-nene-theme](https://github.com/mizuhara37/dsh-nene-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/mizuhara37/dsh-nene-theme/blob/HEAD/package.json)

### [dsh-neu-theme](https://github.com/Lhy723/dsh-neu-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neu-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-neu-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neu-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Neumorphism soft-UI theme for DeepSeek Harness web — gentle raised-and-recessed surfaces in a cream light and an ink-dark palette. · DeepSeek Harness 轻拟物主题:柔和浮起与凹陷,奶油浅色与墨蓝深色两套配色。

```sh
dsh plugin --profile web add github:Lhy723/dsh-neu-theme
```

**Repo:** [Lhy723/dsh-neu-theme](https://github.com/Lhy723/dsh-neu-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Lhy723/dsh-neu-theme/blob/HEAD/package.json)

### [dsh-neubrutalism-theme](https://github.com/MoriTang/dsh-neubrutalism-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neubrutalism-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-neubrutalism-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neubrutalism-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Out-of-tree DeepSeek Harness Web theme implementing the Neubrutalism visual system.

```sh
dsh plugin --profile web add github:MoriTang/dsh-neubrutalism-theme
```

**Repo:** [MoriTang/dsh-neubrutalism-theme](https://github.com/MoriTang/dsh-neubrutalism-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/MoriTang/dsh-neubrutalism-theme/blob/HEAD/package.json)

### [dsh-nico-theme](https://github.com/more-nico/dsh-nico-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nico-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-nico-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nico-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nico glass theme for DeepSeek Harness Web UI — glass material rendered by nico-glass-kit. Adapted for DSH 0.1.2-rc.1. Not affiliated with DeepSeek.

```sh
dsh plugin --profile web add github:more-nico/dsh-nico-theme
```

**Repo:** [more-nico/dsh-nico-theme](https://github.com/more-nico/dsh-nico-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/more-nico/dsh-nico-theme/blob/HEAD/package.json)

### [dsh-nitai-theme](https://github.com/Earheart-spy/dsh-nitai-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nitai-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Earheart-spy/dsh-nitai-theme/HEAD/docs/preview-dark-panel.png" width="360" alt="dsh-nitai-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nitai-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 拟态（新拟态）主题与顶部功能刘海：明暗双模式、双向软阴影、时钟/日期/费用/明暗开关一体化。

```sh
dsh plugin --profile web add github:Earheart-spy/dsh-nitai-theme
```

**Repo:** [Earheart-spy/dsh-nitai-theme](https://github.com/Earheart-spy/dsh-nitai-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/theme.css#--dsw-tokens](https://github.com/Earheart-spy/dsh-nitai-theme/blob/HEAD/lib/theme.css)

### [dsh-nocturne](https://github.com/rinDBeans/dsh-nocturne)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nocturne&scheme=dark"><img src="https://raw.githubusercontent.com/rinDBeans/dsh-nocturne/HEAD/docs/previews/ink-cursor.png" width="360" alt="dsh-nocturne preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nocturne&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 的夜书桌：把 Typewriter-Nocturne 的纸、灯与墨搬进浏览器——WebGL 双通道着色器渲染纸纹与辐照度，multiply 合成在界面之上，不含拟物打字机。适配 DSH 桌面版（设置落盘、可与 dsh-claude-style 叠加）。

```sh
dsh plugin --profile web add github:rinDBeans/dsh-nocturne
```

**Repo:** [rinDBeans/dsh-nocturne](https://github.com/rinDBeans/dsh-nocturne) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/rinDBeans/dsh-nocturne/blob/HEAD/lib/client.js)

### [dsh-novel-wallpaper](https://github.com/kongbai-shike/dsh-novel-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-novel-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-novel-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-novel-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Novel-as-wallpaper reader for the DSH Web GUI: renders a TXT novel as a full-frame text layer behind the chat, with a stealth draggable controller float (TOC, prev/next chapter, auto-scroll, wheel and arrow-key navigation, settings).

```sh
dsh plugin --profile web add github:kongbai-shike/dsh-novel-wallpaper
```

**Repo:** [kongbai-shike/dsh-novel-wallpaper](https://github.com/kongbai-shike/dsh-novel-wallpaper) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/kongbai-shike/dsh-novel-wallpaper/blob/HEAD/client.js)

### [dsh-ocean-theme](https://github.com/jackxiao17/dsh-ocean-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ocean-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ocean-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ocean-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 海洋主题：Markdown 琥珀单主色 + 正文等宽 + 全站琥珀强调色；界面两档跟随外观偏好——浅海（亮蓝画布 + 白玻璃面板）与深海（官方首页深蓝画布 + 海军蓝分层面板），用户气泡高对比月光蓝/淡azure蓝。纯 CSS，无设置。

```sh
dsh plugin --profile web add github:jackxiao17/dsh-ocean-theme
```

**Repo:** [jackxiao17/dsh-ocean-theme](https://github.com/jackxiao17/dsh-ocean-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/jackxiao17/dsh-ocean-theme/blob/HEAD/lib/client.js)

### [dsh-offercontext-skin](https://github.com/offercontext/dsh-offercontext-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-offercontext-skin&scheme=dark"><img src="https://raw.githubusercontent.com/offercontext/dsh-offercontext-skin/HEAD/assets/preview.webp" width="360" alt="dsh-offercontext-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-offercontext-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

offerContext DSH皮肤：Offer Context 日常与暗夜双主题皮肤

```sh
dsh plugin --profile web add github:offercontext/dsh-offercontext-skin
```

**Repo:** [offercontext/dsh-offercontext-skin](https://github.com/offercontext/dsh-offercontext-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/offercontext/dsh-offercontext-skin/blob/HEAD/src/theme.css)

### [dsh-official-skin](https://github.com/kleinklein0824/dsh-official-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-official-skin&scheme=dark"><img src="https://raw.githubusercontent.com/kleinklein0824/dsh-official-skin/HEAD/docs/preview-dark.png" width="360" alt="dsh-official-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-official-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 官网风格皮肤：深蓝宇宙感背景（流体极光 + 粒子鲸鱼 + 星座网格）与浅色玻璃主题，右上角一键切换

```sh
dsh plugin --profile web add github:kleinklein0824/dsh-official-skin
```

**Repo:** [kleinklein0824/dsh-official-skin](https://github.com/kleinklein0824/dsh-official-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/kleinklein0824/dsh-official-skin/blob/HEAD/lib/client.js)

### [DSH-One-Dark-Pro-Theme](https://github.com/Cherryxxh/DSH-One-Dark-Pro-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-One-Dark-Pro-Theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-One-Dark-Pro-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-One-Dark-Pro-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

One Dark Pro (classic) theme for the DeepSeek Harness Web GUI: a full alias-token override layer plus a Settings -> General switcher, matched 1:1 to the VS Code theme.

```sh
dsh plugin --profile web add github:Cherryxxh/DSH-One-Dark-Pro-Theme
```

**Repo:** [Cherryxxh/DSH-One-Dark-Pro-Theme](https://github.com/Cherryxxh/DSH-One-Dark-Pro-Theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Cherryxxh/DSH-One-Dark-Pro-Theme/blob/HEAD/package.json)

### [dsh-outdoor-theme](https://github.com/Estellalee/dsh-outdoor-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-outdoor-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Estellalee/dsh-outdoor-theme/HEAD/screenshots/light-moonrise.png" width="360" alt="dsh-outdoor-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-outdoor-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

DSH 皮肤：山野向导（Trail Guide）· 户外徒步风换皮 + 右侧路标工作进度面板

```sh
dsh plugin --profile web add github:Estellalee/dsh-outdoor-theme
```

**Repo:** [Estellalee/dsh-outdoor-theme](https://github.com/Estellalee/dsh-outdoor-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [outdoor-tokens.css#--dsw-tokens](https://github.com/Estellalee/dsh-outdoor-theme/blob/HEAD/outdoor-tokens.css)

### [dsh-outerwilds-theme](https://github.com/xikan0/dsh-outerwilds-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-outerwilds-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-outerwilds-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-outerwilds-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

以《星际拓荒》为主题的 DSH Web 与 Windows Desktop 外观插件

```sh
dsh plugin --profile web add github:xikan0/dsh-outerwilds-theme
```

**Repo:** [xikan0/dsh-outerwilds-theme](https://github.com/xikan0/dsh-outerwilds-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xikan0/dsh-outerwilds-theme/blob/HEAD/package.json)

### [dsh-p3r-theme](https://github.com/renge1145141919810/dsh-p3r-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p3r-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-p3r-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p3r-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persona 3 Reload 风格的 DeepSeek Harness 主题：午夜蓝、电光青、斜切蓝板选中框、HUD 时间刻度，以及白底蓝字 / 蓝底白字的对话框。

```sh
dsh plugin --profile web add github:renge1145141919810/dsh-p3r-theme
```

**Repo:** [renge1145141919810/dsh-p3r-theme](https://github.com/renge1145141919810/dsh-p3r-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/renge1145141919810/dsh-p3r-theme/blob/HEAD/package.json)

### [dsh-p3r-ui](https://github.com/ytsu-ki/dsh-p3r-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p3r-ui&scheme=dark"><img src="https://raw.githubusercontent.com/ytsu-ki/dsh-p3r-ui/HEAD/assets/preview-dock.png" width="360" alt="dsh-p3r-ui preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p3r-ui&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persona 3 Reload (Makoto Yuki) dynamic underwater video backdrop, adaptive frosted-glass theme, and draggable HUD widgets for DeepSeek Harness

```sh
dsh plugin --profile web add github:ytsu-ki/dsh-p3r-ui
```

**Repo:** [ytsu-ki/dsh-p3r-ui](https://github.com/ytsu-ki/dsh-p3r-ui) · **dsh:** 0.2.2-rc.1 · **Proof:** [src/skin-runtime.js#--dsw-tokens](https://github.com/ytsu-ki/dsh-p3r-ui/blob/HEAD/src/skin-runtime.js)

### [dsh-p5r-theme](https://github.com/renge1145141919810/dsh-p5r-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p5r-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-p5r-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-p5r-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persona 5 Royal inspired theme for DeepSeek Harness: ink black, phantom red, newspaper paper, halftone dots and slanted print geometry.

```sh
dsh plugin --profile web add github:renge1145141919810/dsh-p5r-theme
```

**Repo:** [renge1145141919810/dsh-p5r-theme](https://github.com/renge1145141919810/dsh-p5r-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/renge1145141919810/dsh-p5r-theme/blob/HEAD/package.json)

### [dsh-palette](https://github.com/abluefan/dsh-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Palette editor for DeepSeek Harness — per-token colour overrides written as inline custom properties

```sh
dsh plugin --profile web add github:abluefan/dsh-palette
```

**Repo:** [abluefan/dsh-palette](https://github.com/abluefan/dsh-palette) · **dsh:** 0.2.1-rc.2 · **Proof:** [tokens.json#--dsw-tokens](https://github.com/abluefan/dsh-palette/blob/HEAD/tokens.json)

### [dsh-panel-theme](https://github.com/TyrusLabs-IO/dsh-panel-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-panel-theme&scheme=dark"><img src="https://raw.githubusercontent.com/TyrusLabs-IO/dsh-panel-theme/HEAD/assets/screenshots/03-sidebar-neon-dark.png" width="360" alt="dsh-panel-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-panel-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Configurable sidebar background theme for DeepSeek Harness: gradient, glow, opacity, presets and JSON backup.

```sh
dsh plugin --profile web add github:TyrusLabs-IO/dsh-panel-theme
```

**Repo:** [TyrusLabs-IO/dsh-panel-theme](https://github.com/TyrusLabs-IO/dsh-panel-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/TyrusLabs-IO/dsh-panel-theme/blob/HEAD/client.js)

### [dsh-paper-theme](https://github.com/Baurt-Li/dsh-paper-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-paper-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-paper-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-paper-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Warm paper light theme for the dsh Web UI covering the design tokens. Leaves dark mode alone.

```sh
dsh plugin --profile web add github:Baurt-Li/dsh-paper-theme
```

**Repo:** [Baurt-Li/dsh-paper-theme](https://github.com/Baurt-Li/dsh-paper-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [packages/ui-theme-paper/package.json#dsh.client](https://github.com/Baurt-Li/dsh-paper-theme/blob/HEAD/packages/ui-theme-paper/package.json)

### [dsh-paper-theme-blaczz](https://github.com/Blaczz/dsh-paper-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-paper-theme-blaczz&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-paper-theme-blaczz preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-paper-theme-blaczz&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web UI theme-color plugin: a warm cream paper eye-friendly palette with a few preset colors and an optional paper-grain texture. Zero core changes, one settings row.

```sh
dsh plugin --profile web add github:Blaczz/dsh-paper-theme
```

**Repo:** [Blaczz/dsh-paper-theme](https://github.com/Blaczz/dsh-paper-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Blaczz/dsh-paper-theme/blob/HEAD/package.json)

### [dsh-parchment-theme](https://github.com/nacivageer/dsh-parchment-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-parchment-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-parchment-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-parchment-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A parchment (aged-paper) theme layer for the DeepSeek Harness Web GUI: warm paper surfaces, ink-brown type, a Song-serif text stack, and a dark ink-paper counterpart that follows the system color scheme.

```sh
dsh plugin --profile web add github:nacivageer/dsh-parchment-theme
```

**Repo:** [nacivageer/dsh-parchment-theme](https://github.com/nacivageer/dsh-parchment-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/nacivageer/dsh-parchment-theme/blob/HEAD/client.js)

### [dsh-pink-bow-kitty](https://github.com/S-anZZz/dsh-pink-bow-kitty)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pink-bow-kitty&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pink-bow-kitty preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pink-bow-kitty&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A soft, simple pink theme for DeepSeek Harness: kitty-print wallpaper, light and dark palettes, and two kitty mascots.

```sh
dsh plugin --profile web add github:S-anZZz/dsh-pink-bow-kitty
```

**Repo:** [S-anZZz/dsh-pink-bow-kitty](https://github.com/S-anZZz/dsh-pink-bow-kitty) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/S-anZZz/dsh-pink-bow-kitty/blob/HEAD/client.js)

### [dsh-pixel-themes](https://github.com/xiongyecpu/dsh-pixel-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pixel-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

21 套水果主题（原创配色 + 自绘像素水果）for DeepSeek Harness Web GUI · 21 fruit themes for the DSH web client

```sh
dsh plugin --profile web add github:xiongyecpu/dsh-pixel-themes
```

**Repo:** [xiongyecpu/dsh-pixel-themes](https://github.com/xiongyecpu/dsh-pixel-themes) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xiongyecpu/dsh-pixel-themes/blob/HEAD/package.json)

### [dsh-pixel-themes-galaxyvn](https://github.com/Galaxy-VN/dsh-pixel-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-themes-galaxyvn&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pixel-themes-galaxyvn preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-themes-galaxyvn&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Text-mode pixel-art theme for the whole Harness with seven looks (scene ink, phosphor CRT, amber VT, blueprint, vapor, paper, Game Boy) and 14 live ASCII wallpapers, all in monospace with square tiles and pixel scrollbars.

```sh
dsh plugin --profile web add github:Galaxy-VN/dsh-pixel-themes
```

**Repo:** [Galaxy-VN/dsh-pixel-themes](https://github.com/Galaxy-VN/dsh-pixel-themes) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Galaxy-VN/dsh-pixel-themes/blob/HEAD/package.json)

### [dsh-plugin-colorscheme](https://github.com/Civitasv/dsh-plugin-colorscheme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-colorscheme&scheme=dark"><img src="https://raw.githubusercontent.com/Civitasv/dsh-plugin-colorscheme/HEAD/docs/screenshots/catppuccin-mocha.png" width="360" alt="dsh-plugin-colorscheme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-colorscheme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Colorschemes for DeepSeek Harness: MIT-licensed preset themes mapped onto the --dsw-* token system, a settings picker row, and user extension via a themes directory, plugin config, or settings.yaml.

```sh
dsh plugin --profile web add github:Civitasv/dsh-plugin-colorscheme
```

**Repo:** [Civitasv/dsh-plugin-colorscheme](https://github.com/Civitasv/dsh-plugin-colorscheme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Civitasv/dsh-plugin-colorscheme/blob/HEAD/package.json)

### [dsh-plugin-dracula-color-theme](https://github.com/HoodyHuo/dsh-plugin-dracula-color-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-dracula-color-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-dracula-color-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-dracula-color-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: a Dracula theme (draculatheme.com) with full alias + specific-layer token coverage, shiki syntax colors, and an override switch against the built-in theme preference.

```sh
dsh plugin --profile web add github:HoodyHuo/dsh-plugin-dracula-color-theme
```

**Repo:** [HoodyHuo/dsh-plugin-dracula-color-theme](https://github.com/HoodyHuo/dsh-plugin-dracula-color-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/HoodyHuo/dsh-plugin-dracula-color-theme/blob/HEAD/lib/client.js)

### [dsh-plugin-eva-theme](https://github.com/seaison/dsh-plugin-eva-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-eva-theme&scheme=dark"><img src="https://raw.githubusercontent.com/seaison/dsh-plugin-eva-theme/HEAD/docs/screenshots/boot.png" width="360" alt="dsh-plugin-eva-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-eva-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH / DeepSeek Harness EVA 主题插件：明日香暗色、绫波丽亮色，包含驾驶员选择、启动语音、时钟和音乐播放器

```sh
dsh plugin --profile web add github:seaison/dsh-plugin-eva-theme
```

**Repo:** [seaison/dsh-plugin-eva-theme](https://github.com/seaison/dsh-plugin-eva-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/seaison/dsh-plugin-eva-theme/blob/HEAD/lib/client.js)

### [dsh-plugin-genshin-paimon-theme](https://github.com/student-jia/dsh-plugin-genshin-paimon-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-genshin-paimon-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-genshin-paimon-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-genshin-paimon-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Genshin Impact white-and-gold theme for DeepSeek Harness: random geographic-log wallpapers, Genshin font, Paimon menu/element ring UI, and switchable Paimon/Phanes persona. 原神白金主题：随机地理志壁纸 + 原神字体 + 派蒙菜单 + 派蒙/法涅斯双人格。

```sh
dsh plugin --profile web add github:student-jia/dsh-plugin-genshin-paimon-theme
```

**Repo:** [student-jia/dsh-plugin-genshin-paimon-theme](https://github.com/student-jia/dsh-plugin-genshin-paimon-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [index.js#--dsw-tokens](https://github.com/student-jia/dsh-plugin-genshin-paimon-theme/blob/HEAD/index.js)

### [dsh-plugin-gouden-leeuw-theme](https://github.com/Andy294753951/dsh-plugin-gouden-leeuw-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-gouden-leeuw-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Andy294753951/dsh-plugin-gouden-leeuw-theme/HEAD/gui-test-screenshots/t3-hero-original-main-portrait.png" width="360" alt="dsh-plugin-gouden-leeuw-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-gouden-leeuw-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Gouden Leeuw moonlit sanctuary theme for the dsh Web UI.

```sh
dsh plugin --profile web add github:Andy294753951/dsh-plugin-gouden-leeuw-theme
```

**Repo:** [Andy294753951/dsh-plugin-gouden-leeuw-theme](https://github.com/Andy294753951/dsh-plugin-gouden-leeuw-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Andy294753951/dsh-plugin-gouden-leeuw-theme/blob/HEAD/package.json)

### [dsh-plugin-landscape-bg](https://github.com/dev-HuTao/dsh-plugin-landscape-bg/tree/HEAD/dsh-plugin-landscape-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-landscape-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-landscape-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-landscape-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把一张风景画设为 dsh web 客户端的背景，并顺手修掉半透明化之后出现的 Windows 标题栏色差与圆角色楔。

```sh
dsh plugin --profile web add github:dev-HuTao/dsh-plugin-landscape-bg
```

**Repo:** [dev-HuTao/dsh-plugin-landscape-bg](https://github.com/dev-HuTao/dsh-plugin-landscape-bg/tree/HEAD/dsh-plugin-landscape-bg) · **dsh:** 0.2.1-rc.5 · **Proof:** [dsh-plugin-landscape-bg/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/dev-HuTao/dsh-plugin-landscape-bg/blob/HEAD/dsh-plugin-landscape-bg/package.json)

### [dsh-plugin-media-wallpaper](https://github.com/laoye666-6/dsh-plugin-media-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-media-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/laoye666-6/dsh-plugin-media-wallpaper/HEAD/screenshots/main.jpg" width="360" alt="dsh-plugin-media-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-media-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 壁纸插件：图片/视频背景（GIF/APNG/动图 WebP/PNG/JPEG/MP4/WebM），格式自动识别，压暗/亮度/高斯模糊，界面色调跟随，填充方式可调，侧栏/顶栏等组件透明度可控。纯客户端实现。

```sh
dsh plugin --profile web add github:laoye666-6/dsh-plugin-media-wallpaper
```

**Repo:** [laoye666-6/dsh-plugin-media-wallpaper](https://github.com/laoye666-6/dsh-plugin-media-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/laoye666-6/dsh-plugin-media-wallpaper/blob/HEAD/lib/client.js)

### [dsh-plugin-miku-theme](https://github.com/cjjchina3088191870-sudo/dsh-plugin-miku-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-miku-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-miku-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-miku-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 初音未来与玫瑰女王双主题套装，内置主题管理、手机布局及电脑与手机独立启动视频上传

```sh
dsh plugin --profile web add github:cjjchina3088191870-sudo/dsh-plugin-miku-theme
```

**Repo:** [cjjchina3088191870-sudo/dsh-plugin-miku-theme](https://github.com/cjjchina3088191870-sudo/dsh-plugin-miku-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/cjjchina3088191870-sudo/dsh-plugin-miku-theme/blob/HEAD/package.json)

### [DSH-Plugin-RedAi-Skin](https://github.com/QingshanYousi/DSH-Plugin-RedAi-Skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Plugin-RedAi-Skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Plugin-RedAi-Skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Plugin-RedAi-Skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Redai 皮肤 — 基于官方主题 token 的皮肤管理：配色 / 形状 / 字体预设，可导入导出皮肤包

```sh
dsh plugin --profile web add github:QingshanYousi/DSH-Plugin-RedAi-Skin
```

**Repo:** [QingshanYousi/DSH-Plugin-RedAi-Skin](https://github.com/QingshanYousi/DSH-Plugin-RedAi-Skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/QingshanYousi/DSH-Plugin-RedAi-Skin/blob/HEAD/package.json)

### [dsh-plugin-shell-skin](https://github.com/raven3005672/dsh-plugin-shell-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-shell-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-shell-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-shell-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A skin for DeepSeek Harness: opening animation, custom wallpaper, and panel opacity, applied as you change them.

```sh
dsh plugin --profile web add github:raven3005672/dsh-plugin-shell-skin
```

**Repo:** [raven3005672/dsh-plugin-shell-skin](https://github.com/raven3005672/dsh-plugin-shell-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/raven3005672/dsh-plugin-shell-skin/blob/HEAD/package.json)

### [dsh-plugin-skins](https://github.com/I-QX-I/dsh-plugin-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

爱伦提卡制作的独立玻璃皮肤：九款配色、液体与模糊玻璃，支持浅色与深色宿主外观。

```sh
dsh plugin --profile web add github:I-QX-I/dsh-plugin-skins
```

**Repo:** [I-QX-I/dsh-plugin-skins](https://github.com/I-QX-I/dsh-plugin-skins) · **dsh:** 0.2.0-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/I-QX-I/dsh-plugin-skins/blob/HEAD/client.js)

### [dsh-plugin-skinx](https://github.com/cfour-hi/dsh-plugin-skinx)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skinx&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-skinx preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skinx&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Turn any image into a DeepSeek Harness theme: palette-derived tokens plus an optional wallpaper.

```sh
dsh plugin --profile web add github:cfour-hi/dsh-plugin-skinx
```

**Repo:** [cfour-hi/dsh-plugin-skinx](https://github.com/cfour-hi/dsh-plugin-skinx) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/cfour-hi/dsh-plugin-skinx/blob/HEAD/package.json)

### [dsh-plugin-theme-workbench](https://github.com/kjx-talesofai/dsh-plugin-theme-workbench)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-theme-workbench&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-theme-workbench preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-theme-workbench&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Five themes for the DeepSeek Harness Web client. Each ships a light and a dark palette.

```sh
dsh plugin --profile web add github:kjx-talesofai/dsh-plugin-theme-workbench
```

**Repo:** [kjx-talesofai/dsh-plugin-theme-workbench](https://github.com/kjx-talesofai/dsh-plugin-theme-workbench) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kjx-talesofai/dsh-plugin-theme-workbench/blob/HEAD/package.json)

### [dsh-plugin-ui-background-image](https://github.com/rhczz/dsh-plugin-ui-background-image)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-ui-background-image&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-ui-background-image preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-ui-background-image&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web plugin: a Background image row in General settings with four built-in presets, the images this deployment serves to every connected browser, and a transparency the user sets

```sh
dsh plugin --profile web add github:rhczz/dsh-plugin-ui-background-image
```

**Repo:** [rhczz/dsh-plugin-ui-background-image](https://github.com/rhczz/dsh-plugin-ui-background-image) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/rhczz/dsh-plugin-ui-background-image/blob/HEAD/package.json)

### [dsh-plugin-wallpaper-jerrypho](https://github.com/JerryPhoenixCKY/dsh-plugin-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-jerrypho&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-wallpaper-jerrypho preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-jerrypho&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web wallpaper plugin: upload and crop a local image as the web workspace desktop background, with a dedicated Settings section.

```sh
dsh plugin --profile web add github:JerryPhoenixCKY/dsh-plugin-wallpaper
```

**Repo:** [JerryPhoenixCKY/dsh-plugin-wallpaper](https://github.com/JerryPhoenixCKY/dsh-plugin-wallpaper) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/JerryPhoenixCKY/dsh-plugin-wallpaper/blob/HEAD/package.json)

### [dsh-plugin-wallpaper-williamg](https://github.com/william-godric-han/dsh-plugin-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-williamg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-wallpaper-williamg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-williamg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper for the DeepSeek Harness Web UI: use your own images or videos as the app background, with veil, blur, fill and per-surface opacity controls.

```sh
dsh plugin --profile web add github:william-godric-han/dsh-plugin-wallpaper
```

**Repo:** [william-godric-han/dsh-plugin-wallpaper](https://github.com/william-godric-han/dsh-plugin-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/william-godric-han/dsh-plugin-wallpaper/blob/HEAD/client.js)

### [dsh-plugin-wallpaper-woshishu](https://github.com/woshishujiedegou/dsh-plugin-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-woshishu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-wallpaper-woshishu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper-woshishu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

GUI wallpaper for the DSH Web GUI: full-window still or live video wallpapers, built-in animated scenes, your own image, and an importer for the local Wallpaper Engine library that probes what each project actually contains.

```sh
dsh plugin --profile web add github:woshishujiedegou/dsh-plugin-wallpaper
```

**Repo:** [woshishujiedegou/dsh-plugin-wallpaper](https://github.com/woshishujiedegou/dsh-plugin-wallpaper) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/woshishujiedegou/dsh-plugin-wallpaper/blob/HEAD/package.json)

### [dsh-plugin-whale-skin](https://github.com/kongbai-chao/dsh-plugin-whale-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-whale-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-whale-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-whale-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep-sea whale-girl theme for the DeepSeek Harness desktop client: deep-blue palette (light/dark) plus two whale-maid corner illustrations.

```sh
dsh plugin --profile web add github:kongbai-chao/dsh-plugin-whale-skin
```

**Repo:** [kongbai-chao/dsh-plugin-whale-skin](https://github.com/kongbai-chao/dsh-plugin-whale-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kongbai-chao/dsh-plugin-whale-skin/blob/HEAD/package.json)

### [dsh-premium-themes](https://github.com/xiaoyanzi191/dsh-premium-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-premium-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-premium-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-premium-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Standalone premium-palette plugin for dsh Web: eight curated color schemes plus custom palette import (name + scheme + seed colors -> derived full token map), a Palette row in General settings, durable per-plugin persistence, and hot-plug install via dsh plugin

```sh
dsh plugin --profile web add github:xiaoyanzi191/dsh-premium-themes
```

**Repo:** [xiaoyanzi191/dsh-premium-themes](https://github.com/xiaoyanzi191/dsh-premium-themes) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/xiaoyanzi191/dsh-premium-themes/blob/HEAD/package.json)

### [dsh-preview-theme](https://github.com/FelixJiashengFu/dsh-preview-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-preview-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-preview-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-preview-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

调 DSH 侧边栏 PDF / Word / Excel 预览的背景色（黑底白字、米黄、深蓝等），纯 CSS 重绘，不改文件内容。

```sh
dsh plugin --profile web add github:FelixJiashengFu/dsh-preview-theme
```

**Repo:** [FelixJiashengFu/dsh-preview-theme](https://github.com/FelixJiashengFu/dsh-preview-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#theme.overrideTokens](https://github.com/FelixJiashengFu/dsh-preview-theme/blob/HEAD/lib/client.js)

### [dsh-preview-theme-dark](https://github.com/xiaoqiangch/dsh-preview-theme-dark)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-preview-theme-dark&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-preview-theme-dark preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-preview-theme-dark&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 文档预览深色模式：预览标题栏一键切换浅色 / 深色，可跟随系统外观，也可选纯黑、墨黑、米黄、午夜蓝等纸张色；纯 CSS 重绘，不改文件内容。

```sh
dsh plugin --profile web add github:xiaoqiangch/dsh-preview-theme-dark
```

**Repo:** [xiaoqiangch/dsh-preview-theme-dark](https://github.com/xiaoqiangch/dsh-preview-theme-dark) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#theme.overrideTokens](https://github.com/xiaoqiangch/dsh-preview-theme-dark/blob/HEAD/lib/client.js)

### [dsh-prism-skin](https://github.com/Wildchiken/dsh-prism-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-prism-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

棱镜 Prism：DeepSeek Harness 换肤插件。种子生成全部配色，亮暗成对、对比度自动达标，支持壁纸、玻璃、省电和深度自定义。A seed-based theme plugin for DeepSeek Harness with guaranteed contrast, wallpapers, glass and deep customization.

```sh
dsh plugin --profile web add https://github.com/Wildchiken/dsh-prism-skin/releases/latest/download/dsh-prism-skin.tgz
```

**Repo:** [Wildchiken/dsh-prism-skin](https://github.com/Wildchiken/dsh-prism-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Wildchiken/dsh-prism-skin/blob/HEAD/package.json)

### [dsh-prism-theme](https://github.com/gh503/dsh-prism-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-prism-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Prism Studio: playful light and dark themes with live editing and saved palettes.

```sh
dsh plugin --profile web add github:gh503/dsh-prism-theme
```

**Repo:** [gh503/dsh-prism-theme](https://github.com/gh503/dsh-prism-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/gh503/dsh-prism-theme/blob/HEAD/package.json)

### [dsh-prism-themes](https://github.com/elalamiimed/dsh-prism-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-prism-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-prism-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Prism Theme Studio: 24 hand-tuned light/dark palettes, six moods, scheme control, custom accents, favorites and a surprise shuffle for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:elalamiimed/dsh-prism-themes
```

**Repo:** [elalamiimed/dsh-prism-themes](https://github.com/elalamiimed/dsh-prism-themes) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/elalamiimed/dsh-prism-themes/blob/HEAD/package.json)

### [dsh-private-background](https://github.com/lubanaishuxue/dsh-private-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-private-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-private-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-private-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DSH 界面设置自定义背景：本地图片、动图（GIF / 动态 WebP / APNG）、视频、渐变或纯色，可调模糊、压暗、取景位置，以及面板 / 对话区 / 输入框不透明度，输入框与代码块可切换液态玻璃质感。默认只作用于工作区，左侧对话栏保持原样。

```sh
dsh plugin --profile web add github:lubanaishuxue/dsh-private-background
```

**Repo:** [lubanaishuxue/dsh-private-background](https://github.com/lubanaishuxue/dsh-private-background) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/lubanaishuxue/dsh-private-background/blob/HEAD/client.js)

### [dsh-protect-eyes-skin](https://github.com/CynicismBoyJYD/dsh-protect-eyes-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-protect-eyes-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-protect-eyes-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-protect-eyes-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH-protect-eyes-skin — an eye-friendly green (豆沙绿护眼) theme for DeepSeek Harness: a full --dsw-* design-token reskin for both light and dark modes that reduces blue-light strain.

```sh
dsh plugin --profile web add github:CynicismBoyJYD/dsh-protect-eyes-skin
```

**Repo:** [CynicismBoyJYD/dsh-protect-eyes-skin](https://github.com/CynicismBoyJYD/dsh-protect-eyes-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/CynicismBoyJYD/dsh-protect-eyes-skin/blob/HEAD/lib/client.js)

### [dsh-qq-skin](https://github.com/kevinnn04/dsh-qq-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-qq-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Old-school QQ chat-frame skin pack for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:kevinnn04/dsh-qq-skin
```

**Repo:** [kevinnn04/dsh-qq-skin](https://github.com/kevinnn04/dsh-qq-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [qq-skin.css#--dsw-tokens](https://github.com/kevinnn04/dsh-qq-skin/blob/HEAD/qq-skin.css)

### [dsh-qq-skin-lispking](https://github.com/lispking/dsh-qq-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq-skin-lispking&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-qq-skin-lispking preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq-skin-lispking&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

QQ 风格皮肤插件 for DeepSeek Harness: overlays a Tencent QQ messenger look on the Web client through the official theme token layer (ctx.theme.overrideTokens).

```sh
dsh plugin --profile web add github:lispking/dsh-qq-skin
```

**Repo:** [lispking/dsh-qq-skin](https://github.com/lispking/dsh-qq-skin) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lispking/dsh-qq-skin/blob/HEAD/package.json)

### [dsh-quasar-theme](https://github.com/WhatCannotBeSaid/dsh-quasar-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-quasar-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-quasar-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-quasar-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

QUASAR — a space-themed skin for DeepSeek Harness: 53 tokens over one removable override layer, no wallpaper, contrast solved against a WCAG budget rather than picked by eye.

```sh
dsh plugin --profile web add github:WhatCannotBeSaid/dsh-quasar-theme
```

**Repo:** [WhatCannotBeSaid/dsh-quasar-theme](https://github.com/WhatCannotBeSaid/dsh-quasar-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/WhatCannotBeSaid/dsh-quasar-theme/blob/HEAD/package.json)

### [dsh-rabbit-skin](https://github.com/drinkMornTea/dsh-rabbit-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rabbit-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-rabbit-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rabbit-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

兔子皮肤：把 DSH 的窗口换成木屋里的白兔，体重五档可调。

```sh
dsh plugin --profile web add github:drinkMornTea/dsh-rabbit-skin
```

**Repo:** [drinkMornTea/dsh-rabbit-skin](https://github.com/drinkMornTea/dsh-rabbit-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/drinkMornTea/dsh-rabbit-skin/blob/HEAD/package.json)

### [dsh-raiden-theme](https://github.com/lengzhanbao/dsh-raiden-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-raiden-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-raiden-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-raiden-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Raiden Inazuma Atelier / 稻妻雷电工房 — violet-gold acrylic DSH Web theme: light conservatory & dark electro stage, Raiden overlays, optional agent preset.

```sh
dsh plugin --profile web add github:lengzhanbao/dsh-raiden-theme
```

**Repo:** [lengzhanbao/dsh-raiden-theme](https://github.com/lengzhanbao/dsh-raiden-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lengzhanbao/dsh-raiden-theme/blob/HEAD/package.json)

### [dsh-retroGPT-skin](https://github.com/YuumaKobayashi/dsh-retroGPT-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-retroGPT-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-retroGPT-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-retroGPT-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

RetroGPT skin for the DSH Web UI: the classic ChatGPT conversation layout (one column for both roles, retro marks, continuous turn bands, paper-plane send), a permanently dark sidebar, light/dark chat surfaces, a customisable own-avatar tile, a top-right theme switch, and a "GPT retro UI" settings page.

```sh
dsh plugin --profile web add github:YuumaKobayashi/dsh-retroGPT-skin
```

**Repo:** [YuumaKobayashi/dsh-retroGPT-skin](https://github.com/YuumaKobayashi/dsh-retroGPT-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/YuumaKobayashi/dsh-retroGPT-skin/blob/HEAD/package.json)

### [dsh-rhine-skin](https://github.com/g2025942049-glitch/dsh-rhine-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhine-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-rhine-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhine-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A terminal skin for the DeepSeek Harness Web GUI, built on the point cloud from the Arknights world page.

```sh
dsh plugin --profile web add github:g2025942049-glitch/dsh-rhine-skin
```

**Repo:** [g2025942049-glitch/dsh-rhine-skin](https://github.com/g2025942049-glitch/dsh-rhine-skin) · **dsh:** 0.1.7-rc.2 · **Proof:** [src/centered-avoid/client.js#--dsw-tokens](https://github.com/g2025942049-glitch/dsh-rhine-skin/blob/HEAD/src/centered-avoid/client.js)

### [dsh-rococo-theme](https://github.com/chenglixue66-dotcom/dsh-rococo-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rococo-theme&scheme=dark"><img src="https://raw.githubusercontent.com/chenglixue66-dotcom/dsh-rococo-theme/HEAD/assets/screenshot-chat.png" width="360" alt="dsh-rococo-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rococo-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

洛可可风主题插件：把 DeepSeek Harness 的界面换成凡尔赛沙龙风格（雾蓝、银蓝与奶白）。A Rococo theme plugin for the DSH Web GUI — misty blue, silver and ivory.

```sh
dsh plugin --profile web add github:chenglixue66-dotcom/dsh-rococo-theme
```

**Repo:** [chenglixue66-dotcom/dsh-rococo-theme](https://github.com/chenglixue66-dotcom/dsh-rococo-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/chenglixue66-dotcom/dsh-rococo-theme/blob/HEAD/lib/client.js)

### [dsh-ronova-theme](https://github.com/iKode423/dsh-ronova-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ronova-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ronova-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ronova-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ronova crimson-and-ash skin for the Harness Web UI

```sh
dsh plugin --profile web add github:iKode423/dsh-ronova-theme
```

**Repo:** [iKode423/dsh-ronova-theme](https://github.com/iKode423/dsh-ronova-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/iKode423/dsh-ronova-theme/blob/HEAD/package.json)

### [dsh-sakura-theme](https://github.com/a1303845406/dsh-sakura-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sakura-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-sakura-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sakura-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sakura Harness brand, icon, font, and Day/Night glass theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:a1303845406/dsh-sakura-theme
```

**Repo:** [a1303845406/dsh-sakura-theme](https://github.com/a1303845406/dsh-sakura-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/a1303845406/dsh-sakura-theme/blob/HEAD/package.json)

### [dsh-sakura-theme-miaoxuex](https://github.com/MiaoxueX/dsh-sakura-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sakura-theme-miaoxuex&scheme=dark"><img src="https://raw.githubusercontent.com/MiaoxueX/dsh-sakura-theme/HEAD/assets/preview.png" width="360" alt="dsh-sakura-theme-miaoxuex preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sakura-theme-miaoxuex&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness（DSH）樱花主题插件：粉樱配色 + 飘落花瓣 + 角落樱花水印。桌面端与 Web 端均生效，DSH 更新不丢失。

```sh
dsh plugin --profile web add github:MiaoxueX/dsh-sakura-theme
```

**Repo:** [MiaoxueX/dsh-sakura-theme](https://github.com/MiaoxueX/dsh-sakura-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [theme.css#--dsw-tokens](https://github.com/MiaoxueX/dsh-sakura-theme/blob/HEAD/theme.css)

### [dsh-sao-theme](https://github.com/EN-linkes/dsh-sao-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sao-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-sao-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sao-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sword Art Online / Aincrad style skin for DeepSeek Harness: holographic cyan system windows, corner brackets, scanline HUD, sharp-cornered HUD language, monospace numerals.

```sh
dsh plugin --profile web add github:EN-linkes/dsh-sao-theme
```

**Repo:** [EN-linkes/dsh-sao-theme](https://github.com/EN-linkes/dsh-sao-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/sao.css#--dsw-tokens](https://github.com/EN-linkes/dsh-sao-theme/blob/HEAD/lib/sao.css)

### [dsh-shadertoy-skin](https://github.com/zdjmrq/dsh-shadertoy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shadertoy-skin&scheme=dark"><img src="https://raw.githubusercontent.com/zdjmrq/dsh-shadertoy-skin/HEAD/docs/verify/readme-demo-poster.jpg" width="360" alt="dsh-shadertoy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shadertoy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Realtime ShaderToy background skin for DeepSeek Harness — a zero-runtime-dependency WebGL2 player, background library and glass UI integration.

```sh
dsh plugin --profile web add github:zdjmrq/dsh-shadertoy-skin
```

**Repo:** [zdjmrq/dsh-shadertoy-skin](https://github.com/zdjmrq/dsh-shadertoy-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/zdjmrq/dsh-shadertoy-skin/blob/HEAD/client.js)

### [dsh-shanqi-theme](https://github.com/moshangzhe/dsh-shanqi-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shanqi-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-shanqi-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shanqi-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「山栖」田园主题：把 DeepSeek Harness 接入真实的山湖昼夜与农人任务联动。

```sh
dsh plugin --profile web add github:moshangzhe/dsh-shanqi-theme
```

**Repo:** [moshangzhe/dsh-shanqi-theme](https://github.com/moshangzhe/dsh-shanqi-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/moshangzhe/dsh-shanqi-theme/blob/HEAD/package.json)

### [dsh-signal-blue-theme](https://github.com/rockyzhz/dsh-signal-blue-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-signal-blue-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-signal-blue-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-signal-blue-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

信号蓝：给 DeepSeek Harness Web 界面的瑞士风配色主题（单一强调色 #1B3BFF，暖白纸底，墨色文字）

```sh
dsh plugin --profile web add github:rockyzhz/dsh-signal-blue-theme
```

**Repo:** [rockyzhz/dsh-signal-blue-theme](https://github.com/rockyzhz/dsh-signal-blue-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/rockyzhz/dsh-signal-blue-theme/blob/HEAD/package.json)

### [dsh-signal-field](https://github.com/Ycet/dsh-signal-field)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-signal-field&scheme=dark"><img src="https://raw.githubusercontent.com/Ycet/dsh-signal-field/HEAD/docs/dark_mode_preview.gif" width="360" alt="dsh-signal-field preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-signal-field&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 动效界面插件：抖动信号场背景、蓝图标题、毛玻璃输入框与 ASCII 鲸鱼动画，可在「设置 → UI 动画」逐项开关。

```sh
dsh plugin --profile web add github:Ycet/dsh-signal-field
```

**Repo:** [Ycet/dsh-signal-field](https://github.com/Ycet/dsh-signal-field) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/Ycet/dsh-signal-field/blob/HEAD/client.js)

### [dsh-silverwolf-theme](https://github.com/qiyuelianfeng/dsh-silverwolf-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-silverwolf-theme&scheme=dark"><img src="https://raw.githubusercontent.com/qiyuelianfeng/dsh-silverwolf-theme/HEAD/meme/hero-silverwolf.png" width="360" alt="dsh-silverwolf-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-silverwolf-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

银狼LV.999（Silver Wolf LV.999，欢愉赛季 SP 形态）主题：银白赛博渐变毛玻璃 UI + 侧边栏可编辑的人格设定 + 背景图 / 长期记忆 / 世界书管理 \| A Silver Wolf LV.999 (Honkai: Star Rail) theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:qiyuelianfeng/dsh-silverwolf-theme
```

**Repo:** [qiyuelianfeng/dsh-silverwolf-theme](https://github.com/qiyuelianfeng/dsh-silverwolf-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/qiyuelianfeng/dsh-silverwolf-theme/blob/HEAD/lib/client.js)

### [dsh-skin](https://github.com/KinGao294/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin switcher and custom wallpaper for dsh: curated --dsw-alias-* palettes with opacity and blur, persisted per browser.

```sh
dsh plugin --profile web add github:KinGao294/dsh-skin
```

**Repo:** [KinGao294/dsh-skin](https://github.com/KinGao294/dsh-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/KinGao294/dsh-skin/blob/HEAD/package.json)

### [dsh-skin-abyssal](https://github.com/tenebris173/dsh-skin-abyssal)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-abyssal&scheme=dark"><img src="https://raw.githubusercontent.com/tenebris173/dsh-skin-abyssal/HEAD/preview/abyssal-matrix.png" width="360" alt="dsh-skin-abyssal preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-abyssal&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「深渊」—— 深海底玻璃拟态皮肤：单一生物荧光光源 + 发丝线分层，可在设置里切换底色 / 强调色 / 圆角密度 / 极光强度。

```sh
dsh plugin --profile web add github:tenebris173/dsh-skin-abyssal
```

**Repo:** [tenebris173/dsh-skin-abyssal](https://github.com/tenebris173/dsh-skin-abyssal) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/tenebris173/dsh-skin-abyssal/blob/HEAD/lib/client.js)

### [dsh-skin-asuka-p01](https://github.com/yq1930/dsh-skin-asuka-p01)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-asuka-p01&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-asuka-p01 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-asuka-p01&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

明日香绯色天际：精绘双立绘与城市穹顶，DeepSeek Harness 桌面皮肤

```sh
dsh plugin --profile web add github:yq1930/dsh-skin-asuka-p01
```

**Repo:** [yq1930/dsh-skin-asuka-p01](https://github.com/yq1930/dsh-skin-asuka-p01) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/yq1930/dsh-skin-asuka-p01/blob/HEAD/package.json)

### [dsh-skin-aurora](https://github.com/Canye-zdm/dsh-skin-aurora)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-aurora&scheme=dark"><img src="https://raw.githubusercontent.com/Canye-zdm/dsh-skin-aurora/HEAD/preview-dark.png" width="360" alt="dsh-skin-aurora preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-aurora&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aurora skin for the dsh web GUI - minimal, high-end dark UI with a single cyan accent

```sh
dsh plugin --profile web add github:Canye-zdm/dsh-skin-aurora
```

**Repo:** [Canye-zdm/dsh-skin-aurora](https://github.com/Canye-zdm/dsh-skin-aurora) · **dsh:** 0.2.0-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/Canye-zdm/dsh-skin-aurora/blob/HEAD/client.js)

### [dsh-skin-avan0203](https://github.com/Avan0203/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-avan0203&scheme=dark"><img src="https://raw.githubusercontent.com/Avan0203/dsh-skin/HEAD/assets/screenshot-1.jpg" width="360" alt="dsh-skin-avan0203 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-avan0203&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper skin for the DeepSeek Harness UI: image URLs, local files, and Wallpaper Engine libraries, with opacity, blur, slideshow, random order and shortcuts.

```sh
dsh plugin --profile web add github:Avan0203/dsh-skin
```

**Repo:** [Avan0203/dsh-skin](https://github.com/Avan0203/dsh-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/Avan0203/dsh-skin/blob/HEAD/client.js)

### [dsh-skin-bd2-yustia](https://github.com/JacoboJin/dsh-skin-bd2-yustia)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bd2-yustia&scheme=dark"><img src="https://raw.githubusercontent.com/JacoboJin/dsh-skin-bd2-yustia/HEAD/preview/dark.png" width="360" alt="dsh-skin-bd2-yustia preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bd2-yustia&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

棕色尘埃2 · 悠丝缇亚 — 象牙白与圣金辉映的圣剑骑士（昼夜双模式）

```sh
dsh plugin --profile web add github:JacoboJin/dsh-skin-bd2-yustia
```

**Repo:** [JacoboJin/dsh-skin-bd2-yustia](https://github.com/JacoboJin/dsh-skin-bd2-yustia) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/JacoboJin/dsh-skin-bd2-yustia/blob/HEAD/client.js)

### [dsh-skin-bigm4ngo](https://github.com/bigm4ngo/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bigm4ngo&scheme=dark"><img src="https://raw.githubusercontent.com/bigm4ngo/dsh-skin/HEAD/screenshots/applied.png" width="360" alt="dsh-skin-bigm4ngo preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bigm4ngo&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Folder-based skins for DeepSeek Harness Web: image/video backgrounds, token colours, logo, ambient audio.

```sh
dsh plugin --profile web add github:bigm4ngo/dsh-skin
```

**Repo:** [bigm4ngo/dsh-skin](https://github.com/bigm4ngo/dsh-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/bigm4ngo/dsh-skin/blob/HEAD/lib/client.js)

### [dsh-skin-bubu](https://github.com/ruirui0701/dsh-skin-bubu)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bubu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-bubu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-bubu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

布布主题 · 可爱小熊 Bubu 液态玻璃皮肤：自定义背景 / 主题色 / 浅深色，支持上传壁纸。DeepSeek Harness 插件。

```sh
dsh plugin --profile web add github:ruirui0701/dsh-skin-bubu
```

**Repo:** [ruirui0701/dsh-skin-bubu](https://github.com/ruirui0701/dsh-skin-bubu) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ruirui0701/dsh-skin-bubu/blob/HEAD/package.json)

### [dsh-skin-c137-virus](https://github.com/llong12lll-ux/dsh-skin-c137-virus)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-c137-virus&scheme=dark"><img src="https://raw.githubusercontent.com/llong12lll-ux/dsh-skin-c137-virus/HEAD/preview/dark.webp" width="360" alt="dsh-skin-c137-virus preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-c137-virus&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

C-137 Virus — neon-green deep-space DSH skin with dual character art and a 9-slice composer frame.

```sh
dsh plugin --profile web add github:llong12lll-ux/dsh-skin-c137-virus
```

**Repo:** [llong12lll-ux/dsh-skin-c137-virus](https://github.com/llong12lll-ux/dsh-skin-c137-virus) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/llong12lll-ux/dsh-skin-c137-virus/blob/HEAD/lib/client.js)

### [dsh-skin-chengzi](https://github.com/jer67107-cyber/dsh-skin-chengzi)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-chengzi&scheme=dark"><img src="https://raw.githubusercontent.com/jer67107-cyber/dsh-skin-chengzi/HEAD/preview/dark.png" width="360" alt="dsh-skin-chengzi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-chengzi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

橙子 · 深海蓝调 — DSH Web 皮肤中心皮肤（纯资产目录）

```sh
dsh plugin --profile web add github:jer67107-cyber/dsh-skin-chengzi
```

**Repo:** [jer67107-cyber/dsh-skin-chengzi](https://github.com/jer67107-cyber/dsh-skin-chengzi) · **dsh:** 0.1.0-rc.8 · **Proof:** [skin.css#--dsw-tokens](https://github.com/jer67107-cyber/dsh-skin-chengzi/blob/HEAD/skin.css)

### [dsh-skin-claude-code](https://github.com/lucasx001/dsh-skin-claude-code)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-claude-code&scheme=dark"><img src="https://raw.githubusercontent.com/LucasN0820/dsh-skin-claude-code/main/docs/screenshots/skin-dark.png" width="360" alt="dsh-skin-claude-code preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-claude-code&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Code-inspired token skin: warm charcoal and cream surfaces with a terracotta accent.

```sh
dsh plugin --profile web add github:lucasx001/dsh-skin-claude-code
```

**Repo:** [lucasx001/dsh-skin-claude-code](https://github.com/lucasx001/dsh-skin-claude-code) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lucasx001/dsh-skin-claude-code/blob/HEAD/package.json)

### [dsh-skin-claude-code-le-soleil](https://github.com/le-soleil-se-couche/dsh-skin-claude-code)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-claude-code-le-soleil&scheme=dark"><img src="https://raw.githubusercontent.com/le-soleil-se-couche/dsh-skin-claude-code/HEAD/preview/dark.png" width="360" alt="dsh-skin-claude-code-le-soleil preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-claude-code-le-soleil&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Claude Code-style Web skin: Source Han Serif UI, SF Mono, terracotta cream and ink palette.

```sh
dsh plugin --profile web add github:le-soleil-se-couche/dsh-skin-claude-code
```

**Repo:** [le-soleil-se-couche/dsh-skin-claude-code](https://github.com/le-soleil-se-couche/dsh-skin-claude-code) · **License:** BSD-3-Clause · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/claude-code.module.css#--dsw-tokens](https://github.com/le-soleil-se-couche/dsh-skin-claude-code/blob/HEAD/src/client/claude-code.module.css)

### [dsh-skin-crt](https://github.com/lemonhall/dsh-skin-crt)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-crt&scheme=dark"><img src="https://raw.githubusercontent.com/lemonhall/dsh-skin-crt/HEAD/skins/crt-phosphor/preview/dark.jpg" width="360" alt="dsh-skin-crt preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-crt&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

磷光 CRT —— DSH Web GUI 皮肤：P1 磷光绿、点阵中文字体、扫描线与余晖辉光

```sh
dsh plugin --profile web add github:lemonhall/dsh-skin-crt
```

**Repo:** [lemonhall/dsh-skin-crt](https://github.com/lemonhall/dsh-skin-crt) · **dsh:** 0.2.0-rc.2 · **Proof:** [skins/crt-phosphor/skin.css#--dsw-tokens](https://github.com/lemonhall/dsh-skin-crt/blob/HEAD/skins/crt-phosphor/skin.css)

### [dsh-skin-dark-gold](https://github.com/fengguang10086/dsh-skin-dark-gold)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-dark-gold&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-dark-gold preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-dark-gold&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dark-gold particle skin for the DeepSeek Harness Web GUI: 暗金背景 + 漂浮金色粒子 + 暖白黄文字

```sh
dsh plugin --profile web add github:fengguang10086/dsh-skin-dark-gold
```

**Repo:** [fengguang10086/dsh-skin-dark-gold](https://github.com/fengguang10086/dsh-skin-dark-gold) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/fengguang10086/dsh-skin-dark-gold/blob/HEAD/lib/client.js)

### [dsh-skin-deep-space-command-bridge](https://github.com/yunxiang1218/dsh-skin-deep-space-command-bridge)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-deep-space-command-bridge&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-deep-space-command-bridge preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-deep-space-command-bridge&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep Space Command Bridge — independent cockpit theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:yunxiang1218/dsh-skin-deep-space-command-bridge
```

**Repo:** [yunxiang1218/dsh-skin-deep-space-command-bridge](https://github.com/yunxiang1218/dsh-skin-deep-space-command-bridge) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yunxiang1218/dsh-skin-deep-space-command-bridge/blob/HEAD/package.json)

### [dsh-skin-diablo-dark](https://github.com/dengxuhui/dsh-skin-diablo-dark)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-diablo-dark&scheme=dark"><img src="https://raw.githubusercontent.com/dengxuhui/dsh-skin-diablo-dark/HEAD/preview/dark.png" width="360" alt="dsh-skin-diablo-dark preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-diablo-dark&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Diablo dark-gothic --dsw-* token skin (暗黑·熔火) for the dsh Web GUI.

```sh
dsh plugin --profile web add github:dengxuhui/dsh-skin-diablo-dark
```

**Repo:** [dengxuhui/dsh-skin-diablo-dark](https://github.com/dengxuhui/dsh-skin-diablo-dark) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/diablo-dark.module.css#--dsw-tokens](https://github.com/dengxuhui/dsh-skin-diablo-dark/blob/HEAD/src/client/diablo-dark.module.css)

### [dsh-skin-equation-sea](https://github.com/Chenjiangwen/dsh-skin-equation-sea)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-equation-sea&scheme=dark"><img src="https://raw.githubusercontent.com/Chenjiangwen/dsh-skin-equation-sea/HEAD/preview/dark.jpg" width="360" alt="dsh-skin-equation-sea preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-equation-sea&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《方程星海 Equation Sea》— DSH Web GUI 透明主题皮肤：黑洞吸积盘 + 公式星流，暗色黑玻璃 / 亮色羊皮卷

```sh
dsh plugin --profile web add github:Chenjiangwen/dsh-skin-equation-sea
```

**Repo:** [Chenjiangwen/dsh-skin-equation-sea](https://github.com/Chenjiangwen/dsh-skin-equation-sea) · **dsh:** 0.2.1-rc.5 · **Proof:** [skin.css#--dsw-tokens](https://github.com/Chenjiangwen/dsh-skin-equation-sea/blob/HEAD/skin.css)

### [dsh-skin-gadgets](https://github.com/Highjobop/dsh-gadgets/tree/HEAD/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-gadgets&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-gadgets preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-gadgets&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance skin for the Web GUI: 15 light/dark presets, font scaling, and 13 color roles persisted in localStorage.

```sh
dsh plugin --profile web add github:Highjobop/dsh-gadgets
```

**Repo:** [Highjobop/dsh-gadgets](https://github.com/Highjobop/dsh-gadgets/tree/HEAD/dsh-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [dsh-skin/package.json#dsh.bundle](https://github.com/Highjobop/dsh-gadgets/blob/HEAD/dsh-skin/package.json)

### [dsh-skin-galaxy](https://github.com/haoranx98/dsh-skin-galaxy)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-galaxy&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-galaxy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-galaxy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

星河 · A procedural WebGPU Milky Way skin for DeepSeek Harness

```sh
dsh plugin --profile web add github:haoranx98/dsh-skin-galaxy
```

**Repo:** [haoranx98/dsh-skin-galaxy](https://github.com/haoranx98/dsh-skin-galaxy) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/haoranx98/dsh-skin-galaxy/blob/HEAD/package.json)

### [dsh-skin-haerin](https://github.com/as05104evergone-star/dsh-skin-haerin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-haerin&scheme=dark"><img src="https://raw.githubusercontent.com/as05104evergone-star/dsh-skin-haerin/HEAD/screenshots/day.jpg" width="360" alt="dsh-skin-haerin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-haerin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

海粼 Haerin · DSH Skin — light/dark skin for DeepSeek Harness: frosted glass, 8-bit pixel wallpaper, switchable in-app.

```sh
dsh plugin --profile web add github:as05104evergone-star/dsh-skin-haerin
```

**Repo:** [as05104evergone-star/dsh-skin-haerin](https://github.com/as05104evergone-star/dsh-skin-haerin) · **dsh:** 0.1.7-rc.2 · **Proof:** [haerin-skin/haerin.css#--dsw-tokens](https://github.com/as05104evergone-star/dsh-skin-haerin/blob/HEAD/haerin-skin/haerin.css)

### [dsh-skin-im2005](https://github.com/YE-ZINAN/dsh-skin-im2005)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-im2005&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-im2005 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-im2005&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

IM2005 - a 2005-era instant-messenger look for DeepSeek Harness (unofficial, original artwork only).

```sh
dsh plugin --profile web add github:YE-ZINAN/dsh-skin-im2005
```

**Repo:** [YE-ZINAN/dsh-skin-im2005](https://github.com/YE-ZINAN/dsh-skin-im2005) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/YE-ZINAN/dsh-skin-im2005/blob/HEAD/client.js)

### [dsh-skin-kaivenw](https://github.com/kaivenw/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kaivenw&scheme=dark"><img src="https://raw.githubusercontent.com/kaivenw/dsh-skin/HEAD/docs/screenshots/full.png" width="360" alt="dsh-skin-kaivenw preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kaivenw&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 换肤：用静态图 / 动图 / 视频 / 渐变作为 GUI 全局背景皮肤，支持透明度、模糊、玻璃、透明体与素材市场。

```sh
dsh plugin --profile web add github:kaivenw/dsh-skin
```

**Repo:** [kaivenw/dsh-skin](https://github.com/kaivenw/dsh-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/kaivenw/dsh-skin/blob/HEAD/client.js)

### [dsh-skin-kawaii2000](https://github.com/shunkwon/dsh-skin-kawaii2000)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kawaii2000&scheme=dark"><img src="https://raw.githubusercontent.com/shunkwon/dsh-skin-kawaii2000/HEAD/screenshots/dark.jpg" width="360" alt="dsh-skin-kawaii2000 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kawaii2000&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Kawaii 2000s --dsw-* token skin: candy pink and baby blue for the dsh Web UI.

```sh
dsh plugin --profile web add github:shunkwon/dsh-skin-kawaii2000
```

**Repo:** [shunkwon/dsh-skin-kawaii2000](https://github.com/shunkwon/dsh-skin-kawaii2000) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/shunkwon/dsh-skin-kawaii2000/blob/HEAD/package.json)

### [dsh-skin-keymark](https://github.com/Wizoiz/dsh-skin-keymark)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-keymark&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-keymark preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-keymark&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 皮肤：静态/视频/生成式渐变壁纸 + 构图缩放平移 + 全窗铺开（侧栏与所有面板一起透出皮肤）+ 分部位透明度 + 纯字体颜色标注（只写 color，不产生任何方框）

```sh
dsh plugin --profile web add github:Wizoiz/dsh-skin-keymark
```

**Repo:** [Wizoiz/dsh-skin-keymark](https://github.com/Wizoiz/dsh-skin-keymark) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Wizoiz/dsh-skin-keymark/blob/HEAD/package.json)

### [dsh-skin-lab](https://github.com/soarGuo/dsh-skin-lab)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lab&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-lab preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lab&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin Lab for the DSH Web GUI: official token browser, live try-on (theme override layers), theme freeze, spectrum presets with SVG backdrops and custom backdrop upload for skin authors. Everything is a plugin.

```sh
dsh plugin --profile web add github:soarGuo/dsh-skin-lab
```

**Repo:** [soarGuo/dsh-skin-lab](https://github.com/soarGuo/dsh-skin-lab) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/soarGuo/dsh-skin-lab/blob/HEAD/package.json)

### [dsh-skin-lab-jeweis](https://github.com/jeweis/dsh-skin-lab)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lab-jeweis&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-lab-jeweis preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lab-jeweis&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Themes for DeepSeek Harness: palette x background artwork x structural elements, applied through one ctx.theme.overrideTokens layer.

```sh
dsh plugin --profile web add github:jeweis/dsh-skin-lab
```

**Repo:** [jeweis/dsh-skin-lab](https://github.com/jeweis/dsh-skin-lab) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/jeweis/dsh-skin-lab/blob/HEAD/package.json)

### [dsh-skin-lantern](https://github.com/jwdxb9/dsh-skin-lantern)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lantern&scheme=dark"><img src="https://raw.githubusercontent.com/jwdxb9/dsh-skin-lantern/HEAD/docs/hero.png" width="360" alt="dsh-skin-lantern preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lantern&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Lantern Glass: a photo-wallpaper skin for DeepSeek Harness, with warm paper chrome and the artwork shining through the conversation.

```sh
dsh plugin --profile web add github:jwdxb9/dsh-skin-lantern
```

**Repo:** [jwdxb9/dsh-skin-lantern](https://github.com/jwdxb9/dsh-skin-lantern) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/skin.css#--dsw-tokens](https://github.com/jwdxb9/dsh-skin-lantern/blob/HEAD/src/skin.css)

### [dsh-skin-liquid-glass](https://github.com/liushuchang-2012/dsh-skin-liquid-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-liquid-glass&scheme=dark"><img src="https://raw.githubusercontent.com/liushuchang-2012/dsh-skin-liquid-glass/HEAD/preview/dark.jpg" width="360" alt="dsh-skin-liquid-glass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-liquid-glass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

iOS 26 Liquid Glass skin for the DeepSeek Harness Web UI — one sheet of frosted glass over a pastel mesh wallpaper, system blue as the only accent, light and dark palettes both checked for AA text contrast. Ships as a DSH client plugin with no host-side behaviour and no dependency.

```sh
dsh plugin --profile web add github:liushuchang-2012/dsh-skin-liquid-glass
```

**Repo:** [liushuchang-2012/dsh-skin-liquid-glass](https://github.com/liushuchang-2012/dsh-skin-liquid-glass) · **dsh:** 0.2.0-rc.2 · **Proof:** [skin.css#--dsw-tokens](https://github.com/liushuchang-2012/dsh-skin-liquid-glass/blob/HEAD/skin.css)

### [dsh-skin-live](https://github.com/kimo-si/dsh-skin-live)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-live&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-live preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-live&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 全局皮肤：PNG/JPG/WebP/GIF 与 MP4/WebM 自定义背景，铺满全局并支持面板不透明度调节

```sh
dsh plugin --profile web add github:kimo-si/dsh-skin-live
```

**Repo:** [kimo-si/dsh-skin-live](https://github.com/kimo-si/dsh-skin-live) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kimo-si/dsh-skin-live/blob/HEAD/package.json)

### [dsh-skin-lucy](https://github.com/lemonhall/dsh-skin-lucy)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lucy&scheme=dark"><img src="https://raw.githubusercontent.com/lemonhall/dsh-skin-lucy/HEAD/skins/lucy-nightsignal/preview/dark.jpg" width="360" alt="dsh-skin-lucy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-lucy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A cyberpunk fan skin for the DeepSeek Harness web GUI. Light theme: a blue-hour megacity rooftop above the clouds. Dark theme: a neon night skyline in rain haze. Two matted portraits of a silver-bob netrunner stand flush against the left and right edges of the input card and follow both side drawers automatically.

```sh
dsh plugin --profile web add github:lemonhall/dsh-skin-lucy
```

**Repo:** [lemonhall/dsh-skin-lucy](https://github.com/lemonhall/dsh-skin-lucy) · **dsh:** 0.2.0-rc.2 · **Proof:** [skins/lucy-nightsignal/skin.css#--dsw-tokens](https://github.com/lemonhall/dsh-skin-lucy/blob/HEAD/skins/lucy-nightsignal/skin.css)

### [dsh-skin-magiclab](https://github.com/magiceric/dsh-skin-magiclab)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-magiclab&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-magiclab preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-magiclab&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Five switchable interface skins for DeepSeek Harness, each with its own animated boot sequence and sound design.

```sh
dsh plugin --profile web add github:magiceric/dsh-skin-magiclab
```

**Repo:** [magiceric/dsh-skin-magiclab](https://github.com/magiceric/dsh-skin-magiclab) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/magiceric/dsh-skin-magiclab/blob/HEAD/package.json)

### [dsh-skin-maid-atelier-kanade](https://github.com/XuHe896/dsh-skin-maid-atelier-kanade)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-maid-atelier-kanade&scheme=dark"><img src="https://raw.githubusercontent.com/XuHe896/dsh-skin-maid-atelier-kanade/HEAD/preview/dark.jpg" width="360" alt="dsh-skin-maid-atelier-kanade preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-maid-atelier-kanade&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web GUI 皮肤：深海女仆工坊（maid-atelier）改版，对话区背景替换为立华奏。基于 Small-tailqwq 的原作，CC BY-NC-SA 4.0。

```sh
dsh plugin --profile web add github:XuHe896/dsh-skin-maid-atelier-kanade
```

**Repo:** [XuHe896/dsh-skin-maid-atelier-kanade](https://github.com/XuHe896/dsh-skin-maid-atelier-kanade) · **dsh:** 0.1.1-rc.2 · **Proof:** [patches.css#--dsw-tokens](https://github.com/XuHe896/dsh-skin-maid-atelier-kanade/blob/HEAD/patches.css)

### [dsh-skin-master](https://github.com/Lzhimie/dsh-skin-master)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-master&scheme=dark"><img src="https://raw.githubusercontent.com/Lzhimie/dsh-skin-master/HEAD/docs/screenshot.jpg" width="360" alt="dsh-skin-master preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-master&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 皮肤大师：主题壁纸/自定义皮肤插件 —— 全局背景图片/视频、毛玻璃、输入框背景、弹出框毛玻璃、滤镜、AI 回复文本与消息气泡颜色

```sh
dsh plugin --profile web add github:Lzhimie/dsh-skin-master
```

**Repo:** [Lzhimie/dsh-skin-master](https://github.com/Lzhimie/dsh-skin-master) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Lzhimie/dsh-skin-master/blob/HEAD/lib/client.js)

### [dsh-skin-nazuna](https://github.com/yangcanbin31-coder/dsh-skin-nazuna)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nazuna&scheme=dark"><img src="https://raw.githubusercontent.com/yangcanbin31-coder/dsh-skin-nazuna/HEAD/preview/dark.png" width="360" alt="dsh-skin-nazuna preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nazuna&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

NAZUNA skin for the dsh web GUI: a midnight-city theme inspired by Call of the Night — moonlit deep-blue night, soft violet moonlight, and quiet city-glow accents

```sh
dsh plugin --profile web add github:yangcanbin31-coder/dsh-skin-nazuna
```

**Repo:** [yangcanbin31-coder/dsh-skin-nazuna](https://github.com/yangcanbin31-coder/dsh-skin-nazuna) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/nazuna.module.css#--dsw-tokens](https://github.com/yangcanbin31-coder/dsh-skin-nazuna/blob/HEAD/src/client/nazuna.module.css)

### [dsh-skin-nier-automata](https://github.com/SunRayan/dsh-skin-nier-automata)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nier-automata&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-nier-automata preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nier-automata&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A NieR-inspired theme for DeepSeek Harness — cool graphite palette, ice-white type, a pure-CSS ruined skyline with drifting ash, CRT scanlines, and a boot sequence. Ships no third-party artwork: both wallpaper slots take your own images and keep them in localStorage. · 尼尔风格主题皮肤（不含任何游戏素材）

```sh
dsh plugin --profile web add github:SunRayan/dsh-skin-nier-automata
```

**Repo:** [SunRayan/dsh-skin-nier-automata](https://github.com/SunRayan/dsh-skin-nier-automata) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SunRayan/dsh-skin-nier-automata/blob/HEAD/package.json)

### [dsh-skin-orca-aquarium](https://github.com/elyoncatnecoe/dsh-skin-orca-aquarium)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-orca-aquarium&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-orca-aquarium preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-orca-aquarium&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Renders the orca-aquarium three.js scene as a click-through ambient layer across the Harness Web GUI.

```sh
dsh plugin --profile web add github:elyoncatnecoe/dsh-skin-orca-aquarium
```

**Repo:** [elyoncatnecoe/dsh-skin-orca-aquarium](https://github.com/elyoncatnecoe/dsh-skin-orca-aquarium) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/elyoncatnecoe/dsh-skin-orca-aquarium/blob/HEAD/package.json)

### [dsh-skin-pack](https://github.com/uckkk/dsh-skin-pack)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-pack preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 皮肤合集：苹果风 / 赛博朋克 / 魔兽世界 / 极光 / 暗黑金 / 樱花 / 复古终端 / 深空 共 8 套皮肤，一键切换。8 skins for DeepSeek Harness web UI — Apple, Cyberpunk, Warcraft, Aurora, Black Gold, Sakura, Retro Terminal, Deep Space.

```sh
dsh plugin --profile web add github:uckkk/dsh-skin-pack
```

**Repo:** [uckkk/dsh-skin-pack](https://github.com/uckkk/dsh-skin-pack) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/uckkk/dsh-skin-pack/blob/HEAD/package.json)

### [dsh-skin-pack-yxnas](https://github.com/YX-NAS/dsh-skin-pack)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack-yxnas&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-pack-yxnas preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack-yxnas&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 综合皮肤插件：5 套主题家族（含 QQ2008/Cyberpunk）+ 强调色 + 壁纸 + 分区背景 + 动效，全部走官方 --dsw-* token 与 ThemeRuntime 机制

```sh
dsh plugin --profile web add github:YX-NAS/dsh-skin-pack
```

**Repo:** [YX-NAS/dsh-skin-pack](https://github.com/YX-NAS/dsh-skin-pack) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/YX-NAS/dsh-skin-pack/blob/HEAD/package.json)

### [dsh-skin-pixel-anime](https://github.com/longgege-cd/dsh-skin-pixel-anime)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pixel-anime&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-pixel-anime preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pixel-anime&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pixel dynamic starfield theme for DeepSeek Harness: five palettes, four layered text schemes, five pixel fonts (one covering simplified Chinese), corner presets, a rotating pixel starfield with meteors, and a pixel clock — all configurable from its settings tab.

```sh
dsh plugin --profile web add github:longgege-cd/dsh-skin-pixel-anime
```

**Repo:** [longgege-cd/dsh-skin-pixel-anime](https://github.com/longgege-cd/dsh-skin-pixel-anime) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/longgege-cd/dsh-skin-pixel-anime/blob/HEAD/package.json)

### [dsh-skin-platform](https://github.com/mhdfy1988/dsh-skin-platform/tree/HEAD/packages/runtime)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-platform&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-platform preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-platform&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Independent multi-package skin platform for DeepSeek Harness

```sh
dsh plugin --profile web add github:mhdfy1988/dsh-skin-platform
```

**Repo:** [mhdfy1988/dsh-skin-platform](https://github.com/mhdfy1988/dsh-skin-platform/tree/HEAD/packages/runtime) · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/runtime/package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/mhdfy1988/dsh-skin-platform/blob/HEAD/packages/runtime/package.json)

### [dsh-skin-plugin](https://github.com/ylqit/dsh-skin-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-plugin&scheme=dark"><img src="https://raw.githubusercontent.com/ylqit/dsh-skin-plugin/master/themes/pikachu/assets/backdrop-light.webp" width="360" alt="dsh-skin-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Synchronized component skins and a visual theme studio for the Web UI, with bundled palettes such as Pikachu, Bulbasaur, and Squirtle.

```sh
dsh plugin --profile web add github:ylqit/dsh-skin-plugin
```

**Repo:** [ylqit/dsh-skin-plugin](https://github.com/ylqit/dsh-skin-plugin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ylqit/dsh-skin-plugin/blob/HEAD/package.json)

### [dsh-skin-prts-tenebris](https://github.com/tenebris173/dsh-skin-prts)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-prts-tenebris&scheme=dark"><img src="https://raw.githubusercontent.com/tenebris173/dsh-skin-prts/HEAD/preview/prts-matrix.png" width="360" alt="dsh-skin-prts-tenebris preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-prts-tenebris&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「PRTS」—— 罗德岛终端风格皮肤：直角切角 + 黑色发丝线 + 黄黑警示条 + 四角登记标记；亮/暗两套底可跟随应用主题。

```sh
dsh plugin --profile web add github:tenebris173/dsh-skin-prts
```

**Repo:** [tenebris173/dsh-skin-prts](https://github.com/tenebris173/dsh-skin-prts) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/tenebris173/dsh-skin-prts/blob/HEAD/lib/client.js)

### [dsh-skin-sakura](https://github.com/leo-aba/dsh-skins/tree/HEAD/skins/sakura)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-sakura&scheme=dark"><img src="https://raw.githubusercontent.com/leo-aba/dsh-skins/HEAD/imgs/RemielleDan.png" width="360" alt="dsh-skin-sakura preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-sakura&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sakura cherry-blossom skin: a warm pink palette pair plus a picker row in Settings.

```sh
dsh plugin --profile web add github:leo-aba/dsh-skins
```

**Repo:** [leo-aba/dsh-skins](https://github.com/leo-aba/dsh-skins/tree/HEAD/skins/sakura) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [skins/sakura/package.json#dsh.client](https://github.com/leo-aba/dsh-skins/blob/HEAD/skins/sakura/package.json)

### [dsh-skin-sakura-street](https://github.com/SereneJi/dsh-skin-sakura-street)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-sakura-street&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-sakura-street preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-sakura-street&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH skin · 樱花坂道 (sakura-street) — Kato Megumi sakura-street illustration, rose-glass panels, day/night backdrops

```sh
dsh plugin --profile web add github:SereneJi/dsh-skin-sakura-street
```

**Repo:** [SereneJi/dsh-skin-sakura-street](https://github.com/SereneJi/dsh-skin-sakura-street) · **dsh:** 0.2.0-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-skin-silver-wolf-topic](https://github.com/proglop/dsh-skin-silver-wolf-topic)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-silver-wolf-topic&scheme=dark"><img src="https://raw.githubusercontent.com/proglop/dsh-skin-silver-wolf-topic/HEAD/preview/dark.png" width="360" alt="dsh-skin-silver-wolf-topic preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-silver-wolf-topic&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Silver Wolf // Pixel Intrusion — a dark-only, blue-violet pixel skin for the DSH desktop GUI.

```sh
dsh plugin --profile web add github:proglop/dsh-skin-silver-wolf-topic
```

**Repo:** [proglop/dsh-skin-silver-wolf-topic](https://github.com/proglop/dsh-skin-silver-wolf-topic) · **dsh:** 0.2.1-rc.2 · **Proof:** [skin.css#--dsw-tokens](https://github.com/proglop/dsh-skin-silver-wolf-topic/blob/HEAD/skin.css)

### [dsh-skin-strata](https://github.com/tenebris173/dsh-skin-strata)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-strata&scheme=dark"><img src="https://raw.githubusercontent.com/tenebris173/dsh-skin-strata/HEAD/preview/strata-matrix.png" width="360" alt="dsh-skin-strata preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-strata&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「STRATA」—— 罗德岛终端风格皮肤：直角切角 + 黑色发丝线 + 黄黑警示条 + 四角登记标记；亮/暗两套底可跟随应用主题。

```sh
dsh plugin --profile web add github:tenebris173/dsh-skin-strata
```

**Repo:** [tenebris173/dsh-skin-strata](https://github.com/tenebris173/dsh-skin-strata) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/tenebris173/dsh-skin-strata/blob/HEAD/lib/client.js)

### [dsh-skin-studio](https://github.com/Yugitan/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio&scheme=dark"><img src="https://raw.githubusercontent.com/Yugitan/dsh-skin/main/screenshots/preview.png" width="360" alt="dsh-skin-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skinning plugin for the dsh Web UI: gradient presets, image wallpapers, translucency, and accent colors, persisted in user settings.

```sh
dsh plugin --profile web add github:Yugitan/dsh-skin
```

**Repo:** [Yugitan/dsh-skin](https://github.com/Yugitan/dsh-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/Yugitan/dsh-skin/blob/HEAD/package.json)

### [dsh-skin-studio-leemanch](https://github.com/LeemanCheung/dsh-skin-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-leemanch&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-studio-leemanch preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-leemanch&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A local token-safe DSH theme generator, editor, auditor, and exporter

```sh
dsh plugin --profile web add github:LeemanCheung/dsh-skin-studio
```

**Repo:** [LeemanCheung/dsh-skin-studio](https://github.com/LeemanCheung/dsh-skin-studio) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/LeemanCheung/dsh-skin-studio/blob/HEAD/package.json)

### [dsh-skin-studio-realmisa](https://github.com/realMisakaMikoto/dsh-skin-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-realmisa&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-studio-realmisa preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-realmisa&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Create, manage, and share portable DeepSeek Harness skins.

```sh
dsh plugin --profile web add github:realMisakaMikoto/dsh-skin-studio
```

**Repo:** [realMisakaMikoto/dsh-skin-studio](https://github.com/realMisakaMikoto/dsh-skin-studio) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/realMisakaMikoto/dsh-skin-studio/blob/HEAD/package.json)

### [dsh-skin-studio-wsj06061](https://github.com/wsj060618/dsh-skin-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-wsj06061&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-studio-wsj06061 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-wsj06061&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness enhancement plugin: a custom background image with a frosted-glass scrim (backdrop blur), leaving the original theme untouched.

```sh
dsh plugin --profile web add github:wsj060618/dsh-skin-studio
```

**Repo:** [wsj060618/dsh-skin-studio](https://github.com/wsj060618/dsh-skin-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/wsj060618/dsh-skin-studio/blob/HEAD/lib/client.js)

### [dsh-skin-swiss-typographic](https://github.com/0xmrxp/dsh-skin-swiss-typographic)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-swiss-typographic&scheme=dark"><img src="https://raw.githubusercontent.com/0xmrxp/dsh-skin-swiss-typographic/HEAD/assets/preview-poster.png" width="360" alt="dsh-skin-swiss-typographic preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-swiss-typographic&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Swiss Typographic — International Typographic Style skin for the DeepSeek Harness Web GUI (skin-center v2, CSS-only)

```sh
dsh plugin --profile web add github:0xmrxp/dsh-skin-swiss-typographic
```

**Repo:** [0xmrxp/dsh-skin-swiss-typographic](https://github.com/0xmrxp/dsh-skin-swiss-typographic) · **dsh:** 0.2.2-rc.1 · **Proof:** [skins/swiss-typographic/skin.css#--dsw-tokens](https://github.com/0xmrxp/dsh-skin-swiss-typographic/blob/HEAD/skins/swiss-typographic/skin.css)

### [dsh-skin-switcher](https://github.com/zhtx2024/dsh-skin-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-switcher preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Settings-page skin switcher that lists installed skins and applies one with a click.

```sh
dsh plugin --profile web add github:zhtx2024/dsh-skin-switcher
```

**Repo:** [zhtx2024/dsh-skin-switcher](https://github.com/zhtx2024/dsh-skin-switcher) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/zhtx2024/dsh-skin-switcher/blob/HEAD/package.json)

### [dsh-skin-switcher-bxcq](https://github.com/BXCQ/dsh-skin-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-bxcq&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-switcher-bxcq preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-bxcq&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A left-sidebar panel that switches the whole Harness interface between eleven visual styles — five classic skins including pixel-art, the early-QQ retro skin, five gradient skins; the gradient skins also paint the right dock and floating document windows so a translucent page base cannot show text through them.

```sh
dsh plugin --profile web add github:BXCQ/dsh-skin-switcher
```

**Repo:** [BXCQ/dsh-skin-switcher](https://github.com/BXCQ/dsh-skin-switcher) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#theme.overrideTokens](https://github.com/BXCQ/dsh-skin-switcher/blob/HEAD/client.js)

### [dsh-skin-tianyi-azure](https://github.com/HuTao71566/dsh-skin-tianyi-azure)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-tianyi-azure&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-tianyi-azure preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-tianyi-azure&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

天依蓝 · 洛天依主题皮肤：暗色夜空协奏、亮色云端城堡两套插画随主题切换，含侧栏半身像、舞台光与 #66CCFF 强调色。

```sh
dsh plugin --profile web add github:HuTao71566/dsh-skin-tianyi-azure
```

**Repo:** [HuTao71566/dsh-skin-tianyi-azure](https://github.com/HuTao71566/dsh-skin-tianyi-azure) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/client.template.js#--dsw-tokens](https://github.com/HuTao71566/dsh-skin-tianyi-azure/blob/HEAD/src/client.template.js)

### [dsh-skin-tomorrow-night-blue](https://github.com/Chinelytra/dsh-skin-tomorrow-night-blue)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-tomorrow-night-blue&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-tomorrow-night-blue preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-tomorrow-night-blue&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Tomorrow Night Blue skin for the DeepSeek Harness Web GUI — the classic deep-blue palette mapped onto the DSH --dsw-alias-* token surface, with matching Shiki syntax colors.

```sh
dsh plugin --profile web add github:Chinelytra/dsh-skin-tomorrow-night-blue
```

**Repo:** [Chinelytra/dsh-skin-tomorrow-night-blue](https://github.com/Chinelytra/dsh-skin-tomorrow-night-blue) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Chinelytra/dsh-skin-tomorrow-night-blue/blob/HEAD/package.json)

### [dsh-skin-universe](https://github.com/springbrand-lab/dsh-skin-universe)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-universe&scheme=dark"><img src="https://raw.githubusercontent.com/springbrand-lab/dsh-skin-universe/main/docs/screenshots/theme-first-love.png" width="360" alt="dsh-skin-universe preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-universe&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Web extension pack with a five-theme skin center, plus a task board, git graph, remote mobile UI, and a theme-linked desktop pet.

```sh
dsh plugin --profile web add github:springbrand-lab/dsh-skin-universe
```

**Repo:** [springbrand-lab/dsh-skin-universe](https://github.com/springbrand-lab/dsh-skin-universe) · **License:** BSD-3-Clause · **dsh:** 0.1.0-rc.6

### [dsh-skin-velocity](https://github.com/restlessnight/dsh-skin-velocity)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-velocity&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-velocity preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-velocity&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Velocity Grid automotive HUD skin and trusted runtime effects for the DSH Web GUI.

```sh
dsh plugin --profile web add github:restlessnight/dsh-skin-velocity
```

**Repo:** [restlessnight/dsh-skin-velocity](https://github.com/restlessnight/dsh-skin-velocity) · **dsh:** 0.2.1-rc.5 · **Proof:** [skin.css#--dsw-tokens](https://github.com/restlessnight/dsh-skin-velocity/blob/HEAD/skin.css)

### [dsh-skin-whale-girl](https://github.com/Neo65536-engineer/dsh-skin-whale-girl)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-whale-girl&scheme=dark"><img src="https://raw.githubusercontent.com/Neo65536-engineer/dsh-skin-whale-girl/HEAD/docs/preview-dark.png" width="360" alt="dsh-skin-whale-girl preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-whale-girl&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

鲸鱼娘 · 深海皮肤（内置安全区引擎）：一条命令安装即用。左右镜像双立绘 / 昼夜背景 / 分层文字底 / Q 版随机表情 / 蕾丝花边，美术永远压不住字也挡不住按钮。

```sh
dsh plugin --profile web add github:Neo65536-engineer/dsh-skin-whale-girl
```

**Repo:** [Neo65536-engineer/dsh-skin-whale-girl](https://github.com/Neo65536-engineer/dsh-skin-whale-girl) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Neo65536-engineer/dsh-skin-whale-girl/blob/HEAD/lib/client.js)

### [dsh-skin-win2000](https://github.com/lildanger/dsh-skin-win2000)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-win2000&scheme=dark"><img src="https://raw.githubusercontent.com/lildanger/dsh-skin-win2000/HEAD/docs/screenshots/03-settings.png" width="360" alt="dsh-skin-win2000 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-win2000&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Windows 2000 skin for the DSH Web GUI: metric-accurate grey chrome, two-tone gradient title bars, 1px bevels, square corners and a 16px scrollbar. 给 DSH Web GUI 换上 Windows 2000 经典外观。

```sh
dsh plugin --profile web add github:lildanger/dsh-skin-win2000
```

**Repo:** [lildanger/dsh-skin-win2000](https://github.com/lildanger/dsh-skin-win2000) · **dsh:** 0.1.7-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/lildanger/dsh-skin-win2000/blob/HEAD/client.js)

### [dsh-skin-xuyuanwu](https://github.com/elong16/dsh-skin-xuyuanwu)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-xuyuanwu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-xuyuanwu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-xuyuanwu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

许愿屋主题皮肤插件 for DeepSeek Harness：夜空暖灯小屋品牌槽位（侧栏 logo/字标 + 首屏徽章）+ 灯火琥珀主题令牌 + 活的许愿夜空（星空贴片缓漂/错峰流星/随机天降流星/今日月相月 + 月相呼吸盈亏 + 月亮轨迹规律移动/鼠标许愿星拖尾/闪烁星群鼠标视差/回车许愿流星/楷体标题流光/启动开幕动画/点月亮流星雨彩蛋/悬停点灯徽记；流星 3px 光带 + 辉光 + 每颗随机配色；UI 细节打磨 + 点击星芒按钮碰星；挑灯织光 AI 思考流式共鸣/字落生辉打字萤火/纯原生合成空灵风铃音/现实时辰昼夜联动/有求必应每日许愿签/掌中微光快捷手札面板/智能低电量节能），AI 有求必应，卸载即还原官方外观。

```sh
dsh plugin --profile web add github:elong16/dsh-skin-xuyuanwu
```

**Repo:** [elong16/dsh-skin-xuyuanwu](https://github.com/elong16/dsh-skin-xuyuanwu) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/elong16/dsh-skin-xuyuanwu/blob/HEAD/package.json)

### [dsh-skin-yanisuu](https://github.com/xassuyge003-ui/dsh-skin-yanisuu/tree/HEAD/packages/ui-skin-yanisuu)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-yanisuu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-yanisuu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-yanisuu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Glass wallpaper skin with a left-edge control drawer for blur, rotation, and local uploads.

```sh
dsh plugin --profile web add github:xassuyge003-ui/dsh-skin-yanisuu
```

**Repo:** [xassuyge003-ui/dsh-skin-yanisuu](https://github.com/xassuyge003-ui/dsh-skin-yanisuu/tree/HEAD/packages/ui-skin-yanisuu) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [packages/ui-skin-yanisuu/package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/xassuyge003-ui/dsh-skin-yanisuu/blob/HEAD/packages/ui-skin-yanisuu/package.json)

### [dsh-skins-harbor](https://github.com/Moeblack/dsh-skins/tree/HEAD/packages/dsh-web-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-harbor&scheme=dark"><img src="https://raw.githubusercontent.com/Moeblack/dsh-skins/HEAD/docs/images/skin-harbor.jpg" width="360" alt="dsh-skins-harbor preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-harbor&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dsh-skins pack with the Harbor dusk skin: alias-token themes plus optional AI-art backgrounds.

```sh
dsh plugin --profile web add github:Moeblack/dsh-skins
```

**Repo:** [Moeblack/dsh-skins](https://github.com/Moeblack/dsh-skins/tree/HEAD/packages/dsh-web-skins) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [packages/dsh-web-skins/package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Moeblack/dsh-skins/blob/HEAD/packages/dsh-web-skins/package.json)

### [dsh-skins-iasiv5](https://github.com/iasiv5/dsh-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-iasiv5&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skins-iasiv5 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-iasiv5&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 皮肤插件：多套品牌皮肤侧栏热切换。

```sh
dsh plugin --profile web add github:iasiv5/dsh-skins
```

**Repo:** [iasiv5/dsh-skins](https://github.com/iasiv5/dsh-skins) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/iasiv5/dsh-skins/blob/HEAD/package.json)

### [dsh-skins-zhu10900](https://github.com/zhu1090093659/dsh-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-zhu10900&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skins-zhu10900 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins-zhu10900&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

In-GUI skin center for the dsh web GUI — the single skin package: skins are pure asset directories (built-in plus $DSH_HOME/skins) loaded and rendered only by the skin center; live try-on and one-click apply switch atomically in the page (no reload, no cordis.patch.yml rewrite, no restart)

```sh
dsh plugin --profile web add github:zhu1090093659/dsh-skins
```

**Repo:** [zhu1090093659/dsh-skins](https://github.com/zhu1090093659/dsh-skins) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhu1090093659/dsh-skins/blob/HEAD/package.json)

### [dsh-smooth-skin](https://github.com/Super-Gagaga/dsh-smooth-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-smooth-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-smooth-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-smooth-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Smooth：DSH Web 界面皮肤 —— 统一配色、圆角与列表卡片，内置初雪白/玄铁黑等六种主题预设

```sh
dsh plugin --profile web add github:Super-Gagaga/dsh-smooth-skin
```

**Repo:** [Super-Gagaga/dsh-smooth-skin](https://github.com/Super-Gagaga/dsh-smooth-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Super-Gagaga/dsh-smooth-skin/blob/HEAD/package.json)

### [dsh-space-background](https://github.com/milkly909-code/dsh-plugin-starlight-protocol)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-space-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-space-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-space-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

深空背景 (Deep Space Background) — DSH 全域通透沉浸式宇宙视界：界面彻底无模糊(0px blur)全透展现，优雅解决文字上滑遮挡，悬浮控制面板支持点击外部自动关闭，全景玻璃不透明度实时生效调节。

```sh
dsh plugin --profile web add github:milkly909-code/dsh-plugin-starlight-protocol
```

**Repo:** [milkly909-code/dsh-plugin-starlight-protocol](https://github.com/milkly909-code/dsh-plugin-starlight-protocol) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/milkly909-code/dsh-plugin-starlight-protocol/blob/HEAD/client.js)

### [dsh-spotify-theme](https://github.com/msnlyy-rgb/dsh-spotify-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-spotify-theme&scheme=dark"><img src="https://raw.githubusercontent.com/msnlyy-rgb/dsh-spotify-theme/HEAD/screenshots/dark.png" width="360" alt="dsh-spotify-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-spotify-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Spotify 风格主题 — 近黑底色、灰阶分层卡片、Spotify 绿 (#1ed760) 点缀的 CSS 主题覆写，含折叠栏加宽与统计卡进度条可选补丁

```sh
dsh plugin --profile web add github:msnlyy-rgb/dsh-spotify-theme
```

**Repo:** [msnlyy-rgb/dsh-spotify-theme](https://github.com/msnlyy-rgb/dsh-spotify-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [spotify-theme.css#--dsw-tokens](https://github.com/msnlyy-rgb/dsh-spotify-theme/blob/HEAD/spotify-theme.css)

### [dsh-stardew-skin](https://github.com/Zeppeli777/dsh-stardew-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-stardew-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-stardew-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-stardew-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Stardew Valley theme for the DeepSeek Harness Web UI: an official-mechanism client theme that stacks a Stardew alias-token layer over the active theme, with pixel font and valley wallpaper. No dist replacement — the official React UI stays intact.

```sh
dsh plugin --profile web add github:Zeppeli777/dsh-stardew-skin
```

**Repo:** [Zeppeli777/dsh-stardew-skin](https://github.com/Zeppeli777/dsh-stardew-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Zeppeli777/dsh-stardew-skin/blob/HEAD/package.json)

### [dsh-stardew-theme](https://github.com/JefferyShaw/dsh-stardew-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-stardew-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-stardew-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-stardew-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Stardew Valley style theme for the DeepSeek Harness Web UI — a cozy farmhouse dark palette of warm browns, harvest gold and grass green. · 星露谷物语风格 DSH 主题：暖棕、麦金与草绿的深夜农场深色配色。

```sh
dsh plugin --profile web add github:JefferyShaw/dsh-stardew-theme
```

**Repo:** [JefferyShaw/dsh-stardew-theme](https://github.com/JefferyShaw/dsh-stardew-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/JefferyShaw/dsh-stardew-theme/blob/HEAD/package.json)

### [dsh-starry-sky-theme](https://github.com/Nektropy/dsh-starry-sky-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-starry-sky-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-starry-sky-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-starry-sky-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dark-only starry-sky theme for DeepSeek Harness: deep-space palette, twinkling stars and constellation figures behind the interface.

```sh
dsh plugin --profile web add github:Nektropy/dsh-starry-sky-theme
```

**Repo:** [Nektropy/dsh-starry-sky-theme](https://github.com/Nektropy/dsh-starry-sky-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Nektropy/dsh-starry-sky-theme/blob/HEAD/package.json)

### [dsh-subaru-theme](https://github.com/stephqin686/dsh-subaru-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-subaru-theme&scheme=dark"><img src="https://raw.githubusercontent.com/stephqin686/dsh-subaru-theme/HEAD/preview/screenshot.jpg" width="360" alt="dsh-subaru-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-subaru-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

安和昴 / BLUE HOUR — a fan-made night-live-house theme for DeepSeek Harness. Original placeholder art only; no copyrighted character artwork included.

```sh
dsh plugin --profile web add github:stephqin686/dsh-subaru-theme
```

**Repo:** [stephqin686/dsh-subaru-theme](https://github.com/stephqin686/dsh-subaru-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/stephqin686/dsh-subaru-theme/blob/HEAD/src/theme.css)

### [dsh-suoming-theme](https://github.com/yuanvesper/dsh-suoming-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-suoming-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-suoming-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-suoming-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

锁暝主题：鸣潮红黑金完整皮肤（四层场景、机关伞/锁链/导电动态、角色状态与台词、液态玻璃），入口位于 设置 → 通用 / 外观。

```sh
dsh plugin --profile web add github:yuanvesper/dsh-suoming-theme
```

**Repo:** [yuanvesper/dsh-suoming-theme](https://github.com/yuanvesper/dsh-suoming-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yuanvesper/dsh-suoming-theme/blob/HEAD/package.json)

### [dsh-taffy-theme](https://github.com/lengzhanbao/dsh-taffy-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-taffy-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-taffy-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-taffy-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Taffy Live Atelier / 塔菲直播工房 — candy acrylic DSH Web theme: light conservatory & dark stage art, gold-pink chat frame, Taffy overlays, optional agent preset.

```sh
dsh plugin --profile web add github:lengzhanbao/dsh-taffy-theme
```

**Repo:** [lengzhanbao/dsh-taffy-theme](https://github.com/lengzhanbao/dsh-taffy-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lengzhanbao/dsh-taffy-theme/blob/HEAD/package.json)

### [dsh-terminal-theme](https://github.com/wnanbei/dsh-terminal-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-terminal-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-terminal-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-terminal-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Per-panel color themes for the DeepSeek Harness terminal: pick, import and switch palettes that touch only the terminal, never the rest of DSH.

```sh
dsh plugin --profile web add github:wnanbei/dsh-terminal-theme
```

**Repo:** [wnanbei/dsh-terminal-theme](https://github.com/wnanbei/dsh-terminal-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/wnanbei/dsh-terminal-theme/blob/HEAD/client.js)

### [dsh-theme](https://github.com/oil-oil/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Live theme editor for dsh: curated --dsw-* palettes and typography controls.

```sh
dsh plugin --profile web add github:oil-oil/dsh-theme
```

**Repo:** [oil-oil/dsh-theme](https://github.com/oil-oil/dsh-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/oil-oil/dsh-theme/blob/HEAD/package.json)

### [dsh-theme-550C](https://github.com/jiangsuyuan/dsh-theme-550C)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-550C&scheme=dark"><img src="https://raw.githubusercontent.com/jiangsuyuan/dsh-theme-550C/HEAD/docs/preview.png" width="360" alt="dsh-theme-550C preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-550C&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

550C: Wandering Earth control-room palette and frames for the DSH Web UI.

```sh
dsh plugin --profile web add github:jiangsuyuan/dsh-theme-550C
```

**Repo:** [jiangsuyuan/dsh-theme-550C](https://github.com/jiangsuyuan/dsh-theme-550C) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/jiangsuyuan/dsh-theme-550C/blob/HEAD/client.js)

### [dsh-theme-acid-noir](https://github.com/YrracOwl/dsh-theme-acid-noir)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-acid-noir&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-acid-noir preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-acid-noir&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EN: Usability-first cyber-editorial themes for DeepSeek Harness Web with reversible lifecycle effects. ZH: 面向 DeepSeek Harness Web、重视可用性并支持可逆生命周期效果的赛博编辑主题。

```sh
dsh plugin --profile web add github:YrracOwl/dsh-theme-acid-noir
```

**Repo:** [YrracOwl/dsh-theme-acid-noir](https://github.com/YrracOwl/dsh-theme-acid-noir) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/YrracOwl/dsh-theme-acid-noir/blob/HEAD/package.json)

### [dsh-theme-admech](https://github.com/RichardDou0607/dsh-theme-admech)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-admech&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-admech preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-admech&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pure Forge-Cathedral tech-gothic theme for DSH. v0.7.16 adds a standalone vector tech-priest reconstruction asset. v0.7.0: Windows 11 verification pass — DPI-aware hairlines for 125%/150% scaling, density-corrected filigree strokes, host-aligned scrollbar width, Windows caption-row awareness, Contrast Themes support…

```sh
dsh plugin --profile web add github:RichardDou0607/dsh-theme-admech
```

**Repo:** [RichardDou0607/dsh-theme-admech](https://github.com/RichardDou0607/dsh-theme-admech) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/RichardDou0607/dsh-theme-admech/blob/HEAD/package.json)

### [dsh-theme-aemath](https://github.com/yll86/dsh-theme-aemath)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aemath&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-aemath preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aemath&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

爱弥斯主题 · AEMEATH Theme — 渐湖暮色樱花配色的 DeepSeek Harness Web 主题插件：全套 --dsw-* 设计令牌、对话背景立绘、Q 版徽章、像素海豹 favicon，装完即生效。

```sh
dsh plugin --profile web add github:yll86/dsh-theme-aemath
```

**Repo:** [yll86/dsh-theme-aemath](https://github.com/yll86/dsh-theme-aemath) · **dsh:** 0.2.0-rc.2 · **Proof:** [src/aemath-theme.css#--dsw-tokens](https://github.com/yll86/dsh-theme-aemath/blob/HEAD/src/aemath-theme.css)

### [dsh-theme-animal-island-ui](https://github.com/Shirolin/dsh-theme-animal-island-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-animal-island-ui&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-animal-island-ui preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-animal-island-ui&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A high-fidelity Animal Island inspired DSH Web skin with ThemeRuntime tokens and public slots

```sh
dsh plugin --profile web add github:Shirolin/dsh-theme-animal-island-ui
```

**Repo:** [Shirolin/dsh-theme-animal-island-ui](https://github.com/Shirolin/dsh-theme-animal-island-ui) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Shirolin/dsh-theme-animal-island-ui/blob/HEAD/package.json)

### [dsh-theme-ascetic](https://github.com/TABmk/dsh-theme-ascetic)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-ascetic&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-ascetic preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-ascetic&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ASCetic: a compact ASCII / terminal skin for DeepSeek Harness: monospace type, square box-drawing chrome, palettes, densities, a vim-style status line, ascii.rest hero art and chat bubbles.

```sh
dsh plugin --profile web add github:TABmk/dsh-theme-ascetic
```

**Repo:** [TABmk/dsh-theme-ascetic](https://github.com/TABmk/dsh-theme-ascetic) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/TABmk/dsh-theme-ascetic/blob/HEAD/package.json)

### [dsh-theme-atlas](https://github.com/John-20260101/dsh-theme-atlas)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-atlas&scheme=dark"><img src="https://raw.githubusercontent.com/John-20260101/dsh-theme-atlas/HEAD/assets/screenshots/00-hero-2400x1350.jpg" width="360" alt="dsh-theme-atlas preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-atlas&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Atlas: six material skins for the DeepSeek Harness Web GUI — one token engine derives the 119 --dsw-* alias tokens per appearance, light and dark, switched in-app. No images, no host route.

```sh
dsh plugin --profile web add github:John-20260101/dsh-theme-atlas
```

**Repo:** [John-20260101/dsh-theme-atlas](https://github.com/John-20260101/dsh-theme-atlas) · **dsh:** 0.2.1-rc.5 · **Proof:** [docs/palettes.json#--dsw-tokens](https://github.com/John-20260101/dsh-theme-atlas/blob/HEAD/docs/palettes.json)

### [dsh-theme-aurora](https://github.com/pmqzienbcka/dsh-theme-aurora)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aurora&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-aurora preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aurora&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background pictures, dimming, frosted glass, fonts and corner radius, plus freely placed pictures you can move, resize, rotate and mirror, for the DSH Web client.

```sh
dsh plugin --profile web add github:pmqzienbcka/dsh-theme-aurora
```

**Repo:** [pmqzienbcka/dsh-theme-aurora](https://github.com/pmqzienbcka/dsh-theme-aurora) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/pmqzienbcka/dsh-theme-aurora/blob/HEAD/package.json)

### [dsh-theme-blackgold](https://github.com/frostgao/dsh-theme-blackgold)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blackgold&scheme=dark"><img src="https://raw.githubusercontent.com/frostgao/dsh-theme-blackgold/HEAD/screenshots/light.png" width="360" alt="dsh-theme-blackgold preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blackgold&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Black-gold --dsw-* token theme: gold accents on a black-and-white base, light and dark.

```sh
dsh plugin --profile web add github:frostgao/dsh-theme-blackgold
```

**Repo:** [frostgao/dsh-theme-blackgold](https://github.com/frostgao/dsh-theme-blackgold) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/frostgao/dsh-theme-blackgold/blob/HEAD/package.json)

### [dsh-theme-blue](https://github.com/vb2250158/dsh-theme-blue)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-blue preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Private blue theme foundation for the DeepSeek Harness web client

```sh
dsh plugin --profile web add github:vb2250158/dsh-theme-blue
```

**Repo:** [vb2250158/dsh-theme-blue](https://github.com/vb2250158/dsh-theme-blue) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/vb2250158/dsh-theme-blue/blob/HEAD/package.json)

### [dsh-theme-blue-planet](https://github.com/lianghui32/dsh-theme-blue-planet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue-planet&scheme=dark"><img src="https://raw.githubusercontent.com/lianghui32/dsh-theme-blue-planet/HEAD/preview.png" width="360" alt="dsh-theme-blue-planet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue-planet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Azure Planet · 蔚蓝星球：深蓝星空 + 蓝色星球地平线的 DeepSeek Harness 主题，完整蓝色 token 覆盖、星环与可切换动效。

```sh
dsh plugin --profile web add github:lianghui32/dsh-theme-blue-planet
```

**Repo:** [lianghui32/dsh-theme-blue-planet](https://github.com/lianghui32/dsh-theme-blue-planet) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/lianghui32/dsh-theme-blue-planet/blob/HEAD/client.js)

### [dsh-theme-blue-qujintin](https://github.com/qujinting/dsh-theme-blue)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue-qujintin&scheme=dark"><img src="https://raw.githubusercontent.com/qujinting/dsh-theme-blue/HEAD/docs/screenshot-intro.png" width="360" alt="dsh-theme-blue-qujintin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blue-qujintin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 深潜主题（DeepSeek Blue）：单一品牌蓝、按明度分层的深空界面，含 4K 入场动画与会话壁纸。

```sh
dsh plugin --profile web add github:qujinting/dsh-theme-blue
```

**Repo:** [qujinting/dsh-theme-blue](https://github.com/qujinting/dsh-theme-blue) · **dsh:** 0.2.2-rc.1 · **Proof:** [theme/theme.css#--dsw-tokens](https://github.com/qujinting/dsh-theme-blue/blob/HEAD/theme/theme.css)

### [dsh-theme-bocchi-meow](https://github.com/dingfz-cyber/dsh-theme-bocchi-meow)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bocchi-meow&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-bocchi-meow preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bocchi-meow&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

波奇酱喵喵喵 · 樱花粉音乐手账主题，含深浅色适配与响应式角色插画。

```sh
dsh plugin --profile web add github:dingfz-cyber/dsh-theme-bocchi-meow
```

**Repo:** [dingfz-cyber/dsh-theme-bocchi-meow](https://github.com/dingfz-cyber/dsh-theme-bocchi-meow) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/dingfz-cyber/dsh-theme-bocchi-meow/blob/HEAD/package.json)

### [dsh-theme-brick](https://github.com/ShanHaiFish/dsh-theme-brick)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-brick&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-brick preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-brick&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Brick — a restrained, token-only theme layer for DeepSeek Harness Web. Warm plaster neutrals, mortar hairlines, one fired-clay accent, and a Settings on/off switch. 一切皆插件，每一块砖都可承重。

```sh
dsh plugin --profile web add github:ShanHaiFish/dsh-theme-brick
```

**Repo:** [ShanHaiFish/dsh-theme-brick](https://github.com/ShanHaiFish/dsh-theme-brick) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ShanHaiFish/dsh-theme-brick/blob/HEAD/package.json)

### [dsh-theme-bside-olivia-lin](https://github.com/Leoq-bit/dsh-theme-bside-olivia-lin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bside-olivia-lin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-bside-olivia-lin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bside-olivia-lin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

BSide: Olivia Lin (林离) theme for the DeepSeek Harness Web UI — vinyl-warm amber × rainy blue-gray on deep charcoal, preset/uploadable wallpaper with a translucent veil, film-grain and rain overlays, glowing active-session title, full --dsw-* token palette, and a settings card persisted in the Host settings document.

```sh
dsh plugin --profile web add github:Leoq-bit/dsh-theme-bside-olivia-lin
```

**Repo:** [Leoq-bit/dsh-theme-bside-olivia-lin](https://github.com/Leoq-bit/dsh-theme-bside-olivia-lin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Leoq-bit/dsh-theme-bside-olivia-lin/blob/HEAD/package.json)

### [dsh-theme-claude-desktop](https://github.com/gongshiyun/dsh-theme-claude-desktop)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-claude-desktop&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-claude-desktop preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-claude-desktop&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude Desktop 风格主题：暖砂画布 + 赤陶主色的浅色/深色双变体，含 Anthropic Sans/Serif/Mono 字体排印层

```sh
dsh plugin --profile web add github:gongshiyun/dsh-theme-claude-desktop
```

**Repo:** [gongshiyun/dsh-theme-claude-desktop](https://github.com/gongshiyun/dsh-theme-claude-desktop) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/gongshiyun/dsh-theme-claude-desktop/blob/HEAD/package.json)

### [dsh-theme-columbina](https://github.com/Touhouywn/dsh-theme-columbina)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-columbina&scheme=dark"><img src="https://raw.githubusercontent.com/Touhouywn/dsh-theme-columbina/HEAD/docs/screenshot-hub.png" width="360" alt="dsh-theme-columbina preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-columbina&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「原神」哥伦比娅同人主题 · 月下摇篮 — DSH（DeepSeek Harness）Web GUI 的月夜蓝皮肤：月牙开屏、三首摇篮曲播放器、可开关的「少女」语气。A moonlit Columbina theme for the DeepSeek Harness Web GUI.

```sh
dsh plugin --profile web add github:Touhouywn/dsh-theme-columbina
```

**Repo:** [Touhouywn/dsh-theme-columbina](https://github.com/Touhouywn/dsh-theme-columbina) · **dsh:** 0.2.1-rc.2 · **Proof:** [dsh-theme-columbina/theme/theme.css#--dsw-tokens](https://github.com/Touhouywn/dsh-theme-columbina/blob/HEAD/dsh-theme-columbina/theme/theme.css)

### [dsh-theme-cooldark](https://github.com/CC-play/dsh-theme-cooldark)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cooldark&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-cooldark preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cooldark&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

CoolDark — a soft, low-contrast dark theme for DeepSeek Harness (DSH).

```sh
dsh plugin --profile web add github:CC-play/dsh-theme-cooldark
```

**Repo:** [CC-play/dsh-theme-cooldark](https://github.com/CC-play/dsh-theme-cooldark) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/CC-play/dsh-theme-cooldark/blob/HEAD/package.json)

### [dsh-theme-cutout-clash](https://github.com/YrracOwl/dsh-theme-cutout-clash)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cutout-clash&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-cutout-clash preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cutout-clash&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EN: Selectable neo-brutalist/pop-art themes for DeepSeek Harness Web with calm reading surfaces. ZH: 面向 DeepSeek Harness Web、兼顾安静阅读表面的新粗野主义与波普艺术主题。

```sh
dsh plugin --profile web add github:YrracOwl/dsh-theme-cutout-clash
```

**Repo:** [YrracOwl/dsh-theme-cutout-clash](https://github.com/YrracOwl/dsh-theme-cutout-clash) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/YrracOwl/dsh-theme-cutout-clash/blob/HEAD/package.json)

### [dsh-theme-cyberpunk](https://github.com/dlpufan/dsh-theme-cyberpunk/tree/HEAD/dsh-theme-cyberpunk)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-cyberpunk preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Neon cyberpunk appearance for the dsh web surface: RGB ambient lighting, CRT scanlines, and a cyan/magenta/violet token palette.

```sh
dsh plugin --profile web add github:dlpufan/dsh-theme-cyberpunk
```

**Repo:** [dlpufan/dsh-theme-cyberpunk](https://github.com/dlpufan/dsh-theme-cyberpunk/tree/HEAD/dsh-theme-cyberpunk) · **License:** MIT · **Package:** [`dsh-theme-cyberpunk`](https://www.npmjs.com/package/dsh-theme-cyberpunk) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/dlpufan/dsh-theme-cyberpunk/blob/HEAD/package.json)

### [dsh-theme-cyrene](https://github.com/Linxi-1105/dsh-theme-cyrene)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyrene&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-cyrene preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyrene&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「昔涟印象」主题包：为 DeepSeek Harness Web 界面提供月白 / 潮汐 / 夜阑三套配色、可选的开屏动画、侧栏品牌位、对话线稿水印和热切换面板。

```sh
dsh plugin --profile web add github:Linxi-1105/dsh-theme-cyrene
```

**Repo:** [Linxi-1105/dsh-theme-cyrene](https://github.com/Linxi-1105/dsh-theme-cyrene) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Linxi-1105/dsh-theme-cyrene/blob/HEAD/package.json)

### [dsh-theme-desert-dusk](https://github.com/zhangwenlei1404/dsh-theme-desert-dusk)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-desert-dusk&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-desert-dusk preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-desert-dusk&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

大漠孤烟直，长河落日圆 —— a desert-dusk theme with geese heading south over the long river, for the Harness Web GUI

```sh
dsh plugin --profile web add github:zhangwenlei1404/dsh-theme-desert-dusk
```

**Repo:** [zhangwenlei1404/dsh-theme-desert-dusk](https://github.com/zhangwenlei1404/dsh-theme-desert-dusk) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhangwenlei1404/dsh-theme-desert-dusk/blob/HEAD/package.json)

### [dsh-theme-dishuhai](https://github.com/F-0426/dsh-theme-dishuhai)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-dishuhai&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-dishuhai preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-dishuhai&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

抵数海 (dsh-theme-dishuhai) — 终末地风格的 DeepSeek Harness Web 主题：近黑底 + 信号黄 + 等高线地形纹理 + 「抵数海」启动页。Non-commercial fan theme.

```sh
dsh plugin --profile web add github:F-0426/dsh-theme-dishuhai
```

**Repo:** [F-0426/dsh-theme-dishuhai](https://github.com/F-0426/dsh-theme-dishuhai) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/F-0426/dsh-theme-dishuhai/blob/HEAD/package.json)

### [dsh-theme-endfield-rahemoth](https://github.com/rahemoth/dsh-theme-endfield)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-rahemoth&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-endfield-rahemoth preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-rahemoth&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web theme: the industrial editorial look of the Arknights: Endfield official site — cream paper, ink text, signal-yellow accents, zero radius. Settings persist through the DSH volatile Config + configForms transport (0.2.0-rc.2 and 0.1.7+)…

```sh
dsh plugin --profile web add github:rahemoth/dsh-theme-endfield
```

**Repo:** [rahemoth/dsh-theme-endfield](https://github.com/rahemoth/dsh-theme-endfield) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/rahemoth/dsh-theme-endfield/blob/HEAD/package.json)

### [dsh-theme-endfield-re](https://github.com/SkillyNotFound/dsh-theme-endfield-re)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-re&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-endfield-re preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-re&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Fork of dsh-theme-endfield (based on upstream 1.1.5): the industrial editorial look of the Arknights: Endfield official site 鈥?cream paper, ink text, signal-yellow accents, zero radius. Adds a contour centre-defocus pass (中央散景) and repairs the hero hooks that DSH 0.2.0-rc.2 renamed or removed.

```sh
dsh plugin --profile web add github:SkillyNotFound/dsh-theme-endfield-re
```

**Repo:** [SkillyNotFound/dsh-theme-endfield-re](https://github.com/SkillyNotFound/dsh-theme-endfield-re) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SkillyNotFound/dsh-theme-endfield-re/blob/HEAD/package.json)

### [dsh-theme-endfield-style](https://github.com/Xiaoli-Asuna/dsh-theme-endfield-style)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-style&scheme=dark"><img src="https://raw.githubusercontent.com/Xiaoli-Asuna/dsh-theme-endfield-style/HEAD/assets/screenshot-dark.png" width="360" alt="dsh-theme-endfield-style preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield-style&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Arknights: Endfield-style theme for DeepSeek Harness web: fluorescent-yellow sidebar, contour artwork and light/dark palettes. Unofficial fan work.

```sh
dsh plugin --profile web add github:Xiaoli-Asuna/dsh-theme-endfield-style
```

**Repo:** [Xiaoli-Asuna/dsh-theme-endfield-style](https://github.com/Xiaoli-Asuna/dsh-theme-endfield-style) · **dsh:** 0.2.0-rc.2 · **Proof:** [src/styles.css#--dsw-tokens](https://github.com/Xiaoli-Asuna/dsh-theme-endfield-style/blob/HEAD/src/styles.css)

### [dsh-theme-escook](https://github.com/Simon-yyy/dsh-theme-escook)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-escook&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-escook preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-escook&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

彬哥の经典主题 (escook-theme) for DeepSeek Harness — 优雅暗夜紫调与琥珀金高亮美学主题

```sh
dsh plugin --profile web add github:Simon-yyy/dsh-theme-escook
```

**Repo:** [Simon-yyy/dsh-theme-escook](https://github.com/Simon-yyy/dsh-theme-escook) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Simon-yyy/dsh-theme-escook/blob/HEAD/package.json)

### [dsh-theme-eva](https://github.com/nerv-base/dsh-theme-eva)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eva&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-eva preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eva&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EVA Unit-01 / Unit-02 themes for DeepSeek Harness, switchable live: entry-plug boot cinematic, LCL, sync-rate meter and a restrained everyday skin.

```sh
dsh plugin --profile web add github:nerv-base/dsh-theme-eva
```

**Repo:** [nerv-base/dsh-theme-eva](https://github.com/nerv-base/dsh-theme-eva) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/nerv-base/dsh-theme-eva/blob/HEAD/package.json)

### [dsh-theme-everforest](https://github.com/Frost-rA9/dsh-theme-everforest)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-everforest&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-everforest preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-everforest&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Everforest palettes for the Harness Web UI

```sh
dsh plugin --profile web add github:Frost-rA9/dsh-theme-everforest
```

**Repo:** [Frost-rA9/dsh-theme-everforest](https://github.com/Frost-rA9/dsh-theme-everforest) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Frost-rA9/dsh-theme-everforest/blob/HEAD/package.json)

### [dsh-theme-exmachin](https://github.com/exmachina67/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-exmachin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-exmachin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-exmachin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Beautify the DeepSeek Harness web UI: accent color presets, refined typography, smooth scrollbars, subtle background glow and optional wallpaper/logo images.

```sh
dsh plugin --profile web add github:exmachina67/dsh-theme
```

**Repo:** [exmachina67/dsh-theme](https://github.com/exmachina67/dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/exmachina67/dsh-theme/blob/HEAD/client.js)

### [dsh-theme-eye-care](https://github.com/xiaotuchu/dsh-theme-eye-care)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eye-care&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-eye-care preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eye-care&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

护眼配色 Eye-care palettes — three switchable low-glare themes (warm paper, eye green, warm grey) for the DeepSeek Harness web GUI, each a full alias-token layer with a light and a dark face.

```sh
dsh plugin --profile web add github:xiaotuchu/dsh-theme-eye-care
```

**Repo:** [xiaotuchu/dsh-theme-eye-care](https://github.com/xiaotuchu/dsh-theme-eye-care) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xiaotuchu/dsh-theme-eye-care/blob/HEAD/package.json)

### [dsh-theme-eyecare](https://github.com/j2st1n/dsh-theme-eyecare)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eyecare&scheme=dark"><img src="https://raw.githubusercontent.com/j2st1n/dsh-theme-eyecare/HEAD/docs/images/settings-preview.png" width="360" alt="dsh-theme-eyecare preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eyecare&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eye-care themes and color palette switcher for DeepSeek Harness Web GUI

```sh
dsh plugin --profile web add github:j2st1n/dsh-theme-eyecare
```

**Repo:** [j2st1n/dsh-theme-eyecare](https://github.com/j2st1n/dsh-theme-eyecare) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/client.js#--dsw-tokens](https://github.com/j2st1n/dsh-theme-eyecare/blob/HEAD/src/client.js)

### [dsh-theme-frost](https://github.com/H2CO3w/dsh-theme-frost)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-frost&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-frost preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-frost&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH(DeepSeek Harness)插件:把文件夹里的图片设为网页端全局磨砂壁纸,配色沿用官方原版。

```sh
dsh plugin --profile web add github:H2CO3w/dsh-theme-frost
```

**Repo:** [H2CO3w/dsh-theme-frost](https://github.com/H2CO3w/dsh-theme-frost) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/H2CO3w/dsh-theme-frost/blob/HEAD/lib/client.js)

### [dsh-theme-gallery-joxos](https://github.com/Joxos/dsh-theme-gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-joxos&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-gallery-joxos preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-joxos&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness bundle that adds a sidebar visual-style gallery with Pixel Arcade and Aurora Whispers themes.

```sh
dsh plugin --profile web add github:Joxos/dsh-theme-gallery
```

**Repo:** [Joxos/dsh-theme-gallery](https://github.com/Joxos/dsh-theme-gallery) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Joxos/dsh-theme-gallery/blob/HEAD/package.json)

### [dsh-theme-gallery-shanghew](https://github.com/shangheweibao/dsh-theme-gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-shanghew&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-gallery-shanghew preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-shanghew&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A community theme gallery for DeepSeek Harness: JSON-defined skins with full-screen coverage, selectable from Settings, extendable without code

```sh
dsh plugin --profile web add github:shangheweibao/dsh-theme-gallery
```

**Repo:** [shangheweibao/dsh-theme-gallery](https://github.com/shangheweibao/dsh-theme-gallery) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/shangheweibao/dsh-theme-gallery/blob/HEAD/package.json)

### [dsh-theme-gallery-xuanyiki](https://github.com/Xuanyi-king/dsh-theme-gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-xuanyiki&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-gallery-xuanyiki preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery-xuanyiki&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness theme center with eleven themes and safe update checks

```sh
dsh plugin --profile web add github:Xuanyi-king/dsh-theme-gallery
```

**Repo:** [Xuanyi-king/dsh-theme-gallery](https://github.com/Xuanyi-king/dsh-theme-gallery) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Xuanyi-king/dsh-theme-gallery/blob/HEAD/package.json)

### [dsh-theme-gojo-violet](https://github.com/BugLivesMatter/dsh-theme-gojo-violet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gojo-violet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-gojo-violet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gojo-violet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Gojo Violet Nebula theme for the DeepSeek Harness Web client

```sh
dsh plugin --profile web add github:BugLivesMatter/dsh-theme-gojo-violet
```

**Repo:** [BugLivesMatter/dsh-theme-gojo-violet](https://github.com/BugLivesMatter/dsh-theme-gojo-violet) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/BugLivesMatter/dsh-theme-gojo-violet/blob/HEAD/package.json)

### [dsh-theme-herta](https://github.com/HerTa-st/dsh-theme-herta)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-herta&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-herta preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-herta&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 DeepSeek Harness 的黑塔主题：ASCII 开机开场、紫罗兰配色令牌、可换背景与「黑塔外观」设置页。· Herta theme for DeepSeek Harness.

```sh
dsh plugin --profile web add github:HerTa-st/dsh-theme-herta
```

**Repo:** [HerTa-st/dsh-theme-herta](https://github.com/HerTa-st/dsh-theme-herta) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/HerTa-st/dsh-theme-herta/blob/HEAD/package.json)

### [dsh-theme-holo](https://github.com/1015677515/dsh-theme-holo)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-holo&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-holo preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-holo&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《狼与香辛料》赫萝主题：浅色「麦秋晨光」与深色「星夜麦田」两套暖色皮肤，附带开场动画、动态档案卡、日志标签分类、右栏待机动画与可拖动探头。

```sh
dsh plugin --profile web add github:1015677515/dsh-theme-holo
```

**Repo:** [1015677515/dsh-theme-holo](https://github.com/1015677515/dsh-theme-holo) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/1015677515/dsh-theme-holo/blob/HEAD/client.js)

### [dsh-theme-inkstone](https://github.com/xerxescom/dsh-theme-inkstone)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-inkstone&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-inkstone preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-inkstone&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Inkstone (砚) — a stone-ink and jade theme plugin for the DeepSeek Harness web client: remaps the --dsw-* palette through one token override layer, no build step required to run it.

```sh
dsh plugin --profile web add github:xerxescom/dsh-theme-inkstone
```

**Repo:** [xerxescom/dsh-theme-inkstone](https://github.com/xerxescom/dsh-theme-inkstone) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xerxescom/dsh-theme-inkstone/blob/HEAD/package.json)

### [dsh-theme-inkstone-fuguang1](https://github.com/fuguang12123/dsh-theme-inkstone)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-inkstone-fuguang1&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-inkstone-fuguang1 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-inkstone-fuguang1&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

墨白：参考 Obsidian Minimal E-ink 与霞鹜文楷的 DeepSeek Harness 主题

```sh
dsh plugin --profile web add github:fuguang12123/dsh-theme-inkstone
```

**Repo:** [fuguang12123/dsh-theme-inkstone](https://github.com/fuguang12123/dsh-theme-inkstone) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/fuguang12123/dsh-theme-inkstone/blob/HEAD/package.json)

### [dsh-theme-jing-chiyang](https://github.com/AAAjzx111/dsh-theme-jing-chiyang)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-jing-chiyang&scheme=dark"><img src="https://raw.githubusercontent.com/AAAjzx111/dsh-theme-jing-chiyang/HEAD/preview.jpg" width="360" alt="dsh-theme-jing-chiyang preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-jing-chiyang&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

王者荣耀「镜 · 炽阳神光」动态主题：碎裂镜面 + 炽阳金辉的全屏动态背景、金曜配色与可切换动效强度。

```sh
dsh plugin --profile web add github:AAAjzx111/dsh-theme-jing-chiyang
```

**Repo:** [AAAjzx111/dsh-theme-jing-chiyang](https://github.com/AAAjzx111/dsh-theme-jing-chiyang) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/AAAjzx111/dsh-theme-jing-chiyang/blob/HEAD/client.js)

### [DSH-THEME-KAMI](https://github.com/quaner1234-cmd/DSH-THEME-KAMI)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-THEME-KAMI&scheme=dark"><img src="https://raw.githubusercontent.com/quaner1234-cmd/DSH-THEME-KAMI/HEAD/assets/preview-dark.png" width="360" alt="DSH-THEME-KAMI preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-THEME-KAMI&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kami-inspired editorial theme for the DeepSeek Harness web UI — warm parchment canvas, ink-blue accent, serif typography, hairline borders. Light & dark.

```sh
dsh plugin --profile web add github:quaner1234-cmd/DSH-THEME-KAMI
```

**Repo:** [quaner1234-cmd/DSH-THEME-KAMI](https://github.com/quaner1234-cmd/DSH-THEME-KAMI) · **dsh:** 0.1.7-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/quaner1234-cmd/DSH-THEME-KAMI/blob/HEAD/lib/client.js)

### [dsh-theme-leshan](https://github.com/John-20260101/dsh-theme-leshan)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-leshan&scheme=dark"><img src="https://raw.githubusercontent.com/John-20260101/dsh-theme-leshan/HEAD/assets/screenshots/00-leshan-2400x1350.jpg" width="360" alt="dsh-theme-leshan preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-leshan&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Leshan: three photograph skins for the DeepSeek Harness Web GUI — River Night, Lingyun Dusk and Emei Mist. Each photograph is the page, one token engine derives the other 119 shell tokens, light and dark, switched in-app.

```sh
dsh plugin --profile web add github:John-20260101/dsh-theme-leshan
```

**Repo:** [John-20260101/dsh-theme-leshan](https://github.com/John-20260101/dsh-theme-leshan) · **dsh:** 0.2.1-rc.5 · **Proof:** [docs/palettes.json#--dsw-tokens](https://github.com/John-20260101/dsh-theme-leshan/blob/HEAD/docs/palettes.json)

### [dsh-theme-library](https://github.com/zaimokuza-yoshiteru/dsh-theme-library)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-library&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-library preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-library&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Extensible animated theme library for DeepSeek Harness

```sh
dsh plugin --profile web add github:zaimokuza-yoshiteru/dsh-theme-library
```

**Repo:** [zaimokuza-yoshiteru/dsh-theme-library](https://github.com/zaimokuza-yoshiteru/dsh-theme-library) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zaimokuza-yoshiteru/dsh-theme-library/blob/HEAD/package.json)

### [dsh-theme-liquid-glass](https://github.com/FAVKTOXIC/dsh-theme-liquid-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-liquid-glass&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-liquid-glass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-liquid-glass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Apple Liquid Glass theme for DeepSeek Harness: frosted translucent UI tokens, dynamic wallpaper backgrounds (web URL / local HTML / image / video), and tunable glass (frost, refraction, tint, brightness).

```sh
dsh plugin --profile web add github:FAVKTOXIC/dsh-theme-liquid-glass
```

**Repo:** [FAVKTOXIC/dsh-theme-liquid-glass](https://github.com/FAVKTOXIC/dsh-theme-liquid-glass) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/FAVKTOXIC/dsh-theme-liquid-glass/blob/HEAD/package.json)

### [dsh-theme-longmarch](https://github.com/Soviet-Dreadnaught/dsh-theme-longmarch)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-longmarch&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-longmarch preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-longmarch&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

长征终端 — DeepSeek Harness 主题皮肤：TFR《烈焰升腾》新左派「长征 / Loji」AI 路线配色（红磷光终端 + 数据雨 + CRT 扫描线），四套部门预设各自带徽记、配色与背景纹样。

```sh
dsh plugin --profile web add github:Soviet-Dreadnaught/dsh-theme-longmarch
```

**Repo:** [Soviet-Dreadnaught/dsh-theme-longmarch](https://github.com/Soviet-Dreadnaught/dsh-theme-longmarch) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Soviet-Dreadnaught/dsh-theme-longmarch/blob/HEAD/package.json)

### [dsh-theme-macintosh](https://github.com/fengb3/dsh-theme-macintosh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-macintosh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-macintosh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-macintosh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Macintosh 复古主题插件：System 7 像素语汇（ChiKareGo/Fusion Pixel 字体、桌面噪点画布、Finder 侧栏、月牙深浅切换、mcfx 闪烁、Kit 检视页），零构建 loader 格式常驻 bundle

```sh
dsh plugin --profile web add github:fengb3/dsh-theme-macintosh
```

**Repo:** [fengb3/dsh-theme-macintosh](https://github.com/fengb3/dsh-theme-macintosh) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/fengb3/dsh-theme-macintosh/blob/HEAD/package.json)

### [dsh-theme-manager](https://github.com/runcat-tommy/dsh-theme-manager)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-manager&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-manager preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-manager&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Two-level theme manager for DeepSeek Harness Web: pick a culture/scene or a national flag first, then a style (40 built-in: China·Ink Wash, Japan·Ukiyo-e, Flags·USA, …). 两级主题管理器：先选文化/场景或国旗，再选风格（内置 40 套：中国·水墨、日本·浮世绘、国旗·美国…）。

```sh
dsh plugin --profile web add github:runcat-tommy/dsh-theme-manager
```

**Repo:** [runcat-tommy/dsh-theme-manager](https://github.com/runcat-tommy/dsh-theme-manager) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/runcat-tommy/dsh-theme-manager/blob/HEAD/package.json)

### [dsh-theme-matcha-dark-sea](https://github.com/zhangzujian/dsh-theme-matcha-dark-sea)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matcha-dark-sea&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-matcha-dark-sea preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matcha-dark-sea&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Matcha Dark Sea token theme for the Web GUI, a dark-only mapping of btop matcha-dark-sea anchors onto --dsw-* tokens.

```sh
dsh plugin --profile web add github:zhangzujian/dsh-theme-matcha-dark-sea
```

**Repo:** [zhangzujian/dsh-theme-matcha-dark-sea](https://github.com/zhangzujian/dsh-theme-matcha-dark-sea) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/zhangzujian/dsh-theme-matcha-dark-sea/blob/HEAD/src/theme.css)

### [dsh-theme-material](https://github.com/heinrich0505/dsh-theme-material)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-material&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-material preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-material&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme skins for the DeepSeek Harness Web GUI — one token engine derives the 126 --dsw-* color tokens per appearance from ten inputs, light and dark, switched in-app. Eight skins: Material Palenight/Ocean/Darker/Lighter, Catppuccin Latte, Vitesse Light, Snazzy Light, GitHub Light Gray.

```sh
dsh plugin --profile web add github:heinrich0505/dsh-theme-material
```

**Repo:** [heinrich0505/dsh-theme-material](https://github.com/heinrich0505/dsh-theme-material) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/heinrich0505/dsh-theme-material/blob/HEAD/client.js)

### [dsh-theme-matrix](https://github.com/PlayerOneD/dsh-theme-matrix)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matrix&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-matrix preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matrix&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Global cyber-terminal Matrix theme for DeepSeek Harness: click-through full-screen code-rain, phosphor-green UI, sidebar toggle, and adjustable speed / density / opacity / glow with three palettes.

```sh
dsh plugin --profile web add github:PlayerOneD/dsh-theme-matrix
```

**Repo:** [PlayerOneD/dsh-theme-matrix](https://github.com/PlayerOneD/dsh-theme-matrix) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/PlayerOneD/dsh-theme-matrix/blob/HEAD/package.json)

### [dsh-theme-matrix-glass](https://github.com/undefineken/dsh-theme-matrix-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matrix-glass&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-matrix-glass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-matrix-glass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness theme: Matrix-style binary (0/1) digital rain that spawns only while a task is running, plus a frosted-glass token layer; digit and panel opacity are adjustable.

```sh
dsh plugin --profile web add github:undefineken/dsh-theme-matrix-glass
```

**Repo:** [undefineken/dsh-theme-matrix-glass](https://github.com/undefineken/dsh-theme-matrix-glass) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/undefineken/dsh-theme-matrix-glass/blob/HEAD/package.json)

### [dsh-theme-mediascape](https://github.com/EIGHTfs/dsh-theme-mediascape)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mediascape&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-mediascape preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mediascape&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

媒体景观主题 —— 动态媒体背景：立绘壁纸 + 霓虹配色 + 开屏动画 + 萤火粒子 + 背景音乐

```sh
dsh plugin --profile web add github:EIGHTfs/dsh-theme-mediascape
```

**Repo:** [EIGHTfs/dsh-theme-mediascape](https://github.com/EIGHTfs/dsh-theme-mediascape) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/EIGHTfs/dsh-theme-mediascape/blob/HEAD/package.json)

### [dsh-theme-mineradio](https://github.com/dhicoc/dsh-theme-mineradio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mineradio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-mineradio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mineradio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Mineradio: a cinematic private-visual-radio glass theme for the Web surface — champagne glow, fluid or wallpaper backdrop, unified corners, and motion

```sh
dsh plugin --profile web add github:dhicoc/dsh-theme-mineradio
```

**Repo:** [dhicoc/dsh-theme-mineradio](https://github.com/dhicoc/dsh-theme-mineradio) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/dhicoc/dsh-theme-mineradio/blob/HEAD/package.json)

### [dsh-theme-mist](https://github.com/ffyfox/dsh-theme-mist)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mist&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-mist preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mist&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Go visual language as a hot-pluggable client theme for DeepSeek Harness — six accents, light/dark/system, zero DOM rewrite.

```sh
dsh plugin --profile web add github:ffyfox/dsh-theme-mist
```

**Repo:** [ffyfox/dsh-theme-mist](https://github.com/ffyfox/dsh-theme-mist) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ffyfox/dsh-theme-mist/blob/HEAD/package.json)

### [dsh-theme-miyabi](https://github.com/InkDemon911/dsh-theme-miyabi)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-miyabi&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-miyabi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-miyabi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《绝区零》星见雅主题皮肤「霜月雅刃」：霜蓝×冷紫×黑×白×少量红金令牌层 + 新艾利都 CRT／扫描线／噪点／警示条身份层 + 斜切网格底纹；立绘可选位置，烈霜形状矢量化自提供的徽记

```sh
dsh plugin --profile web add github:InkDemon911/dsh-theme-miyabi
```

**Repo:** [InkDemon911/dsh-theme-miyabi](https://github.com/InkDemon911/dsh-theme-miyabi) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/InkDemon911/dsh-theme-miyabi/blob/HEAD/package.json)

### [dsh-theme-nahida](https://github.com/CH3SH-LC/dsh-theme-nahida)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-nahida&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-nahida preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-nahida&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

纳西妲 · 摩耶之殿。独立 DSH 主题，原版游戏素材、草元素装饰、浅色与深色随外观切换。启用即生效。

```sh
dsh plugin --profile web add github:CH3SH-LC/dsh-theme-nahida
```

**Repo:** [CH3SH-LC/dsh-theme-nahida](https://github.com/CH3SH-LC/dsh-theme-nahida) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/CH3SH-LC/dsh-theme-nahida/blob/HEAD/package.json)

### [dsh-theme-native](https://github.com/BarneyZhaoooo/dsh-theme-native/tree/HEAD/plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-native&scheme=dark"><img src="https://raw.githubusercontent.com/BarneyZhaoooo/dsh-theme-native/HEAD/docs/preview.jpg" width="360" alt="dsh-theme-native preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-native&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A small, native theme plugin for the DeepSeek Harness Web GUI.

```sh
dsh plugin --profile web add github:BarneyZhaoooo/dsh-theme-native
```

**Repo:** [BarneyZhaoooo/dsh-theme-native](https://github.com/BarneyZhaoooo/dsh-theme-native/tree/HEAD/plugin) · **dsh:** 0.1.7-rc.2 · **Proof:** [plugin/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/BarneyZhaoooo/dsh-theme-native/blob/HEAD/plugin/package.json)

### [dsh-theme-neko](https://github.com/drfccv/dsh-theme-neko)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neko&scheme=dark"><img src="https://raw.githubusercontent.com/drfccv/dsh-theme-neko/main/sample/screenshot.png" width="360" alt="dsh-theme-neko preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neko&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Nachoneko (甘城猫猫) --dsw-* token skin for the dsh Web GUI.

```sh
dsh plugin --profile web add github:drfccv/dsh-theme-neko
```

**Repo:** [drfccv/dsh-theme-neko](https://github.com/drfccv/dsh-theme-neko) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/neko.module.css#--dsw-tokens](https://github.com/drfccv/dsh-theme-neko/blob/HEAD/src/client/neko.module.css)

### [dsh-theme-neo-brutalist](https://github.com/Jimxinfang/dsh-theme-neo-brutalist)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neo-brutalist&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-neo-brutalist preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neo-brutalist&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Neo-Brutalist theme bundle for the DeepSeek Harness Web UI: thick black rules, hard 8px shadows, zero rounding, acid-green/pink/cyan signal colors, and a calm reading plane. 新粗野主义主题：硬边、硬阴影、零圆角、酸绿/荧光粉/电蓝信号色。

```sh
dsh plugin --profile web add github:Jimxinfang/dsh-theme-neo-brutalist
```

**Repo:** [Jimxinfang/dsh-theme-neo-brutalist](https://github.com/Jimxinfang/dsh-theme-neo-brutalist) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Jimxinfang/dsh-theme-neo-brutalist/blob/HEAD/package.json)

### [dsh-theme-neon](https://github.com/iShawnWang/dsh-theme-neon)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neon&scheme=dark"><img src="https://raw.githubusercontent.com/iShawnWang/dsh-theme-neon/HEAD/assets/screenshots/neon-cyan-dark-en.png" width="360" alt="dsh-theme-neon preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neon&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Three neon themes for DeepSeek Harness: cyan, pink, yellow.

```sh
dsh plugin --profile web add github:iShawnWang/dsh-theme-neon
```

**Repo:** [iShawnWang/dsh-theme-neon](https://github.com/iShawnWang/dsh-theme-neon) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/iShawnWang/dsh-theme-neon/blob/HEAD/lib/client.js)

### [dsh-theme-neon-arcade](https://github.com/Time-233/dsh-theme-neon-arcade)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neon-arcade&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-neon-arcade preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neon-arcade&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Neon pixel desktop theme with air battle, Angry Pigs and fruit slicing games, drag controls, gravity and pixel particles.

```sh
dsh plugin --profile web add github:Time-233/dsh-theme-neon-arcade
```

**Repo:** [Time-233/dsh-theme-neon-arcade](https://github.com/Time-233/dsh-theme-neon-arcade) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Time-233/dsh-theme-neon-arcade/blob/HEAD/package.json)

### [dsh-theme-neumorph](https://github.com/wcnmamrs/dsh-theme-neumorph)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neumorph&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-neumorph preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-neumorph&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 新拟态主题插件：冷灰表面、钢蓝强调、柔和阴影。

```sh
dsh plugin --profile web add github:wcnmamrs/dsh-theme-neumorph
```

**Repo:** [wcnmamrs/dsh-theme-neumorph](https://github.com/wcnmamrs/dsh-theme-neumorph) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/wcnmamrs/dsh-theme-neumorph/blob/HEAD/package.json)

### [dsh-theme-newsprint](https://github.com/2754LM/dsh-theme-newsprint)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-newsprint&scheme=dark"><img src="https://raw.githubusercontent.com/2754LM/dsh-theme-newsprint/HEAD/assets/preview-light.png" width="360" alt="dsh-theme-newsprint preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-newsprint&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

报纸衬线 · Newsprint Serif — DSH 主题插件（cordis 埋点版）：暖白报纸 + 衬线正文 + 报纸排版笔画；暗色自带一份暖调暗色（warm brown-black `#1a1815` + 提亮海蓝 `#5aa9d6`），并修掉亮暗档的特异性冲突。零 @deepseek-ai/* client peer，免疫 dsh-client-ui-theme 拓扑变更。

```sh
dsh plugin --profile web add github:2754LM/dsh-theme-newsprint
```

**Repo:** [2754LM/dsh-theme-newsprint](https://github.com/2754LM/dsh-theme-newsprint) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/2754LM/dsh-theme-newsprint/blob/HEAD/lib/client.js)

### [dsh-theme-nier-automata](https://github.com/marcemira/dsh-theme-nier-automata)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-nier-automata&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-nier-automata preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-nier-automata&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web theme that recreates NieR:Automata's YoRHa UI — beige palette, grid texture, CRT FX, wipe-fill hover, and staff-line ornaments.

```sh
dsh plugin --profile web add github:marcemira/dsh-theme-nier-automata
```

**Repo:** [marcemira/dsh-theme-nier-automata](https://github.com/marcemira/dsh-theme-nier-automata) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/marcemira/dsh-theme-nier-automata/blob/HEAD/package.json)

### [dsh-theme-notebook-paper](https://github.com/galizhajidanbaofan/dsh-theme-notebook-paper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-notebook-paper&scheme=dark"><img src="https://raw.githubusercontent.com/galizhajidanbaofan/dsh-theme-notebook-paper/HEAD/docs/hero.png" width="360" alt="dsh-theme-notebook-paper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-notebook-paper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

笔记本主题：把 DeepSeek Harness 桌面端铺成横线笔记本纸（朱红竖线分栏、白色手绘勾线气泡、手写批注式交互）

```sh
dsh plugin --profile web add github:galizhajidanbaofan/dsh-theme-notebook-paper
```

**Repo:** [galizhajidanbaofan/dsh-theme-notebook-paper](https://github.com/galizhajidanbaofan/dsh-theme-notebook-paper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/galizhajidanbaofan/dsh-theme-notebook-paper/blob/HEAD/client.js)

### [dsh-theme-obsidian](https://github.com/Inh-ui/dsh-theme-obsidian)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-obsidian&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-obsidian preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-obsidian&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 桌面级高质感主题与 UI 增强插件：复刻 macOS 冷灰蓝毛玻璃侧栏、#151517 纯粹曜石画布、0.5px Retina 镜面高光边框与流畅度/兼容性多档位优化（兼容 DSH 0.1.x & 0.2.x / Desktop & Web profiles）。

```sh
dsh plugin --profile web add github:Inh-ui/dsh-theme-obsidian
```

**Repo:** [Inh-ui/dsh-theme-obsidian](https://github.com/Inh-ui/dsh-theme-obsidian) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Inh-ui/dsh-theme-obsidian/blob/HEAD/package.json)

### [dsh-theme-pack](https://github.com/math-lrz/dsh-theme-pack)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-pack&scheme=dark"><img src="https://raw.githubusercontent.com/math-lrz/dsh-theme-pack/main/previews/nord.png" width="360" alt="dsh-theme-pack preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-pack&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sixteen Web GUI token skins: Catppuccin, Gruvbox, Everforest, Rose Pine, Solarized, Kanagawa, Tokyo Night, Nord, Dracula, and more.

```sh
dsh plugin --profile web add github:math-lrz/dsh-theme-pack
```

**Repo:** [math-lrz/dsh-theme-pack](https://github.com/math-lrz/dsh-theme-pack) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/themes.json#--dsw-tokens](https://github.com/math-lrz/dsh-theme-pack/blob/HEAD/lib/themes.json)

### [dsh-theme-palette](https://github.com/zuoyunlai/dsh-theme-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palette&scheme=dark"><img src="https://raw.githubusercontent.com/zuoyunlai/dsh-theme-palette/main/assets/screenshot-settings-light.png" width="360" alt="dsh-theme-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Four palettes (mono, warm sand, indigo, moss) across light and dark, rebuilt in OKLCH with an sRGB gamut clamp and per-palette contrast solving on the real surfaces. Adjustable text tint, sidebar depth, Markdown emphasis and code-block fill.

```sh
dsh plugin --profile web add github:zuoyunlai/dsh-theme-palette
```

**Repo:** [zuoyunlai/dsh-theme-palette](https://github.com/zuoyunlai/dsh-theme-palette) · **License:** MIT · **Package:** [`dsh-theme-palette`](https://www.npmjs.com/package/dsh-theme-palette) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/zuoyunlai/dsh-theme-palette/blob/HEAD/client.js)

### [dsh-theme-palette-raheemmi](https://github.com/raheemmiyasin/dsh-theme-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palette-raheemmi&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-palette-raheemmi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palette-raheemmi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Color palette selection for the DSH Web UI, with a Settings row and persisted choice.

```sh
dsh plugin --profile web add github:raheemmiyasin/dsh-theme-palette
```

**Repo:** [raheemmiyasin/dsh-theme-palette](https://github.com/raheemmiyasin/dsh-theme-palette) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/raheemmiyasin/dsh-theme-palette/blob/HEAD/package.json)

### [dsh-theme-palettes](https://github.com/RainbowDashy/dsh-theme-palettes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palettes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-palettes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-palettes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Palette infrastructure for dsh: ships a VS Code Red token palette and a client API for more palettes.

```sh
dsh plugin --profile web add github:RainbowDashy/dsh-theme-palettes
```

**Repo:** [RainbowDashy/dsh-theme-palettes](https://github.com/RainbowDashy/dsh-theme-palettes) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/RainbowDashy/dsh-theme-palettes/blob/HEAD/client.js)

### [dsh-theme-paper-warm](https://github.com/factyy163/dsh-theme-paper-warm)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-paper-warm&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-paper-warm preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-paper-warm&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eye-care warm paper theme (护眼暖纸主题) for the DeepSeek Harness Web GUI: canvas #F2F0E5, ink #100F0F, registered as a selectable third-party theme with a Settings → General toggle row.

```sh
dsh plugin --profile web add github:factyy163/dsh-theme-paper-warm
```

**Repo:** [factyy163/dsh-theme-paper-warm](https://github.com/factyy163/dsh-theme-paper-warm) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/factyy163/dsh-theme-paper-warm/blob/HEAD/package.json)

### [dsh-theme-phoenixl](https://github.com/phoenixlucky/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-phoenixl&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-phoenixl preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-phoenixl&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Six selectable wallpaper themes and optional VIP interface styling for Web profiles

```sh
dsh plugin --profile web add github:phoenixlucky/dsh-theme
```

**Repo:** [phoenixlucky/dsh-theme](https://github.com/phoenixlucky/dsh-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/phoenixlucky/dsh-theme/blob/HEAD/package.json)

### [dsh-theme-plugin](https://github.com/BeiZi6/dsh-theme-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI theme studio with presets and per-mode customization: accent, background, foreground, fonts, translucent sidebar, and contrast. Overrides CSS tokens in every served index.html via the official webServer.tapIndex seam.

```sh
dsh plugin --profile web add github:BeiZi6/dsh-theme-plugin
```

**Repo:** [BeiZi6/dsh-theme-plugin](https://github.com/BeiZi6/dsh-theme-plugin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/BeiZi6/dsh-theme-plugin/blob/HEAD/package.json)

### [dsh-theme-plugin-gulagala](https://github.com/gulagala001/dsh-theme-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-plugin-gulagala&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-plugin-gulagala preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-plugin-gulagala&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Themes, appearance customization and visual theme markets for DeepSeek Harness.

```sh
dsh plugin --profile web add github:gulagala001/dsh-theme-plugin
```

**Repo:** [gulagala001/dsh-theme-plugin](https://github.com/gulagala001/dsh-theme-plugin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/gulagala001/dsh-theme-plugin/blob/HEAD/package.json)

### [dsh-theme-presets](https://github.com/MicroSharpAnt/dsh-theme-presets)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-presets&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-presets preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-presets&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Preset color themes for the DSH Web GUI: Nord, Dracula, Catppuccin, Tokyo Night, One Dark, Gruvbox, Solarized, GitHub, Everforest, Kanagawa and Rosé Pine, layered over the --dsw-alias-* token surface.

```sh
dsh plugin --profile web add github:MicroSharpAnt/dsh-theme-presets
```

**Repo:** [MicroSharpAnt/dsh-theme-presets](https://github.com/MicroSharpAnt/dsh-theme-presets) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/MicroSharpAnt/dsh-theme-presets/blob/HEAD/package.json)

### [dsh-theme-prts](https://github.com/ash-qw/dsh-theme-prts)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-prts&scheme=dark"><img src="https://raw.githubusercontent.com/ash-qw/dsh-theme-prts/HEAD/tests/e2e/screenshots/prts-dark-1440.png" width="360" alt="dsh-theme-prts preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-prts&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Unofficial Arknights P.R.T.S.-inspired UI theme for DeepSeek Harness Web

```sh
dsh plugin --profile web add github:ash-qw/dsh-theme-prts
```

**Repo:** [ash-qw/dsh-theme-prts](https://github.com/ash-qw/dsh-theme-prts) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/styles/prts.css#--dsw-tokens](https://github.com/ash-qw/dsh-theme-prts/blob/HEAD/src/styles/prts.css)

### [dsh-theme-quartet](https://github.com/RZ-0410/dsh-theme-quartet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-quartet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-quartet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-quartet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

主题四合 —— DeepSeek Harness Web 界面的四套换肤皮肤（樱风 / 褐东风 / 潮汐 / 月壤），纯令牌覆盖，不改宿主源码

```sh
dsh plugin --profile web add github:RZ-0410/dsh-theme-quartet
```

**Repo:** [RZ-0410/dsh-theme-quartet](https://github.com/RZ-0410/dsh-theme-quartet) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/RZ-0410/dsh-theme-quartet/blob/HEAD/package.json)

### [dsh-theme-redshift](https://github.com/ywxtxws/dsh-theme-redshift)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-redshift&scheme=dark"><img src="https://raw.githubusercontent.com/ywxtxws/dsh-theme-redshift/HEAD/docs/screenshot.jpg" width="360" alt="dsh-theme-redshift preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-redshift&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

赤色观测站 — DSH Web 深空赤色主题：114 个 token 全量重映射、程序化生成的引力透镜场景、虚空撕裂光带、观测站 HUD 与观测窗。零外部素材。

```sh
dsh plugin --profile web add github:ywxtxws/dsh-theme-redshift
```

**Repo:** [ywxtxws/dsh-theme-redshift](https://github.com/ywxtxws/dsh-theme-redshift) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ywxtxws/dsh-theme-redshift/blob/HEAD/lib/client.js)

### [dsh-theme-retro-press](https://github.com/andy-7-andy/dsh-theme-retro-press)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-retro-press&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-retro-press preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-retro-press&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Retro Press — a letterpress theme workshop for the DeepSeek Harness Web client: nine palettes named after the objects they are printed on, each with its own Latin and Han type pairing, paper tooth, adjustable measure, and every face bundled.

```sh
dsh plugin --profile web add github:andy-7-andy/dsh-theme-retro-press
```

**Repo:** [andy-7-andy/dsh-theme-retro-press](https://github.com/andy-7-andy/dsh-theme-retro-press) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/andy-7-andy/dsh-theme-retro-press/blob/HEAD/package.json)

### [dsh-theme-sandrone](https://github.com/Touhouywn/dsh-theme-sandrone)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-sandrone&scheme=dark"><img src="https://raw.githubusercontent.com/Touhouywn/dsh-theme-sandrone/HEAD/docs/screenshot.png" width="360" alt="dsh-theme-sandrone preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-sandrone&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sandrone · 人偶工坊 — 黑金深色主题 for the DeepSeek Harness Web GUI (theme + sidebar workshop)

```sh
dsh plugin --profile web add github:Touhouywn/dsh-theme-sandrone
```

**Repo:** [Touhouywn/dsh-theme-sandrone](https://github.com/Touhouywn/dsh-theme-sandrone) · **dsh:** 0.2.1-rc.2 · **Proof:** [dsh-theme-sandrone/theme/theme.css#--dsw-tokens](https://github.com/Touhouywn/dsh-theme-sandrone/blob/HEAD/dsh-theme-sandrone/theme/theme.css)

### [dsh-theme-scaramouche](https://github.com/morningluu/dsh-theme-scaramouche)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-scaramouche&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-scaramouche preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-scaramouche&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A complete Genshin-inspired Scaramouche theme for DeepSeek Harness: static and video wallpapers, opening video, last-frame preset, ambient music, particles, and a draggable dock.

```sh
dsh plugin --profile web add github:morningluu/dsh-theme-scaramouche
```

**Repo:** [morningluu/dsh-theme-scaramouche](https://github.com/morningluu/dsh-theme-scaramouche) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/morningluu/dsh-theme-scaramouche/blob/HEAD/package.json)

### [dsh-theme-shelter](https://github.com/ifer47/dsh-theme-shelter)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-shelter&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-shelter preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-shelter&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Immersive weather ambience for the DeepSeek Harness Web GUI: physical rain with splashes, snow crystals with habits, a hearth, procedural snow wind and recorded rain/fire. 沉浸式天气主题：物理化的雨与水花、带晶型的雪、炉火、真实录音与程序化风声。

```sh
dsh plugin --profile web add github:ifer47/dsh-theme-shelter
```

**Repo:** [ifer47/dsh-theme-shelter](https://github.com/ifer47/dsh-theme-shelter) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ifer47/dsh-theme-shelter/blob/HEAD/package.json)

### [dsh-theme-skins](https://github.com/123WE-glitch/dsh-theme-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Four curated color skins for the DeepSeek Harness Web UI — Aurora, Night Flight, Nordfjord and Sakura — switchable in Settings › General.

```sh
dsh plugin --profile web add github:123WE-glitch/dsh-theme-skins
```

**Repo:** [123WE-glitch/dsh-theme-skins](https://github.com/123WE-glitch/dsh-theme-skins) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/123WE-glitch/dsh-theme-skins/blob/HEAD/client.js)

### [dsh-theme-solvashq](https://github.com/SolvasHQ/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-solvashq&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-solvashq preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-solvashq&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Theme — theme palettes, DIY colors, bold borders, fonts, light/dark control, and text size for the DeepSeek Harness web client, switchable from the sidebar foot.

```sh
dsh plugin --profile web add github:SolvasHQ/dsh-theme
```

**Repo:** [SolvasHQ/dsh-theme](https://github.com/SolvasHQ/dsh-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SolvasHQ/dsh-theme/blob/HEAD/package.json)

### [dsh-theme-songgrid](https://github.com/yefengliu1/dsh-theme-songgrid)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-songgrid&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-songgrid preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-songgrid&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

宋律 Songgrid —— 宋代美学 × 瑞士国际主义设计语言的 DeepSeek Harness Web 主题：宣纸/夜墨双变体、汝窑天青功能色、青绿山水背景。Not affiliated with DeepSeek.

```sh
dsh plugin --profile web add github:yefengliu1/dsh-theme-songgrid
```

**Repo:** [yefengliu1/dsh-theme-songgrid](https://github.com/yefengliu1/dsh-theme-songgrid) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/yefengliu1/dsh-theme-songgrid/blob/HEAD/package.json)

### [dsh-theme-spectrum](https://github.com/qipenglin/dsh-theme-spectrum)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-spectrum&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-spectrum preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-spectrum&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ten light and dark theme presets for DeepSeek Harness Web

```sh
dsh plugin --profile web add github:qipenglin/dsh-theme-spectrum
```

**Repo:** [qipenglin/dsh-theme-spectrum](https://github.com/qipenglin/dsh-theme-spectrum) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/qipenglin/dsh-theme-spectrum/blob/HEAD/package.json)

### [dsh-theme-strinova](https://github.com/nizihan29/dsh-theme-strinova)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-strinova&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-strinova preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-strinova&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

卡拉彼丘（Calabiyau / Strinova）双模式主题（浅色/深色）—— 暖琥珀金配色，含角色卡轮换、漂浮粒子与自定义素材

```sh
dsh plugin --profile web add github:nizihan29/dsh-theme-strinova
```

**Repo:** [nizihan29/dsh-theme-strinova](https://github.com/nizihan29/dsh-theme-strinova) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/nizihan29/dsh-theme-strinova/blob/HEAD/package.json)

### [dsh-theme-stripe-style](https://github.com/Jimxinfang/dsh-theme-stripe-style)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-stripe-style&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-stripe-style preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-stripe-style&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Stripe-style theme bundle for the DeepSeek Harness Web UI: Stripe purple #635bff, a 40px purple grid, layered soft shadows, 12px cards, 8px controls and an instant light/dark switch with factory restore. Stripe 风格主题：紫色网格、多级柔和阴影、亮紫强调，含白昼紫/午夜蓝双版本。

```sh
dsh plugin --profile web add github:Jimxinfang/dsh-theme-stripe-style
```

**Repo:** [Jimxinfang/dsh-theme-stripe-style](https://github.com/Jimxinfang/dsh-theme-stripe-style) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Jimxinfang/dsh-theme-stripe-style/blob/HEAD/package.json)

### [dsh-theme-studio](https://github.com/cherrchen/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Portable DSH theme overlay plugin: builtin palettes, preview, persistence, and General settings UI

```sh
dsh plugin --profile web add github:cherrchen/dsh-theme-studio
```

**Repo:** [cherrchen/dsh-theme-studio](https://github.com/cherrchen/dsh-theme-studio) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/cherrchen/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-studio-baizz520](https://github.com/baizz-520/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-baizz520&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-baizz520 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-baizz520&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 主题工坊：自定义背景色与透明度、背景图、字体颜色、输入框颜色、边栏颜色，实时生效并保存在本地

```sh
dsh plugin --profile web add github:baizz-520/dsh-theme-studio
```

**Repo:** [baizz-520/dsh-theme-studio](https://github.com/baizz-520/dsh-theme-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#theme.overrideTokens](https://github.com/baizz-520/dsh-theme-studio/blob/HEAD/lib/client.js)

### [dsh-theme-studio-edgarsan](https://github.com/EdgarSantiago/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-edgarsan&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-edgarsan preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-edgarsan&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom HEX palettes and a theme editor for DeepSeek Harness Appearance settings.

```sh
dsh plugin --profile web add github:EdgarSantiago/dsh-theme-studio
```

**Repo:** [EdgarSantiago/dsh-theme-studio](https://github.com/EdgarSantiago/dsh-theme-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/EdgarSantiago/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-studio-hj018576](https://github.com/hj01857655/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-hj018576&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-hj018576 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-hj018576&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Customize the dsh UI theme: 12 accent presets, dark-mode aware accents with a contrast guard, density, font family, animation toggle, and raw design-token overrides.

```sh
dsh plugin --profile web add github:hj01857655/dsh-theme-studio
```

**Repo:** [hj01857655/dsh-theme-studio](https://github.com/hj01857655/dsh-theme-studio) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/hj01857655/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-studio-marselar](https://github.com/marselarts/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-marselar&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-marselar preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-marselar&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme Studio for the DeepSeek Harness Web UI: edit the design tokens the client paints with (alias colors, component fills, static palette, typography) per light/dark scheme, with presets, a movable editor panel and custom CSS.

```sh
dsh plugin --profile web add github:marselarts/dsh-theme-studio
```

**Repo:** [marselarts/dsh-theme-studio](https://github.com/marselarts/dsh-theme-studio) · **dsh:** 0.2.0-rc.2 · **Proof:** [data/token-defaults.json#--dsw-tokens](https://github.com/marselarts/dsh-theme-studio/blob/HEAD/data/token-defaults.json)

### [dsh-theme-studio-matriiix](https://github.com/matriiix67/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-matriiix&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-matriiix preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-matriiix&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme studio for DeepSeek Harness: palettes, typography, wallpapers and surface texture.

```sh
dsh plugin --profile web add github:matriiix67/dsh-theme-studio
```

**Repo:** [matriiix67/dsh-theme-studio](https://github.com/matriiix67/dsh-theme-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/matriiix67/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-studio-ruohan07](https://github.com/ruohan0713/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-ruohan07&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-ruohan07 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-ruohan07&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Twenty original literary & artistic themes for DeepSeek Harness (DSH), each with light/dark palettes, 116 design tokens and animated wallpapers; no third-party artwork.

```sh
dsh plugin --profile web add github:ruohan0713/dsh-theme-studio
```

**Repo:** [ruohan0713/dsh-theme-studio](https://github.com/ruohan0713/dsh-theme-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ruohan0713/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-studio-wzuu](https://github.com/wzuu/dsh-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-wzuu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-studio-wzuu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-studio-wzuu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Five studio styles plus 43 reference themes for DeepSeek Harness, with a left-sidebar entry and Pixel mode.

```sh
dsh plugin --profile web add github:wzuu/dsh-theme-studio
```

**Repo:** [wzuu/dsh-theme-studio](https://github.com/wzuu/dsh-theme-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/wzuu/dsh-theme-studio/blob/HEAD/package.json)

### [dsh-theme-taojian](https://github.com/Waldsatte/dsh-theme-taojian)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-taojian&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-taojian preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-taojian&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Taojian (陶笺) — Claude-inspired DSH theme: warm paper #F5F3EE, clay accent #DA7756, Noto Serif SC.

```sh
dsh plugin --profile web add github:Waldsatte/dsh-theme-taojian
```

**Repo:** [Waldsatte/dsh-theme-taojian](https://github.com/Waldsatte/dsh-theme-taojian) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/Waldsatte/dsh-theme-taojian/blob/HEAD/client.js)

### [dsh-theme-theresa](https://github.com/wanxi123w/dsh-theme-theresa)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-theresa&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-theresa preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-theresa&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

特蕾西娅主题：象牙白 / 墨 / 淡玫瑰配色，整页背景图 + 毛玻璃 + 飘落花瓣

```sh
dsh plugin --profile web add github:wanxi123w/dsh-theme-theresa
```

**Repo:** [wanxi123w/dsh-theme-theresa](https://github.com/wanxi123w/dsh-theme-theresa) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/wanxi123w/dsh-theme-theresa/blob/HEAD/lib/client.js)

### [dsh-theme-thought-lite](https://github.com/Jov3c/dsh-theme-thought-lite)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-thought-lite&scheme=dark"><img src="https://raw.githubusercontent.com/Jov3c/dsh-theme-thought-lite/HEAD/docs/preview.png" width="360" alt="dsh-theme-thought-lite preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-thought-lite&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ThoughtLite skin for DeepSeek Harness — a monochrome, serif-on-paper editorial repaint of the desktop GUI, ported from the astro-theme-thought-lite design language.

```sh
dsh plugin --profile web add github:Jov3c/dsh-theme-thought-lite
```

**Repo:** [Jov3c/dsh-theme-thought-lite](https://github.com/Jov3c/dsh-theme-thought-lite) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Jov3c/dsh-theme-thought-lite/blob/HEAD/lib/client.js)

### [dsh-theme-ti](https://github.com/longyu065/dsh-theme-ti)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-ti&scheme=dark"><img src="https://raw.githubusercontent.com/longyu065/dsh-theme-ti/master/wings.png" width="360" alt="dsh-theme-ti preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-ti&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dota 2 The International --dsw-* token skin: TI6 red, immortal-shield gold, vector wings and a starfield.

```sh
dsh plugin --profile web add github:longyu065/dsh-theme-ti
```

**Repo:** [longyu065/dsh-theme-ti](https://github.com/longyu065/dsh-theme-ti) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/longyu065/dsh-theme-ti/blob/HEAD/package.json)

### [dsh-theme-tide](https://github.com/zys2026/dsh-theme-tide)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tide&scheme=dark"><img src="https://raw.githubusercontent.com/zys2026/dsh-theme-tide/HEAD/previews/dark.png" width="360" alt="dsh-theme-tide preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tide&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Tide & Timber (潮汐木色) — a coastal light/dark theme for the DeepSeek Harness Web GUI, built on the official ThemeRuntime alias-token layer.

```sh
dsh plugin --profile web add github:zys2026/dsh-theme-tide
```

**Repo:** [zys2026/dsh-theme-tide](https://github.com/zys2026/dsh-theme-tide) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/zys2026/dsh-theme-tide/blob/HEAD/client.js)

### [dsh-theme-triptych](https://github.com/iMocking/dsh-theme-triptych)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-triptych&scheme=dark"><img src="https://raw.githubusercontent.com/iMocking/dsh-theme-triptych/HEAD/assets/image_nexus.jpg" width="360" alt="dsh-theme-triptych preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-triptych&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance pack for DeepSeek Harness with NEXUS, COMIKET, and IRONCORE editions, wallpapers, and a sidebar switcher.

```sh
dsh plugin --profile web add github:iMocking/dsh-theme-triptych
```

**Repo:** [iMocking/dsh-theme-triptych](https://github.com/iMocking/dsh-theme-triptych) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/iMocking/dsh-theme-triptych/blob/HEAD/package.json)

### [dsh-theme-tuner](https://github.com/shawnlone/dsh-theme-tuner)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tuner&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-tuner preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tuner&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: theme customization placed under the built-in Appearance (外观) settings. It reuses the Appearance light/dark switch and lets you adjust accent / background / foreground / contrast for the active theme, applied live through DSH theme token overrides.

```sh
dsh plugin --profile web add github:shawnlone/dsh-theme-tuner
```

**Repo:** [shawnlone/dsh-theme-tuner](https://github.com/shawnlone/dsh-theme-tuner) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/shawnlone/dsh-theme-tuner/blob/HEAD/package.json)

### [dsh-theme-umaru-yeah](https://github.com/dingfz-cyber/dsh-theme-umaru-yeah)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-umaru-yeah&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-umaru-yeah preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-umaru-yeah&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

小埋耶 · 橘子奶油零食屋。基于选定设计图的 DeepSeek Harness 主题。

```sh
dsh plugin --profile web add github:dingfz-cyber/dsh-theme-umaru-yeah
```

**Repo:** [dingfz-cyber/dsh-theme-umaru-yeah](https://github.com/dingfz-cyber/dsh-theme-umaru-yeah) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/dingfz-cyber/dsh-theme-umaru-yeah/blob/HEAD/package.json)

### [dsh-theme-wallpaper](https://github.com/cnhenaihui/dsh-theme-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme + wallpaper appearance plugin: 62 OpenCode-derived colour themes (37 built-in plus 25 IP presets, incl. the translucent Lucent Orange), each bringing its own Markdown and syntax-highlight colours, with a contrast-repair layer so every semantic colour stays legible…

```sh
dsh plugin --profile web add github:cnhenaihui/dsh-theme-wallpaper
```

**Repo:** [cnhenaihui/dsh-theme-wallpaper](https://github.com/cnhenaihui/dsh-theme-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/cnhenaihui/dsh-theme-wallpaper/blob/HEAD/package.json)

### [dsh-theme-wanderer](https://github.com/yumonai/dsh-theme-wanderer)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-wanderer&scheme=dark"><img src="https://raw.githubusercontent.com/yumonai/dsh-theme-wanderer/HEAD/docs/screenshot.jpg" width="360" alt="dsh-theme-wanderer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-wanderer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

原神流浪者主题美化 — DeepSeek Harness 常驻主题插件：内嵌动态壁纸视频、iOS 液态玻璃、浅深色适配、星尘与手绘装饰、设置页自检。

```sh
dsh plugin --profile web add github:yumonai/dsh-theme-wanderer
```

**Repo:** [yumonai/dsh-theme-wanderer](https://github.com/yumonai/dsh-theme-wanderer) · **dsh:** 0.2.2-rc.1 · **Proof:** [client/client.js#--dsw-tokens](https://github.com/yumonai/dsh-theme-wanderer/blob/HEAD/client/client.js)

### [dsh-theme-warm-paper](https://github.com/WitchKlee/dsh-theme-warm-paper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-warm-paper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-warm-paper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-warm-paper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

暖纸 Warm Paper —— 米杏纸色 × 宋体 × 砖红的手记风 DSH Web 主题：纸纹、书脊线、日期戳。

```sh
dsh plugin --profile web add github:WitchKlee/dsh-theme-warm-paper
```

**Repo:** [WitchKlee/dsh-theme-warm-paper](https://github.com/WitchKlee/dsh-theme-warm-paper) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/WitchKlee/dsh-theme-warm-paper/blob/HEAD/package.json)

### [dsh-theme-win98](https://github.com/FourTow/dsh-theme-win98)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-win98&scheme=dark"><img src="https://raw.githubusercontent.com/FourTow/dsh-theme-win98/HEAD/assets/screenshot.png" width="360" alt="dsh-theme-win98 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-win98&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web theme: Windows 98 classic look. Silver 3D chrome, navy titles, MS Sans Serif, beveled controls, retro scrollbars, plus an optional teal desktop mode.

```sh
dsh plugin --profile web add github:FourTow/dsh-theme-win98
```

**Repo:** [FourTow/dsh-theme-win98](https://github.com/FourTow/dsh-theme-win98) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/FourTow/dsh-theme-win98/blob/HEAD/client.js)

### [dsh-theme-windowsxp](https://github.com/liyy996/dsh-theme-windowsxp)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-windowsxp&scheme=dark"><img src="https://raw.githubusercontent.com/liyy996/dsh-theme-windowsxp/HEAD/docs/screenshot-1.png" width="360" alt="dsh-theme-windowsxp preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-windowsxp&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把 DSH 换成 Windows XP：Luna 蓝皮肤（米色面板、渐变按钮、#7F9DB9 输入框、圆角滚动条、Bliss 桌面壁纸）＋ 一轮跑完时的提示音与完成弹窗。

```sh
dsh plugin --profile web add github:liyy996/dsh-theme-windowsxp
```

**Repo:** [liyy996/dsh-theme-windowsxp](https://github.com/liyy996/dsh-theme-windowsxp) · **dsh:** 0.2.0-rc.2 · **Proof:** [src/windowsxp.css#--dsw-tokens](https://github.com/liyy996/dsh-theme-windowsxp/blob/HEAD/src/windowsxp.css)

### [dsh-theme-xiaohei](https://github.com/lemoncat7/dsh-theme-xiaohei)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-xiaohei&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-xiaohei preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-xiaohei&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Luo Xiaohei-inspired animated dark theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:lemoncat7/dsh-theme-xiaohei
```

**Repo:** [lemoncat7/dsh-theme-xiaohei](https://github.com/lemoncat7/dsh-theme-xiaohei) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lemoncat7/dsh-theme-xiaohei/blob/HEAD/package.json)

### [dsh-theme-xp](https://github.com/SamizuHM/dsh-client-ui-theme-xp)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-xp&scheme=dark"><img src="https://raw.githubusercontent.com/SamizuHM/dsh-client-ui-theme-xp/HEAD/docs/screenshot.png" width="360" alt="dsh-theme-xp preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-xp&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Windows XP Luna-style Web GUI theme: token palette, Tahoma, XP title bars, beveled buttons, list rows, balloon bubbles, and a Bliss taskbar.

```sh
dsh plugin --profile web add github:SamizuHM/dsh-client-ui-theme-xp
```

**Repo:** [SamizuHM/dsh-client-ui-theme-xp](https://github.com/SamizuHM/dsh-client-ui-theme-xp) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/SamizuHM/dsh-client-ui-theme-xp/blob/HEAD/client.js)

### [dsh-theme-zzz](https://github.com/AbiTssE6/dsh-theme-zzz/tree/HEAD/packages/dsh-theme-zzz)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-zzz&scheme=dark"><img src="https://raw.githubusercontent.com/AbiTssE6/dsh-theme-zzz/HEAD/docs/preview.png" width="360" alt="dsh-theme-zzz preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-zzz&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《绝区零》风格的 DSH Web 主题插件，除了在ui上模仿了绝区零的风格以外，还在背景上添加了跟随鼠标、按下缩放的~~动态RGB LED圈圈！~~「空洞」。

```sh
dsh plugin --profile web add github:AbiTssE6/dsh-theme-zzz
```

**Repo:** [AbiTssE6/dsh-theme-zzz](https://github.com/AbiTssE6/dsh-theme-zzz/tree/HEAD/packages/dsh-theme-zzz) · **dsh:** 0.2.2-rc.1 · **Proof:** [packages/dsh-theme-zzz/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/AbiTssE6/dsh-theme-zzz/blob/HEAD/packages/dsh-theme-zzz/package.json)

### [dsh-themes](https://github.com/MangMax/dsh-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes&scheme=dark"><img src="https://raw.githubusercontent.com/MangMax/dsh-themes/HEAD/assets/screenshot.png" width="360" alt="dsh-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance plugin for dsh: built-in --dsw-* palettes, mixed light/dark, Open VSX search, and VS Code theme import.

```sh
dsh plugin --profile web add github:MangMax/dsh-themes
```

**Repo:** [MangMax/dsh-themes](https://github.com/MangMax/dsh-themes) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/MangMax/dsh-themes/blob/HEAD/package.json)

### [dsh-themes-pack](https://github.com/whyihaveyou/dsh-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-pack&scheme=dark"><img src="https://raw.githubusercontent.com/whyihaveyou/dsh-themes/main/skins/catppuccin/preview/dark.png" width="360" alt="dsh-themes-pack preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-pack&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

151 day/night token skins for the dsh Web UI: game characters, editor palettes, aesthetic styles, holidays, and a few eggs. Migrated from aionui-themes.

```sh
dsh plugin --profile web add github:whyihaveyou/dsh-themes
```

**Repo:** [whyihaveyou/dsh-themes](https://github.com/whyihaveyou/dsh-themes) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/cordis](https://github.com/whyihaveyou/dsh-themes/blob/HEAD/package.json)

### [dsh-threebody-skin](https://github.com/chenbocheng2568-dot/dsh-threebody-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-threebody-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-threebody-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-threebody-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

三体皮肤 for DeepSeek Harness：把界面换成《三体》启动片头的冷色调，片尾群山远景作为虚影叠在界面上（星空绕天极缓慢转动、四角光晕、水滴舰队），与 dsh-threebody-boot 同套件。 \| Three-Body skin for DSH: the film's cold palette plus a faint closing landscape ghost with a slowly rotating starfield.

```sh
dsh plugin --profile web add github:chenbocheng2568-dot/dsh-threebody-skin
```

**Repo:** [chenbocheng2568-dot/dsh-threebody-skin](https://github.com/chenbocheng2568-dot/dsh-threebody-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/chenbocheng2568-dot/dsh-threebody-skin/blob/HEAD/package.json)

### [dsh-time-stop-theme](https://github.com/Fwkkk666/dsh-za-warudo)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-time-stop-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-time-stop-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-time-stop-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A JoJo-inspired time-stop transition for the DeepSeek Harness light/dark appearance switch. · 为 DSH 明暗外观切换加入时停动效和音效。

```sh
dsh plugin --profile web add github:Fwkkk666/dsh-za-warudo
```

**Repo:** [Fwkkk666/dsh-za-warudo](https://github.com/Fwkkk666/dsh-za-warudo) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Fwkkk666/dsh-za-warudo/blob/HEAD/package.json)

### [dsh-tint-theme](https://github.com/OneZero-Y/dsh-tint-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tint-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-tint-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tint-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A skin picker for the DeepSeek Harness (DSH) Web GUI, offering DSH-native ports of well-known open-source editor color themes

```sh
dsh plugin --profile web add github:OneZero-Y/dsh-tint-theme
```

**Repo:** [OneZero-Y/dsh-tint-theme](https://github.com/OneZero-Y/dsh-tint-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/OneZero-Y/dsh-tint-theme/blob/HEAD/package.json)

### [dsh-tokyonight-theme](https://github.com/Re50Na/dsh-tokyonight-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tokyonight-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-tokyonight-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tokyonight-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Tokyo Night themes for DeepSeek Harness — Night, Storm and Light, with optional glass effects.

```sh
dsh plugin --profile web add github:Re50Na/dsh-tokyonight-theme
```

**Repo:** [Re50Na/dsh-tokyonight-theme](https://github.com/Re50Na/dsh-tokyonight-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Re50Na/dsh-tokyonight-theme/blob/HEAD/package.json)

### [dsh-trae-skin](https://github.com/RonnyJung2021/dsh-trae-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-trae-skin&scheme=dark"><img src="https://raw.githubusercontent.com/RonnyJung2021/dsh-trae-skin/HEAD/docs/preview-card.png" width="360" alt="dsh-trae-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-trae-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Trae skin for the DSH Web GUI: the near-black page, mint-green accent, gradient wordmark band and 2px geometry of trae.cn

```sh
dsh plugin --profile web add github:RonnyJung2021/dsh-trae-skin
```

**Repo:** [RonnyJung2021/dsh-trae-skin](https://github.com/RonnyJung2021/dsh-trae-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/RonnyJung2021/dsh-trae-skin/blob/HEAD/lib/client.js)

### [DSH-Transparent-Frosted](https://github.com/Yuanqs-pine/DSH-Transparent-Frosted)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Transparent-Frosted&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Transparent-Frosted preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Transparent-Frosted&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Transparent frosted-glass background for DeepSeek Harness (dsh) — one slider from real frosted glass to a fully cleared background, a separate settings-page slider, and an optional particle whale. Works on dsh web, Windows and macOS.

```sh
dsh plugin --profile web add github:Yuanqs-pine/DSH-Transparent-Frosted
```

**Repo:** [Yuanqs-pine/DSH-Transparent-Frosted](https://github.com/Yuanqs-pine/DSH-Transparent-Frosted) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Yuanqs-pine/DSH-Transparent-Frosted/blob/HEAD/package.json)

### [dsh-tsnet-skin-pilot](https://github.com/Obwiler/dsh-tsnet-skin-pilot)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tsnet-skin-pilot&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-tsnet-skin-pilot preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tsnet-skin-pilot&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 皮肤：跟着背景取色的主题、7 档背景（含自定义渐变与照片档）、右缘刻度轨（可跳转对话位置）——零几何改动路线

```sh
dsh plugin --profile web add github:Obwiler/dsh-tsnet-skin-pilot
```

**Repo:** [Obwiler/dsh-tsnet-skin-pilot](https://github.com/Obwiler/dsh-tsnet-skin-pilot) · **dsh:** 0.2.0-rc.2 · **Proof:** [skin.css#--dsw-tokens](https://github.com/Obwiler/dsh-tsnet-skin-pilot/blob/HEAD/skin.css)

### [dsh-ui-appearance](https://github.com/TQSY114514/dsh-ui-appearance/tree/HEAD/packages/client/ui-appearance)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-appearance&scheme=dark"><img src="https://raw.githubusercontent.com/TQSY114514/dsh-ui-appearance/HEAD/docs/screenshot-wallpaper.png" width="360" alt="dsh-ui-appearance preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-appearance&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Appearance customizer: six --dsw-alias-* palettes, color pickers, wallpaper upload, opacity/blur/mask, and frosted panels, live from Settings General.

```sh
dsh plugin --profile web add github:TQSY114514/dsh-ui-appearance
```

**Repo:** [TQSY114514/dsh-ui-appearance](https://github.com/TQSY114514/dsh-ui-appearance/tree/HEAD/packages/client/ui-appearance) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/TQSY114514/dsh-ui-appearance/blob/HEAD/package.json)

### [dsh-ui-background-aiyuelov](https://github.com/ai-yue-love/dsh-ui-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background-aiyuelov&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-background-aiyuelov preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background-aiyuelov&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Local image/video wallpaper plus a token-based frosted-glass UI for the DeepSeek Harness Web client.

```sh
dsh plugin --profile web add github:ai-yue-love/dsh-ui-background
```

**Repo:** [ai-yue-love/dsh-ui-background](https://github.com/ai-yue-love/dsh-ui-background) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/ai-yue-love/dsh-ui-background/blob/HEAD/client.js)

### [dsh-ui-background-itkxw](https://github.com/it-kxw/dsh-ui-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background-itkxw&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-background-itkxw preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background-itkxw&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

One-click DSH Web background switcher: built-in gradient/solid presets plus a local-image background with opacity, blur, fill controls, light streaks and particle effects.

```sh
dsh plugin --profile web add github:it-kxw/dsh-ui-background
```

**Repo:** [it-kxw/dsh-ui-background](https://github.com/it-kxw/dsh-ui-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/background.css#--dsw-tokens](https://github.com/it-kxw/dsh-ui-background/blob/HEAD/src/client/background.css)

### [dsh-ui-skin-wave](https://github.com/seabiscuit29/dsh-ui-skin-wave)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin-wave&scheme=dark"><img src="https://raw.githubusercontent.com/seabiscuit29/dsh-ui-skin-wave/HEAD/design/preview.png" width="360" alt="dsh-ui-skin-wave preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin-wave&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI skin plugin: six palettes (blue/orange/green/gray/purple/rose) across light and dark, plus a hex-grid ripple effect. Toggleable at runtime; disabling restores the stock look exactly.

```sh
dsh plugin --profile web add github:seabiscuit29/dsh-ui-skin-wave
```

**Repo:** [seabiscuit29/dsh-ui-skin-wave](https://github.com/seabiscuit29/dsh-ui-skin-wave) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin/skin.css#--dsw-tokens](https://github.com/seabiscuit29/dsh-ui-skin-wave/blob/HEAD/skin/skin.css)

### [dsh-ui-skin-wsfangyo](https://github.com/wsfangyou/dsh-ui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin-wsfangyo&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-skin-wsfangyo preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin-wsfangyo&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 界面皮肤插件：向 index 注入皮肤令牌覆盖 CSS 与首帧启动脚本，设置页新增皮肤选择行，并提供 set_skin 模型工具（覆盖 --dsw-alias-* 令牌，浅色/深色各自适配）

```sh
dsh plugin --profile web add github:wsfangyou/dsh-ui-skin
```

**Repo:** [wsfangyou/dsh-ui-skin](https://github.com/wsfangyou/dsh-ui-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/skins.js#--dsw-tokens](https://github.com/wsfangyou/dsh-ui-skin/blob/HEAD/lib/skins.js)

### [dsh-ui-skins](https://github.com/edwardyang0011/dsh-ui-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Registers preset color skins as alias-token themes and adds a Skin row to Settings General.

```sh
dsh plugin --profile web add github:edwardyang0011/dsh-ui-skins
```

**Repo:** [edwardyang0011/dsh-ui-skins](https://github.com/edwardyang0011/dsh-ui-skins) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/edwardyang0011/dsh-ui-skins/blob/HEAD/package.json)

### [dsh-ui-theme](https://github.com/LingQi-07-std/dsh-ui-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Arona-themed alias-token theme for the dsh web GUI (light + dark), inspired by G:\ARONA HELPER design

```sh
dsh plugin --profile web add github:LingQi-07-std/dsh-ui-theme
```

**Repo:** [LingQi-07-std/dsh-ui-theme](https://github.com/LingQi-07-std/dsh-ui-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#theme.overrideTokens](https://github.com/LingQi-07-std/dsh-ui-theme/blob/HEAD/lib/client.js)

### [dsh-ui-theme-skins](https://github.com/ikomom/dsh-ui-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-theme-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-theme-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-theme-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eight alias-token skins registered as system themes (cyber neon, soft dark, midnight blue, forest, fresh light, vintage paper, sakura, mint) with a Settings General appearance dropdown.

```sh
dsh plugin --profile web add github:ikomom/dsh-ui-skins
```

**Repo:** [ikomom/dsh-ui-skins](https://github.com/ikomom/dsh-ui-skins) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ikomom/dsh-ui-skins/blob/HEAD/package.json)

### [dsh-ui-wallpaper](https://github.com/youzhoujiMrLiu/dsh-ui-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper plugin for the DeepSeek Harness web GUI: translucent app surfaces over a user-picked local image, GIF, or video background

```sh
dsh plugin --profile web add github:youzhoujiMrLiu/dsh-ui-wallpaper
```

**Repo:** [youzhoujiMrLiu/dsh-ui-wallpaper](https://github.com/youzhoujiMrLiu/dsh-ui-wallpaper) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/youzhoujiMrLiu/dsh-ui-wallpaper/blob/HEAD/package.json)

### [dsh-umbrella-theme](https://github.com/CloudSen/dsh-umbrella-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-umbrella-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-umbrella-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-umbrella-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Umbrella Corporation theme for DeepSeek Harness: a black-and-red dark scheme with terminal-green prose, a grey-and-white light scheme, a red-and-white umbrella watermark that slowly spins about its own vertical axis, and a HUD frame. No characters.

```sh
dsh plugin --profile web add github:CloudSen/dsh-umbrella-theme
```

**Repo:** [CloudSen/dsh-umbrella-theme](https://github.com/CloudSen/dsh-umbrella-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/CloudSen/dsh-umbrella-theme/blob/HEAD/client.js)

### [dsh-universal-palette](https://github.com/yunmin311/dsh-universal-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-universal-palette&scheme=dark"><img src="https://raw.githubusercontent.com/yunmin311/dsh-universal-palette/HEAD/docs/assets/readme/hero.png" width="360" alt="dsh-universal-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-universal-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dense translucent-glass Universal Palette for DeepSeek Harness Web — federates Commands, Models, Sessions and Conversation Hits with deterministic ranking and verified public-contract interoperability.

```sh
dsh plugin --profile web add github:yunmin311/dsh-universal-palette
```

**Repo:** [yunmin311/dsh-universal-palette](https://github.com/yunmin311/dsh-universal-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/UniversalPalette.module.css#--dsw-tokens](https://github.com/yunmin311/dsh-universal-palette/blob/HEAD/src/client/UniversalPalette.module.css)

### [dsh-v-theme](https://github.com/victor10035445/dsh-v-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-v-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-v-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-v-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

V CYBER — multi-theme plugin for the DeepSeek Harness Web client: NEON (cyber neon pink × electric blue) and TACTICAL (SOC dashboard + FUI cyan neon)

```sh
dsh plugin --profile web add github:victor10035445/dsh-v-theme
```

**Repo:** [victor10035445/dsh-v-theme](https://github.com/victor10035445/dsh-v-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/victor10035445/dsh-v-theme/blob/HEAD/package.json)

### [dsh-vesna-theme](https://github.com/Mahiru0427/dsh-vesna-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vesna-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-vesna-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vesna-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

薇斯纳主题：青蓝、奶白、珊瑚粉与深海军蓝的明暗配色

```sh
dsh plugin --profile web add github:Mahiru0427/dsh-vesna-theme
```

**Repo:** [Mahiru0427/dsh-vesna-theme](https://github.com/Mahiru0427/dsh-vesna-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Mahiru0427/dsh-vesna-theme/blob/HEAD/package.json)

### [dsh-vibrancy-skin](https://github.com/Natasha123-bit/dsh-vibrancy-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vibrancy-skin&scheme=dark"><img src="https://raw.githubusercontent.com/Natasha123-bit/dsh-vibrancy-skin/HEAD/assets/screenshots/settings.png" width="360" alt="dsh-vibrancy-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vibrancy-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

macOS native vibrancy (frosted glass) material for the DSH NEXT / DSH Desktop main pane and third-party sidebars, with a native Settings section. Material only — zero layout changes.

```sh
dsh plugin --profile web add github:Natasha123-bit/dsh-vibrancy-skin
```

**Repo:** [Natasha123-bit/dsh-vibrancy-skin](https://github.com/Natasha123-bit/dsh-vibrancy-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/Natasha123-bit/dsh-vibrancy-skin/blob/HEAD/client.js)

### [dsh-video-bg](https://github.com/zhang-guangjie/dsh-video-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-video-bg&scheme=dark"><img src="https://raw.githubusercontent.com/zhang-guangjie/dsh-video-bg/HEAD/assets/screenshot-1.png" width="360" alt="dsh-video-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-video-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Play a local video as the DeepSeek Harness Web/Desktop chat background, with play/pause, opacity and scrim controls.

```sh
dsh plugin --profile web add github:zhang-guangjie/dsh-video-bg
```

**Repo:** [zhang-guangjie/dsh-video-bg](https://github.com/zhang-guangjie/dsh-video-bg) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/zhang-guangjie/dsh-video-bg/blob/HEAD/lib/client.js)

### [dsh-video-skin](https://github.com/Something11235/dsh-video-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-video-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-video-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-video-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 视频皮肤：一段短片循环铺成整个界面的聊天背景（无声、可调透明度），另一段做有声的开机动画（片尾交叉溶解进界面、点击画面随时跳过）。零依赖。

```sh
dsh plugin --profile web add github:Something11235/dsh-video-skin
```

**Repo:** [Something11235/dsh-video-skin](https://github.com/Something11235/dsh-video-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [runtime/skin.css#--dsw-tokens](https://github.com/Something11235/dsh-video-skin/blob/HEAD/runtime/skin.css)

### [dsh-wallpaper-10202529](https://github.com/1020252969/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-10202529&scheme=dark"><img src="https://raw.githubusercontent.com/1020252969/dsh-wallpaper/HEAD/assets/screenshot-panel.png" width="360" alt="dsh-wallpaper-10202529 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-10202529&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

One image behind the whole DSH shell, with a bundled default picture, a live control panel, presets, upload and a SSRF-guarded URL import.

```sh
dsh plugin --profile web add github:1020252969/dsh-wallpaper
```

**Repo:** [1020252969/dsh-wallpaper](https://github.com/1020252969/dsh-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/1020252969/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-atlacher](https://github.com/AtlacherCoder/dsh-wallpaper/tree/HEAD/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-atlacher&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-atlacher preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-atlacher&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把整个 DSH 网页铺上壁纸，并在同一个面板里显示本次会话的 token 用量。

```sh
dsh plugin --profile web add github:AtlacherCoder/dsh-wallpaper
```

**Repo:** [AtlacherCoder/dsh-wallpaper](https://github.com/AtlacherCoder/dsh-wallpaper/tree/HEAD/dsh-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [dsh-wallpaper/lib/client.js#--dsw-tokens](https://github.com/AtlacherCoder/dsh-wallpaper/blob/HEAD/dsh-wallpaper/lib/client.js)

### [dsh-wallpaper-bgglass](https://github.com/mcxiaochenn/dsh-wallpaper-bgglass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bgglass&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-bgglass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bgglass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness plugin: local wallpapers with opacity/blur and glass UI surfaces.

```sh
dsh plugin --profile web add github:mcxiaochenn/dsh-wallpaper-bgglass
```

**Repo:** [mcxiaochenn/dsh-wallpaper-bgglass](https://github.com/mcxiaochenn/dsh-wallpaper-bgglass) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/mcxiaochenn/dsh-wallpaper-bgglass/blob/HEAD/client.js)

### [dsh-wallpaper-bridge](https://github.com/vanhungbui-11/dsh-wallpaper-bridge)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bridge&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-bridge preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bridge&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine 桥接 CLI（零依赖）：playInWindow 窗口模式控制订阅壁纸，供 DSH 插件调用

```sh
dsh plugin --profile web add github:vanhungbui-11/dsh-wallpaper-bridge
```

**Repo:** [vanhungbui-11/dsh-wallpaper-bridge](https://github.com/vanhungbui-11/dsh-wallpaper-bridge) · **dsh:** 0.2.0-rc.2 · **Proof:** [dsh/plugin.client.js#--dsw-tokens](https://github.com/vanhungbui-11/dsh-wallpaper-bridge/blob/HEAD/dsh/plugin.client.js)

### [dsh-wallpaper-btq](https://github.com/B-TQ/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-btq&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-btq preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-btq&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH (DeepSeek Harness) 动态壁纸插件：把本地视频/图片变成全屏动态壁纸，支持效果调节、壁纸切换与 Wallpaper Engine 工坊导入，设置自动保存永久生效。

```sh
dsh plugin --profile web add github:B-TQ/dsh-wallpaper
```

**Repo:** [B-TQ/dsh-wallpaper](https://github.com/B-TQ/dsh-wallpaper) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/B-TQ/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-deepseaa](https://github.com/deepseaandhighsky-arch/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-deepseaa&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-deepseaa preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-deepseaa&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Local image and looping-video wallpapers for the DeepSeek Harness Desktop and Web UI

```sh
dsh plugin --profile web add github:deepseaandhighsky-arch/dsh-wallpaper
```

**Repo:** [deepseaandhighsky-arch/dsh-wallpaper](https://github.com/deepseaandhighsky-arch/dsh-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [scripts/browser-smoke.mjs#--dsw-tokens](https://github.com/deepseaandhighsky-arch/dsh-wallpaper/blob/HEAD/scripts/browser-smoke.mjs)

### [dsh-wallpaper-dingzhen](https://github.com/dingzhen-114514/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-dingzhen&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-dingzhen preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-dingzhen&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Photo wallpaper behind the DSH web GUI, with a live Settings page for opacity, veil, brightness and blur.

```sh
dsh plugin --profile web add github:dingzhen-114514/dsh-wallpaper
```

**Repo:** [dingzhen-114514/dsh-wallpaper](https://github.com/dingzhen-114514/dsh-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/dingzhen-114514/dsh-wallpaper/blob/HEAD/client.js)

### [dsh-wallpaper-diudiu66](https://github.com/diudiu666/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-diudiu66&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-diudiu66 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-diudiu66&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DSH Desktop 注入自定义壁纸，并自动跟随 Wallpaper Engine：自动定位 Steam/WE（注册表 + libraryfolders.vdf + 常见路径 + macOS/Linux 布局）。Custom wallpaper for the DSH desktop shell, following Wallpaper Engine with automatic insta

```sh
dsh plugin --profile web add github:diudiu666/dsh-wallpaper
```

**Repo:** [diudiu666/dsh-wallpaper](https://github.com/diudiu666/dsh-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/diudiu666/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-dugujun3](https://github.com/dugujun3-cloud/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-dugujun3&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-dugujun3 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-dugujun3&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: change the whole-app background image. Curated anime wallpaper library, online search, local import, right-click actions.

```sh
dsh plugin --profile web add github:dugujun3-cloud/dsh-wallpaper
```

**Repo:** [dugujun3-cloud/dsh-wallpaper](https://github.com/dugujun3-cloud/dsh-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/dugujun3-cloud/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-engine-ruijiaan](https://github.com/ruijiaang-lab/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-ruijiaan&scheme=dark"><img src="https://raw.githubusercontent.com/ruijiaang-lab/dsh-wallpaper-engine/HEAD/docs/images/showcase.png" width="360" alt="dsh-wallpaper-engine-ruijiaan preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-ruijiaan&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine backgrounds for the DSH web GUI: render your local Wallpaper Engine Video/Web wallpapers behind the chat, Scene wallpapers as extracted static frames, with iOS-style liquid glass, adjustable scrim/border/blur, and a customizable accent color + glass transparency for the whole settings window.

```sh
dsh plugin --profile web add github:ruijiaang-lab/dsh-wallpaper-engine
```

**Repo:** [ruijiaang-lab/dsh-wallpaper-engine](https://github.com/ruijiaang-lab/dsh-wallpaper-engine) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ruijiaang-lab/dsh-wallpaper-engine/blob/HEAD/lib/client.js)

### [dsh-wallpaper-engine-sharpwor](https://github.com/SharpWord/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-sharpwor&scheme=dark"><img src="https://raw.githubusercontent.com/SharpWord/dsh-wallpaper-engine/HEAD/assets/screenshots/shot-1.jpg" width="360" alt="dsh-wallpaper-engine-sharpwor preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-sharpwor&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Puts a wallpaper behind DeepSeek Harness: the one Wallpaper Engine has active, one pinned from the Workshop library, or a picture dropped into a plain folder when Wallpaper Engine is not installed. Translucent panels, per-block blur, wallpaper-matched text contrast and a settings page with a live library picker.

```sh
dsh plugin --profile web add github:SharpWord/dsh-wallpaper-engine
```

**Repo:** [SharpWord/dsh-wallpaper-engine](https://github.com/SharpWord/dsh-wallpaper-engine) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/SharpWord/dsh-wallpaper-engine/blob/HEAD/client.js)

### [dsh-wallpaper-fish](https://github.com/matsuriy/dsh-wallpaper-fish)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fish&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-fish preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fish&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 动态壁纸皮肤（大肥鱼版）：mp4/webm 视频或 jpg/png/gif 图片作为应用背景，支持热切换、填充模式、遮罩/亮度调节、残留层清场。基于 ddbj-hub/dsh-wallpaper-skin 深度改造。

```sh
dsh plugin --profile web add github:matsuriy/dsh-wallpaper-fish
```

**Repo:** [matsuriy/dsh-wallpaper-fish](https://github.com/matsuriy/dsh-wallpaper-fish) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/matsuriy/dsh-wallpaper-fish/blob/HEAD/lib/client.js)

### [dsh-wallpaper-fl00wer](https://github.com/fl0-0wer/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fl00wer&scheme=dark"><img src="https://raw.githubusercontent.com/fl0-0wer/dsh-wallpaper/HEAD/preview.jpg" width="360" alt="dsh-wallpaper-fl00wer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fl00wer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Photo wallpaper for the DeepSeek Harness web GUI: serves the DSH home's wallpaper folder as a full-window background and makes the theme surfaces translucent.

```sh
dsh plugin --profile web add github:fl0-0wer/dsh-wallpaper
```

**Repo:** [fl0-0wer/dsh-wallpaper](https://github.com/fl0-0wer/dsh-wallpaper) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/fl0-0wer/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-frog755](https://github.com/Frog755/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-frog755&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-frog755 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-frog755&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persistent image and locally compressed MP4 wallpaper for DeepSeek Harness with opacity, blur, and a fixed web origin.

```sh
dsh plugin --profile web add github:Frog755/dsh-wallpaper
```

**Repo:** [Frog755/dsh-wallpaper](https://github.com/Frog755/dsh-wallpaper) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Frog755/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-fubao885](https://github.com/fubao885522-debug/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fubao885&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-fubao885 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-fubao885&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper background for the DeepSeek Harness Web UI — built-in preset, custom URL, opacity control, auto-adapts to any screen

```sh
dsh plugin --profile web add github:fubao885522-debug/dsh-wallpaper
```

**Repo:** [fubao885522-debug/dsh-wallpaper](https://github.com/fubao885522-debug/dsh-wallpaper) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/fubao885522-debug/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-glass](https://github.com/talulra/dsh-wallpaper-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-glass&scheme=dark"><img src="https://raw.githubusercontent.com/talulra/dsh-wallpaper-glass/HEAD/assets/screenshot-1.png" width="360" alt="dsh-wallpaper-glass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-glass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Reveal the local desktop wallpaper behind a translucent, auto-adapting DeepSeek Harness UI. · 把本地系统壁纸显示在 DSH 界面背后，界面自动半透明并随壁纸明暗自适应。

```sh
dsh plugin --profile web add github:talulra/dsh-wallpaper-glass
```

**Repo:** [talulra/dsh-wallpaper-glass](https://github.com/talulra/dsh-wallpaper-glass) · **dsh:** 0.2.2-rc.1 · **Proof:** [client/client.js#--dsw-tokens](https://github.com/talulra/dsh-wallpaper-glass/blob/HEAD/client/client.js)

### [dsh-wallpaper-glass-misakach](https://github.com/MisakaChino/dsh-wallpaper-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-glass-misakach&scheme=dark"><img src="https://raw.githubusercontent.com/MisakaChino/dsh-wallpaper-glass/HEAD/docs/preview-main.png" width="360" alt="dsh-wallpaper-glass-misakach preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-glass-misakach&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Live Wallpaper Engine wallpaper behind the DeepSeek Harness GUI, dark glass surfaces and neon accents, with an optional acrylic desktop window.

```sh
dsh plugin --profile web add github:MisakaChino/dsh-wallpaper-glass
```

**Repo:** [MisakaChino/dsh-wallpaper-glass](https://github.com/MisakaChino/dsh-wallpaper-glass) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/MisakaChino/dsh-wallpaper-glass/blob/HEAD/lib/client.js)

### [dsh-wallpaper-intro](https://github.com/fengyevvv/dsh-wallpaper-intro)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-intro&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-intro preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-intro&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpapers and startup intro for DSH: a local image or video, or a Wallpaper Engine video wallpaper, behind the interface — plus a customizable intro clip at startup.

```sh
dsh plugin --profile web add github:fengyevvv/dsh-wallpaper-intro
```

**Repo:** [fengyevvv/dsh-wallpaper-intro](https://github.com/fengyevvv/dsh-wallpaper-intro) · **dsh:** 0.2.2-rc.1 · **Proof:** [runtime.css#--dsw-tokens](https://github.com/fengyevvv/dsh-wallpaper-intro/blob/HEAD/runtime.css)

### [dsh-wallpaper-jiumengy](https://github.com/jiumengya/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-jiumengy&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-jiumengy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-jiumengy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness personalization plugin (dsh-wallpaper): Wallpaper Engine live-wallpaper integration

```sh
dsh plugin --profile web add github:jiumengya/dsh-wallpaper
```

**Repo:** [jiumengya/dsh-wallpaper](https://github.com/jiumengya/dsh-wallpaper) · **dsh:** 0.1.7-rc.2 · **Proof:** [pkg/lib/client.js#--dsw-tokens](https://github.com/jiumengya/dsh-wallpaper/blob/HEAD/pkg/lib/client.js)

### [dsh-wallpaper-kdzhangh](https://github.com/kdzhang-hub/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-kdzhangh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-kdzhangh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-kdzhangh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Bring your local Wallpaper Engine library into DeepSeek Harness — adaptive glass backgrounds, one-click desktop switching, and Agent control.

```sh
dsh plugin --profile web add github:kdzhang-hub/dsh-wallpaper
```

**Repo:** [kdzhang-hub/dsh-wallpaper](https://github.com/kdzhang-hub/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/kdzhang-hub/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-liuleiyu](https://github.com/liuleiyu121520/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-liuleiyu&scheme=dark"><img src="https://raw.githubusercontent.com/liuleiyu121520/dsh-wallpaper/HEAD/docs/screenshot-main.jpg" width="360" alt="dsh-wallpaper-liuleiyu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-liuleiyu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把当前桌面壁纸作为 DeepSeek Harness 界面的实时背景（支持 macOS / Windows / Linux）

```sh
dsh plugin --profile web add github:liuleiyu121520/dsh-wallpaper
```

**Repo:** [liuleiyu121520/dsh-wallpaper](https://github.com/liuleiyu121520/dsh-wallpaper) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/liuleiyu121520/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-local](https://github.com/baiiii279/dsh-wallpaper-local)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-local&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-local preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-local&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH wallpaper plugin: local Wallpaper Engine/Steam picker, video background, scene.pkg texture extraction

```sh
dsh plugin --profile web add github:baiiii279/dsh-wallpaper-local
```

**Repo:** [baiiii279/dsh-wallpaper-local](https://github.com/baiiii279/dsh-wallpaper-local) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/baiiii279/dsh-wallpaper-local/blob/HEAD/lib/client.js)

### [dsh-wallpaper-mengzhan](https://github.com/mengzhangj/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-mengzhan&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-mengzhan preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-mengzhan&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH-Wallpaper: custom background wallpaper (image / local video / Wallpaper Engine sync) + system font picker for the DSH web UI. Pure client + host plugin, no DSH core modifications.

```sh
dsh plugin --profile web add github:mengzhangj/dsh-wallpaper
```

**Repo:** [mengzhangj/dsh-wallpaper](https://github.com/mengzhangj/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/mengzhangj/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-only](https://github.com/caomuyes/dsh-wallpaper-only)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-only&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-only preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-only&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DSH Web GUI 增加壁纸：本地图片 / 渐变预设、模糊、遮罩浓度与玻璃面板。

```sh
dsh plugin --profile web add github:caomuyes/dsh-wallpaper-only
```

**Repo:** [caomuyes/dsh-wallpaper-only](https://github.com/caomuyes/dsh-wallpaper-only) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/caomuyes/dsh-wallpaper-only/blob/HEAD/lib/client.js)

### [dsh-wallpaper-patch](https://github.com/yudianliang/dsh-wallpaper-patch)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-patch&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-patch preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-patch&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 万用壁纸补丁：给 DeepSeek Harness 桌面端换壁纸、调毛玻璃与逐元素不透明度 / 配色的一体化工具，含一键安装包。

```sh
dsh plugin --profile web add github:yudianliang/dsh-wallpaper-patch
```

**Repo:** [yudianliang/dsh-wallpaper-patch](https://github.com/yudianliang/dsh-wallpaper-patch) · **dsh:** 0.2.1-rc.2 · **Proof:** [skin/lib/index.js#--dsw-tokens](https://github.com/yudianliang/dsh-wallpaper-patch/blob/HEAD/skin/lib/index.js)

### [dsh-wallpaper-skin-haoqianv](https://github.com/HaoQian-vary/dsh-wallpaper-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin-haoqianv&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-skin-haoqianv preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin-haoqianv&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DeepSeek Harness 添加壁纸背景和深色玻璃材质，支持 Wallpaper Engine 手动同步、本地图片与视频。

```sh
dsh plugin --profile web add github:HaoQian-vary/dsh-wallpaper-skin
```

**Repo:** [HaoQian-vary/dsh-wallpaper-skin](https://github.com/HaoQian-vary/dsh-wallpaper-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/HaoQian-vary/dsh-wallpaper-skin/blob/HEAD/client.js)

### [dsh-wallpaper-skin-matsuriy](https://github.com/matsuriy/dsh-wallpaper-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin-matsuriy&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-skin-matsuriy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin-matsuriy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 动态壁纸皮肤（大肥鱼版）：mp4/webm 视频或 jpg/png/gif 图片作为应用背景，支持热切换、填充模式、遮罩/亮度调节、残留层清场。基于 ddbj-hub/dsh-wallpaper-skin 深度改造。

```sh
dsh plugin --profile web add github:matsuriy/dsh-wallpaper-skin
```

**Repo:** [matsuriy/dsh-wallpaper-skin](https://github.com/matsuriy/dsh-wallpaper-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/matsuriy/dsh-wallpaper-skin/blob/HEAD/lib/client.js)

### [dsh-wallpaper-struggle](https://github.com/strugglejin/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-struggle&scheme=dark"><img src="https://raw.githubusercontent.com/strugglejin/dsh-wallpaper/HEAD/docs/preview.jpg" width="360" alt="dsh-wallpaper-struggle preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-struggle&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper for the DeepSeek Harness Web GUI: images, videos, follow-the-desktop, with a built-in control panel

```sh
dsh plugin --profile web add github:strugglejin/dsh-wallpaper
```

**Repo:** [strugglejin/dsh-wallpaper](https://github.com/strugglejin/dsh-wallpaper) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/client.template.js#--dsw-tokens](https://github.com/strugglejin/dsh-wallpaper/blob/HEAD/src/client.template.js)

### [dsh-wallpaper-studio](https://github.com/55828/dsh-wallpaper-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-studio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A local-first wallpaper studio for DeepSeekHarness: dynamic background, independent startup wallpaper, local-folder and Wallpaper Engine imports.

```sh
dsh plugin --profile web add github:55828/dsh-wallpaper-studio
```

**Repo:** [55828/dsh-wallpaper-studio](https://github.com/55828/dsh-wallpaper-studio) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/55828/dsh-wallpaper-studio/blob/HEAD/client.js)

### [dsh-wallpaper-theme](https://github.com/2211431960/dsh-wallpaper-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper-driven liquid glass theme for DeepSeek Harness: scan Wallpaper Engine or any folder, click to apply an image or video wallpaper, with adjustable wallpaper blur, surface opacity and glass blur.

```sh
dsh plugin --profile web add github:2211431960/dsh-wallpaper-theme
```

**Repo:** [2211431960/dsh-wallpaper-theme](https://github.com/2211431960/dsh-wallpaper-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/2211431960/dsh-wallpaper-theme/blob/HEAD/client.js)

### [dsh-wallpaper-theme-yunshuii](https://github.com/yunshu-iii/dsh-wallpaper-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-theme-yunshuii&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-theme-yunshuii preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-theme-yunshuii&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Harness desktop plugin: wallpaper, glass surfaces and appearance panel for the Harness window.

```sh
dsh plugin --profile web add github:yunshu-iii/dsh-wallpaper-theme
```

**Repo:** [yunshu-iii/dsh-wallpaper-theme](https://github.com/yunshu-iii/dsh-wallpaper-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yunshu-iii/dsh-wallpaper-theme/blob/HEAD/package.json)

### [dsh-wallpaper-victorgo](https://github.com/VictorGol/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-victorgo&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-victorgo preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-victorgo&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A round button beside the sidebar wordmark that picks a local image as the window wallpaper and sets its opacity.

```sh
dsh plugin --profile web add github:VictorGol/dsh-wallpaper
```

**Repo:** [VictorGol/dsh-wallpaper](https://github.com/VictorGol/dsh-wallpaper) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/VictorGol/dsh-wallpaper/blob/HEAD/client.js)

### [dsh-wallpaper-whfjx](https://github.com/whf-jx/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-whfjx&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-whfjx preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-whfjx&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI 本地壁纸插件:上传本地图片/视频、手动切换、定时轮换与随机播放,带清晰度/压暗/模糊/填充调节,改动实时生效

```sh
dsh plugin --profile web add github:whf-jx/dsh-wallpaper
```

**Repo:** [whf-jx/dsh-wallpaper](https://github.com/whf-jx/dsh-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/whf-jx/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpapers](https://github.com/L-eleven-1/dsh-wallpapers)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpapers&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpapers preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpapers&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

用户原图预设：通过原壁纸插件还原奶皇新与原生 DSH 框体样式。

```sh
dsh plugin --profile web add github:L-eleven-1/dsh-wallpapers
```

**Repo:** [L-eleven-1/dsh-wallpapers](https://github.com/L-eleven-1/dsh-wallpapers) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/L-eleven-1/dsh-wallpapers/blob/HEAD/package.json)

### [dsh-warm-charcoal-theme](https://github.com/595708049/dsh-warm-charcoal-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-warm-charcoal-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-warm-charcoal-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-warm-charcoal-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Warm Beige light palette and Dark Charcoal dark palette for DeepSeek Harness.

```sh
dsh plugin --profile web add github:595708049/dsh-warm-charcoal-theme
```

**Repo:** [595708049/dsh-warm-charcoal-theme](https://github.com/595708049/dsh-warm-charcoal-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/595708049/dsh-warm-charcoal-theme/blob/HEAD/package.json)

### [dsh-warm-theme](https://github.com/yrsxy/dsh-warm-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-warm-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-warm-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-warm-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 护眼配色包 —— 5 套低蓝光配色，通过官方 ctx.theme.overrideTokens 扩展点覆盖语义 token，零布局改动、热生效。

```sh
dsh plugin --profile web add github:yrsxy/dsh-warm-theme
```

**Repo:** [yrsxy/dsh-warm-theme](https://github.com/yrsxy/dsh-warm-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yrsxy/dsh-warm-theme/blob/HEAD/package.json)

### [dsh-web-background](https://github.com/BruceWu1126/dsh-web-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background settings page: solid, gradient, or image per light/dark mode, with sidebar linkage and token overrides.

```sh
dsh plugin --profile web add github:BruceWu1126/dsh-web-background
```

**Repo:** [BruceWu1126/dsh-web-background](https://github.com/BruceWu1126/dsh-web-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/BruceWu1126/dsh-web-background/blob/HEAD/package.json)

### [dsh-web-client-theme-switcher](https://github.com/yingpanwang/dsh_web_client_theme_switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-client-theme-switcher&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-client-theme-switcher preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-client-theme-switcher&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom theme switcher for the dsh Web UI: preset solid colors and a custom wallpaper background.

```sh
dsh plugin --profile web add github:yingpanwang/dsh_web_client_theme_switcher
```

**Repo:** [yingpanwang/dsh_web_client_theme_switcher](https://github.com/yingpanwang/dsh_web_client_theme_switcher) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yingpanwang/dsh_web_client_theme_switcher/blob/HEAD/package.json)

### [dsh-web-m3e](https://github.com/androidly/dsh-web-m3e)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-m3e&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-m3e preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-m3e&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Material 3 Expressive theme for the DeepSeekRuntime Web UI: spec-derived M3 colour roles, expressive shape and motion, M3 menu surfaces, and touch-browser ergonomics. Composes over the built-in light, dark and system themes.

```sh
dsh plugin --profile web add github:androidly/dsh-web-m3e
```

**Repo:** [androidly/dsh-web-m3e](https://github.com/androidly/dsh-web-m3e) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/androidly/dsh-web-m3e/blob/HEAD/package.json)

### [dsh-web-skins](https://github.com/ZeroZ-lab/dsh-web-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

21 editor-inspired --dsw-* theme families for the dsh Web UI (Gruvbox, Catppuccin, Dracula, Solarized, Tokyo Night, and more), each with light and dark.

```sh
dsh plugin --profile web add github:ZeroZ-lab/dsh-web-skins
```

**Repo:** [ZeroZ-lab/dsh-web-skins](https://github.com/ZeroZ-lab/dsh-web-skins) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-web-skins/package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ZeroZ-lab/dsh-web-skins/blob/HEAD/packages/dsh-web-skins/package.json)

### [dsh-web-theme](https://github.com/luckzhangfengbo/dsh-web-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

墨韵 (Moyun) · 中国水墨画风格主题插件 for DeepSeek Harness：5 套原创水墨主题、自定义壁纸 + 模糊控制、粒子飘落效果、8 种语言国际化，把 DSH 变成一幅流动的水墨画卷。原生 token 系统，零侵入，装一次用很久。

```sh
dsh plugin --profile web add github:luckzhangfengbo/dsh-web-theme
```

**Repo:** [luckzhangfengbo/dsh-web-theme](https://github.com/luckzhangfengbo/dsh-web-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/luckzhangfengbo/dsh-web-theme/blob/HEAD/package.json)

### [dsh-web-theme-packs](https://github.com/tzy168/dsh-web-theme-packs)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-theme-packs&scheme=dark"><img src="https://raw.githubusercontent.com/tzy168/dsh-web-theme-packs/master/themes/aero-blue/preview.svg" width="360" alt="dsh-web-theme-packs preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-theme-packs&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Web UI theme packs with bundled sheets (Aero Blue, Ink Night, Misty Forest) and a settings-row picker.

```sh
dsh plugin --profile web add github:tzy168/dsh-web-theme-packs
```

**Repo:** [tzy168/dsh-web-theme-packs](https://github.com/tzy168/dsh-web-theme-packs) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/tzy168/dsh-web-theme-packs/blob/HEAD/package.json)

### [dsh-wechat-classic-theme](https://github.com/qiaoshi-dot/dsh-wechat-classic-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-classic-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wechat-classic-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-classic-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

微信经典绿主题：DeepSeek Harness Desktop 的浅色会话界面。

```sh
dsh plugin --profile web add github:qiaoshi-dot/dsh-wechat-classic-theme
```

**Repo:** [qiaoshi-dot/dsh-wechat-classic-theme](https://github.com/qiaoshi-dot/dsh-wechat-classic-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/qiaoshi-dot/dsh-wechat-classic-theme/blob/HEAD/package.json)

### [dsh-wechat-skin](https://github.com/licheng-ma/dsh-wechat-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wechat-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

微信风格皮肤 for DeepSeek Harness — WeChat-style light theme for DeepSeek Harness: green bubbles, WeChat green accents, conversation-list sidebar, a far-left function rail, message avatars, and a resizable composer. Light mode only; dark mode falls back to the official look.

```sh
dsh plugin --profile web add github:licheng-ma/dsh-wechat-skin
```

**Repo:** [licheng-ma/dsh-wechat-skin](https://github.com/licheng-ma/dsh-wechat-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/licheng-ma/dsh-wechat-skin/blob/HEAD/package.json)

### [dsh-wechat-theme](https://github.com/Cui-chengyu/dsh-wechat-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wechat-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把 DeepSeek Harness 的界面换成微信（WeChat）风格：灰白配色、绿色气泡、微信字体与布局。

```sh
dsh plugin --profile web add github:Cui-chengyu/dsh-wechat-theme
```

**Repo:** [Cui-chengyu/dsh-wechat-theme](https://github.com/Cui-chengyu/dsh-wechat-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Cui-chengyu/dsh-wechat-theme/blob/HEAD/package.json)

### [dsh-whale-girl-wallpaper](https://github.com/QWEQ-CELL-DEL/dsh-whale-girl-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-girl-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/QWEQ-CELL-DEL/dsh-whale-girl-wallpaper/HEAD/screenshots/preview-1.png" width="360" alt="dsh-whale-girl-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-girl-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把「DeepSeek 鲸鱼娘」动态壁纸视频设为 DSH Web 全屏背景的社区皮肤：视频循环播放 + 面板可读性遮罩。

```sh
dsh plugin --profile web add github:QWEQ-CELL-DEL/dsh-whale-girl-wallpaper
```

**Repo:** [QWEQ-CELL-DEL/dsh-whale-girl-wallpaper](https://github.com/QWEQ-CELL-DEL/dsh-whale-girl-wallpaper) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/QWEQ-CELL-DEL/dsh-whale-girl-wallpaper/blob/HEAD/lib/client.js)

### [dsh-whale-maid-theme](https://github.com/shixiaojuwa-prog/dsh-whale-maid-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-maid-theme&scheme=dark"><img src="https://raw.githubusercontent.com/shixiaojuwa-prog/dsh-whale-maid-theme/HEAD/assets/hero.webp" width="360" alt="dsh-whale-maid-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-maid-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 蓝鲸女仆主题：深蓝海洋配色与鲸鱼娘同人贴纸轮换。

```sh
dsh plugin --profile web add github:shixiaojuwa-prog/dsh-whale-maid-theme
```

**Repo:** [shixiaojuwa-prog/dsh-whale-maid-theme](https://github.com/shixiaojuwa-prog/dsh-whale-maid-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/shixiaojuwa-prog/dsh-whale-maid-theme/blob/HEAD/client.js)

### [dsh-whale-wallpaper-skin](https://github.com/fishcg/dsh-whale-wallpaper-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-wallpaper-skin&scheme=dark"><img src="https://raw.githubusercontent.com/fishcg/dsh-whale-wallpaper-skin/HEAD/preview/dark.jpg" width="360" alt="dsh-whale-wallpaper-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-wallpaper-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

鲸鱼娘·仅壁纸：DSH 深色壁纸皮肤（11s 开场、毛玻璃、设置弹窗插画背景）

```sh
dsh plugin --profile web add github:fishcg/dsh-whale-wallpaper-skin
```

**Repo:** [fishcg/dsh-whale-wallpaper-skin](https://github.com/fishcg/dsh-whale-wallpaper-skin) · **dsh:** 0.2.1-rc.5 · **Proof:** [patches.css#--dsw-tokens](https://github.com/fishcg/dsh-whale-wallpaper-skin/blob/HEAD/patches.css)

### [dsh-win95-skin](https://github.com/takmartian/dsh-win95-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-win95-skin&scheme=dark"><img src="https://raw.githubusercontent.com/takmartian/dsh-win95-skin/HEAD/preview.png" width="360" alt="dsh-win95-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-win95-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Windows 95 skin for the DeepSeek Harness Web UI: silver beveled chrome, navy selection, square pixel icons, and classic scrollbars.

```sh
dsh plugin --profile web add github:takmartian/dsh-win95-skin
```

**Repo:** [takmartian/dsh-win95-skin](https://github.com/takmartian/dsh-win95-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/takmartian/dsh-win95-skin/blob/HEAD/client.js)

### [dsh-window98-theme](https://github.com/lffrom0303/dsh-window98-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-window98-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-window98-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-window98-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A faithful Windows 98 skin for the DeepSeek Harness web GUI: teal desktop, silver beveled panels, navy accents, pixelated MS Sans Serif, beveled buttons, sunken inputs and checkerboard scrollbars — derived from the classic 98.css design system.

```sh
dsh plugin --profile web add github:lffrom0303/dsh-window98-theme
```

**Repo:** [lffrom0303/dsh-window98-theme](https://github.com/lffrom0303/dsh-window98-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lffrom0303/dsh-window98-theme/blob/HEAD/package.json)

### [dsh-winterskin](https://github.com/hgp005/dsh-winterskin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-winterskin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-winterskin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-winterskin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

雪岭皮肤 Winter Ridge — 把一张照片变成整个 DeepSeek Harness GUI 的底色，并把面板调成配套的玻璃质感主题。宿主半提供图片资源路由，浏览器半注入样式、覆写主题 token，并提供胶囊控制台与设置页。

```sh
dsh plugin --profile web add github:hgp005/dsh-winterskin
```

**Repo:** [hgp005/dsh-winterskin](https://github.com/hgp005/dsh-winterskin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client/client.js#--dsw-tokens](https://github.com/hgp005/dsh-winterskin/blob/HEAD/client/client.js)

### [dsh-winui-skin](https://github.com/LJY7812/dsh-winui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-winui-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-winui-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-winui-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 皮肤插件：把 Web/Desktop 客户端改造成 Windows 11 WinUI 3 / Fluent 外观（Segoe UI Variable、Mica 底色、亚克力菜单、Fluent 圆角与语义色），并跟随系统强调色。

```sh
dsh plugin --profile web add github:LJY7812/dsh-winui-skin
```

**Repo:** [LJY7812/dsh-winui-skin](https://github.com/LJY7812/dsh-winui-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/LJY7812/dsh-winui-skin/blob/HEAD/package.json)

### [dsh-work-skin](https://github.com/superShen0916/dsh-work-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-work-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-work-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-work-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 一键换肤 · 13 illustrated themes with adaptive wallpapers for DeepSeek Harness

```sh
dsh plugin --profile web add github:superShen0916/dsh-work-skin
```

**Repo:** [superShen0916/dsh-work-skin](https://github.com/superShen0916/dsh-work-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/superShen0916/dsh-work-skin/blob/HEAD/package.json)

### [dsh-workbuddy-theme](https://github.com/elegant01/dsh-workbuddy-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-workbuddy-theme&scheme=dark"><img src="https://raw.githubusercontent.com/elegant01/dsh-workbuddy-theme/HEAD/docs/screenshots/theme.png" width="360" alt="dsh-workbuddy-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-workbuddy-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

WorkBuddy 主题 for DSH Web GUI — 薄荷绿品牌色、灰阶侧栏、24px 输入框、无框助手消息

```sh
dsh plugin --profile web add github:elegant01/dsh-workbuddy-theme
```

**Repo:** [elegant01/dsh-workbuddy-theme](https://github.com/elegant01/dsh-workbuddy-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/elegant01/dsh-workbuddy-theme/blob/HEAD/client.js)

### [dsh-xiaoyao-skins](https://github.com/147228/dsh-xiaoyao-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xiaoyao-skins&scheme=dark"><img src="https://raw.githubusercontent.com/147228/dsh-xiaoyao-skins/main/site/previews/black-whale.jpg" width="360" alt="dsh-xiaoyao-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xiaoyao-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

夕小瑶 × dsh Web skin collection, installer, and community toolchain.

```sh
dsh plugin --profile web add github:147228/dsh-xiaoyao-skins
```

**Repo:** [147228/dsh-xiaoyao-skins](https://github.com/147228/dsh-xiaoyao-skins) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#devDependencies.@deepseek-ai/cordis](https://github.com/147228/dsh-xiaoyao-skins/blob/HEAD/package.json)

*Gallery: https://147228.github.io/dsh-xiaoyao-skins/*

### [dsh-xingkong-theme](https://github.com/sayzwx/dsh-xingkong-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xingkong-theme&scheme=dark"><img src="https://raw.githubusercontent.com/sayzwx/dsh-xingkong-theme/HEAD/docs/screenshots/dark.jpg" width="360" alt="dsh-xingkong-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xingkong-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nebula Core: a deep-space observatory theme for the DeepSeek Harness Web GUI — same-direction cross-dissolve wallpaper loops (never a reversing ping-pong) behind a fully clear, un-veiled conversation pane, white-ink-on-photograph typography with soft blurred shadows (never a glyph outline)…

```sh
dsh plugin --profile web add github:sayzwx/dsh-xingkong-theme
```

**Repo:** [sayzwx/dsh-xingkong-theme](https://github.com/sayzwx/dsh-xingkong-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [bundle/client.js#--dsw-tokens](https://github.com/sayzwx/dsh-xingkong-theme/blob/HEAD/bundle/client.js)

### [dsh-yexueqing-skin](https://github.com/Bancott/dsh-yexueqing-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yexueqing-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-yexueqing-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yexueqing-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

逆水寒·叶雪青主题 DSH 皮肤：双皮肤变体（春庭藤影／雪霁寒江）、霞鹜文楷GB 字体与国风装饰层

```sh
dsh plugin --profile web add github:Bancott/dsh-yexueqing-skin
```

**Repo:** [Bancott/dsh-yexueqing-skin](https://github.com/Bancott/dsh-yexueqing-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Bancott/dsh-yexueqing-skin/blob/HEAD/package.json)

### [dsh-yoimiya-theme](https://github.com/CosmerHomura/dsh-yoimiya-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yoimiya-theme&scheme=dark"><img src="https://raw.githubusercontent.com/CosmerHomura/dsh-yoimiya-theme/HEAD/docs/screenshots/dark-chat.webp" width="360" alt="dsh-yoimiya-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yoimiya-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

原神宵宫主题 for DeepSeek Harness（Web 端与 DSH Desktop 均可安装）— 暗色「夏祭夜」与亮色「和纸昼」双档护眼调色板、程序化生成的烟花夜空背景、读取本地文件的音乐播放器（歌曲与封面不上传）、暖色语法高亮、自绘金鱼标识

```sh
dsh plugin --profile web add github:CosmerHomura/dsh-yoimiya-theme
```

**Repo:** [CosmerHomura/dsh-yoimiya-theme](https://github.com/CosmerHomura/dsh-yoimiya-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [bundle/client.js#--dsw-tokens](https://github.com/CosmerHomura/dsh-yoimiya-theme/blob/HEAD/bundle/client.js)

### [dsh-zcode-skin](https://github.com/SAHHakuryuu/dsh-zcode-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zcode-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-zcode-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zcode-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ZCode-style skin for the Harness Web UI: ink surfaces, terminal-emerald accents, and an angular Z brand mark.

```sh
dsh plugin --profile web add github:SAHHakuryuu/dsh-zcode-skin
```

**Repo:** [SAHHakuryuu/dsh-zcode-skin](https://github.com/SAHHakuryuu/dsh-zcode-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/SAHHakuryuu/dsh-zcode-skin/blob/HEAD/client.js)

### [dsh-zhongguo-themes](https://github.com/nevertoday/dsh-theme-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zhongguo-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-zhongguo-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zhongguo-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Chinese traditional color theme pack for DeepSeek Harness: 48 anchors times light/dark writing the full --dsw-* token vocabulary.

```sh
dsh plugin --profile web add github:nevertoday/dsh-theme-plugin
```

**Repo:** [nevertoday/dsh-theme-plugin](https://github.com/nevertoday/dsh-theme-plugin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/nevertoday/dsh-theme-plugin/blob/HEAD/package.json)

### [dsh-zhuang-fangyi](https://github.com/yangwenjie1231/dsh-zhuang-fangyi)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zhuang-fangyi&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-zhuang-fangyi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zhuang-fangyi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

庄方宜主题 for DeepSeek Harness —— 接入官方 ctx.theme 体系（4 套配色 × 浅色/深色完整适配），附皮肤层（观测台官方右栏标签页 + 浮层兜底 / 头像气泡重绘）、官方素材壁纸与强调色色相自选。官方素材量化取色，非官方同人作品。

```sh
dsh plugin --profile web add github:yangwenjie1231/dsh-zhuang-fangyi
```

**Repo:** [yangwenjie1231/dsh-zhuang-fangyi](https://github.com/yangwenjie1231/dsh-zhuang-fangyi) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yangwenjie1231/dsh-zhuang-fangyi/blob/HEAD/package.json)

### [dsh-zzz-skin](https://github.com/yizhang-dream/dsh-zzz-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zzz-skin&scheme=dark"><img src="https://raw.githubusercontent.com/yizhang-dream/dsh-zzz-skin/HEAD/preview/dark.jpg" width="360" alt="dsh-zzz-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-zzz-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ZZZ · 绝区零皮肤插件：自包含官方主视觉静态背景、绳网窗体材质、233 枚代理人头像与按会话头像/壁纸选择。设置入口为 ZZZ，支持明暗主题与窄屏布局；可选原片视频皮肤单独本地导入，不随 npm 分发。

```sh
dsh plugin --profile web add github:yizhang-dream/dsh-zzz-skin
```

**Repo:** [yizhang-dream/dsh-zzz-skin](https://github.com/yizhang-dream/dsh-zzz-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [skin.css#--dsw-tokens](https://github.com/yizhang-dream/dsh-zzz-skin/blob/HEAD/skin.css)

### [DSHT-Skin-Engine](https://github.com/SilverLark257/DSHT-Skin-Engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSHT-Skin-Engine&scheme=dark"><img src="https://raw.githubusercontent.com/SilverLark257/DSHT-Skin-Engine/HEAD/docs/screenshots/home.png" width="360" alt="DSHT-Skin-Engine preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSHT-Skin-Engine&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSHTavern 皮肤引擎（Step 1 骨架：插件加载链路验证，不含皮肤实现）

```sh
dsh plugin --profile web add github:SilverLark257/DSHT-Skin-Engine
```

**Repo:** [SilverLark257/DSHT-Skin-Engine](https://github.com/SilverLark257/DSHT-Skin-Engine) · **dsh:** 0.2.1-rc.5 · **Proof:** [themes/cocreate-paper/theme.json#--dsw-tokens](https://github.com/SilverLark257/DSHT-Skin-Engine/blob/HEAD/themes/cocreate-paper/theme.json)

### [EAC-skin-packages](https://github.com/DSH-EAC/EAC-skin-packages/tree/HEAD/mojobox/sources)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=EAC-skin-packages&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="EAC-skin-packages preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=EAC-skin-packages&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EAC 与 AIO 自定义皮肤的 AI Prompt 包、来源清单与 Schema

```sh
dsh plugin --profile web add github:DSH-EAC/EAC-skin-packages
```

**Repo:** [DSH-EAC/EAC-skin-packages](https://github.com/DSH-EAC/EAC-skin-packages/tree/HEAD/mojobox/sources) · **dsh:** 0.2.0-rc.2

*repository returns 404 as of 2026-10-26*

### [eva-inspired-theme](https://github.com/WhatCannotBeSaid/eva-inspired-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=eva-inspired-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="eva-inspired-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=eva-inspired-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EVA-Inspired-Theme / NERV 闸门 — a Neon Genesis Evangelion skin for DeepSeek Harness. Two fully designed modes: Title Card (light) and Central Dogma (dark). 55 measured tokens over one removable override layer…

```sh
dsh plugin --profile web add github:WhatCannotBeSaid/eva-inspired-theme
```

**Repo:** [WhatCannotBeSaid/eva-inspired-theme](https://github.com/WhatCannotBeSaid/eva-inspired-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/WhatCannotBeSaid/eva-inspired-theme/blob/HEAD/package.json)

### [fabric-theme-studio](https://github.com/BingChanCN/fabric-theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=fabric-theme-studio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="fabric-theme-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=fabric-theme-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Interactive theme studio and personalization showcase for DeepSeek Harness, built on Fabric.

```sh
dsh plugin --profile web add github:BingChanCN/fabric-theme-studio
```

**Repo:** [BingChanCN/fabric-theme-studio](https://github.com/BingChanCN/fabric-theme-studio) · **Package:** [`@dsh-do/fabric-theme-studio`](https://www.npmjs.com/package/@dsh-do/fabric-theme-studio) · **dsh:** 0.1.0-rc.6

### [fairy-zzz-plugin](https://github.com/AssassinVIX/fairy-zzz-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=fairy-zzz-plugin&scheme=dark"><img src="https://raw.githubusercontent.com/AssassinVIX/fairy-zzz-plugin/HEAD/assets/hero.png" width="360" alt="fairy-zzz-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=fairy-zzz-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Zenless Zone Zero Fairy skin for the DSH Web UI: H.D.D boot animation, animated eye core with a usage bubble (balance, today's spend, peak/valley pricing), time-of-day greeting line, idle blink and glitch, thinking eyelid, plus optional local GPT-SoVITS voice.

```sh
dsh plugin --profile web add github:AssassinVIX/fairy-zzz-plugin
```

**Repo:** [AssassinVIX/fairy-zzz-plugin](https://github.com/AssassinVIX/fairy-zzz-plugin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/AssassinVIX/fairy-zzz-plugin/blob/HEAD/client.js)

### [ferii-dsh-wallpaper](https://github.com/ferii-87/ferii-dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ferii-dsh-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ferii-dsh-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ferii-dsh-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background image for the DeepSeek Harness Web UI: upload a local image, keep it on the Harness host, and show it behind the window with original/clear/balanced/soft effects.

```sh
dsh plugin --profile web add github:ferii-87/ferii-dsh-wallpaper
```

**Repo:** [ferii-87/ferii-dsh-wallpaper](https://github.com/ferii-87/ferii-dsh-wallpaper) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ferii-87/ferii-dsh-wallpaper/blob/HEAD/package.json)

### [ferrari-dark-theme](https://github.com/hwhmz2008/ferrari-dark-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ferrari-dark-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ferrari-dark-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ferrari-dark-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ferrari-inspired Dark Luxury theme for the DeepSeek Harness Web GUI: a persistent Cordis plugin that restyles the interface with a dark precision/performance visual language.

```sh
dsh plugin --profile web add github:hwhmz2008/ferrari-dark-theme
```

**Repo:** [hwhmz2008/ferrari-dark-theme](https://github.com/hwhmz2008/ferrari-dark-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [plugin/src-theme.js#--dsw-tokens](https://github.com/hwhmz2008/ferrari-dark-theme/blob/HEAD/plugin/src-theme.js)

### [freestyle-dsh-theme](https://github.com/suzike/dsh-freestyle-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=freestyle-dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="freestyle-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=freestyle-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dsh theme studio: OKLCH theme proposals and a designer that persists across restarts.

```sh
dsh plugin --profile web add github:suzike/dsh-freestyle-theme
```

**Repo:** [suzike/dsh-freestyle-theme](https://github.com/suzike/dsh-freestyle-theme) · **License:** BSD-3-Clause · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/suzike/dsh-freestyle-theme/blob/HEAD/package.json)

### [furina-dsh-theme](https://github.com/TanPass/furina-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=furina-dsh-theme&scheme=dark"><img src="https://raw.githubusercontent.com/TanPass/furina-dsh-theme/HEAD/docs/screenshot-hydro-iris.png" width="360" alt="furina-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=furina-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《原神》芙宁娜 / Fontaine theme for the DeepSeek Harness Web GUI — three skins, freely switchable wallpapers, translucent glass, an in-page settings section, a replaceable Furina agent preset and a themed startup splash.

```sh
dsh plugin --profile web add github:TanPass/furina-dsh-theme
```

**Repo:** [TanPass/furina-dsh-theme](https://github.com/TanPass/furina-dsh-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [client/theme.css#--dsw-tokens](https://github.com/TanPass/furina-dsh-theme/blob/HEAD/client/theme.css)

### [goodpostidea-dsh-skin](https://github.com/goodpostidea-tech/deepseek-harness-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=goodpostidea-dsh-skin&scheme=dark"><img src="https://raw.githubusercontent.com/goodpostidea-tech/deepseek-harness-skin/main/docs/coding.png" width="360" alt="goodpostidea-dsh-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=goodpostidea-dsh-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Selectable Web GUI skins with paired light/dark token overrides, backgrounds, and a settings-row picker.

```sh
dsh plugin --profile web add github:goodpostidea-tech/deepseek-harness-skin
```

**Repo:** [goodpostidea-tech/deepseek-harness-skin](https://github.com/goodpostidea-tech/deepseek-harness-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/goodpostidea-tech/deepseek-harness-skin/blob/HEAD/package.json)

### [gord-dsh-saber-theme](https://github.com/nightosong/gord-dsh-saber-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=gord-dsh-saber-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="gord-dsh-saber-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=gord-dsh-saber-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Saber Ice Atelier theme for DeepSeek Harness Desktop and Web

```sh
dsh plugin --profile web add github:nightosong/gord-dsh-saber-theme
```

**Repo:** [nightosong/gord-dsh-saber-theme](https://github.com/nightosong/gord-dsh-saber-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/nightosong/gord-dsh-saber-theme/blob/HEAD/package.json)

### [lawson-fuji-skin](https://github.com/kk0421/lawson-fuji-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=lawson-fuji-skin&scheme=dark"><img src="https://raw.githubusercontent.com/kk0421/lawson-fuji-skin/HEAD/docs/preview.jpg" width="360" alt="lawson-fuji-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=lawson-fuji-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Lawson-at-dusk Mount Fuji glass/material theme with nine finishes, edge and light effects, color/glass controls, quotes, weather, and a cinematic startup animation for DeepSeek Harness

```sh
dsh plugin --profile web add github:kk0421/lawson-fuji-skin
```

**Repo:** [kk0421/lawson-fuji-skin](https://github.com/kk0421/lawson-fuji-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/kk0421/lawson-fuji-skin/blob/HEAD/client.js)

### [MahoutsukaiNoYoru-DSH-Skin](https://github.com/AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=MahoutsukaiNoYoru-DSH-Skin&scheme=dark"><img src="https://raw.githubusercontent.com/AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin/HEAD/screenshots/03-start-page.jpg" width="360" alt="MahoutsukaiNoYoru-DSH-Skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=MahoutsukaiNoYoru-DSH-Skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Witch on the Holy Night theme for the DeepSeek Harness Web UI - full-screen visual-novel skin with original-style menus, three characters with sprites and expressions, day/night BGM, and an ending sequence. 《魔法使之夜》DSH 皮肤。

```sh
dsh plugin --profile web add github:AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin
```

**Repo:** [AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin](https://github.com/AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin) · **dsh:** 0.1.7-rc.2 · **Proof:** [skin/lib/client.js#--dsw-tokens](https://github.com/AvalonskyAfar/MahoutsukaiNoYoru-DSH-Skin/blob/HEAD/skin/lib/client.js)

### [mbcc-console-dsh-theme](https://github.com/Yeshengsheng416/mbcc-console-dsh-theme/tree/HEAD/mbcc-console-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=mbcc-console-dsh-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Yeshengsheng416/mbcc-console-dsh-theme/HEAD/refs/demo_hero.png" width="360" alt="mbcc-console-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=mbcc-console-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

无期迷途同人向MBCC控制台风格的DSH主题，请勿商用，请勿盈利

```sh
dsh plugin --profile web add github:Yeshengsheng416/mbcc-console-dsh-theme
```

**Repo:** [Yeshengsheng416/mbcc-console-dsh-theme](https://github.com/Yeshengsheng416/mbcc-console-dsh-theme/tree/HEAD/mbcc-console-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [mbcc-console-theme/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Yeshengsheng416/mbcc-console-dsh-theme/blob/HEAD/mbcc-console-theme/package.json)

### [muse-plush-skin](https://github.com/zhule33-cmyk/muse-plush-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=muse-plush-skin&scheme=dark"><img src="https://raw.githubusercontent.com/zhule33-cmyk/muse-plush-skin/HEAD/preview/dark.png" width="360" alt="muse-plush-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=muse-plush-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Muse Plush skin for the DeepSeek Harness Web GUI: powder-blue pile over the whole window, belly-beige bubbles with fuzzy edges, brass buttons, and a small plush Muse lounging on the composer. Light and dark.

```sh
dsh plugin --profile web add github:zhule33-cmyk/muse-plush-skin
```

**Repo:** [zhule33-cmyk/muse-plush-skin](https://github.com/zhule33-cmyk/muse-plush-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/zhule33-cmyk/muse-plush-skin/blob/HEAD/client.js)

### [my-cozy-dsh](https://github.com/juliiiiiiiu/my-cozy-dsh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=my-cozy-dsh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="my-cozy-dsh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=my-cozy-dsh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Desk Scene skin for the DeepSeek Harness desktop window: client-side CSS and decorations.

```sh
dsh plugin --profile web add github:juliiiiiiiu/my-cozy-dsh
```

**Repo:** [juliiiiiiiu/my-cozy-dsh](https://github.com/juliiiiiiiu/my-cozy-dsh) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/juliiiiiiiu/my-cozy-dsh/blob/HEAD/client.js)

### [native-glass-skin](https://github.com/NianwYue/native-glass-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=native-glass-skin&scheme=dark"><img src="https://raw.githubusercontent.com/NianwYue/native-glass-skin/HEAD/docs/preview-home.png" width="360" alt="native-glass-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=native-glass-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH desktop skin: Native Glass - frosted composer & popovers over a translucent backdrop. Pure CSS/images, no hooks, no code.

```sh
dsh plugin --profile web add github:NianwYue/native-glass-skin
```

**Repo:** [NianwYue/native-glass-skin](https://github.com/NianwYue/native-glass-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [native-glass/skin.css#--dsw-tokens](https://github.com/NianwYue/native-glass-skin/blob/HEAD/native-glass/skin.css)

### [ocean-wave-theme](https://github.com/johnsonspirit/ocean-wave-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ocean-wave-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ocean-wave-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ocean-wave-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated ocean waves with a whale swimming behind the page, plus translucent surfaces.

```sh
dsh plugin --profile web add github:johnsonspirit/ocean-wave-theme
```

**Repo:** [johnsonspirit/ocean-wave-theme](https://github.com/johnsonspirit/ocean-wave-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/johnsonspirit/ocean-wave-theme/blob/HEAD/package.json)

### [onedark-dsh-theme](https://github.com/songwenhao/onedark-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=onedark-dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="onedark-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=onedark-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

One Dark Pro themes for DeepSeek Harness: three faithful dark flavors (One Dark Pro, Darker, Night Flat) registered into DSH's theme runtime with a picker row in Settings, ChatGPT-style elevated code blocks and the blue-gray One Dark syntax palette

```sh
dsh plugin --profile web add github:songwenhao/onedark-dsh-theme
```

**Repo:** [songwenhao/onedark-dsh-theme](https://github.com/songwenhao/onedark-dsh-theme) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/songwenhao/onedark-dsh-theme/blob/HEAD/package.json)

### [painted-screens](https://github.com/meihaoyangfang/painted-screens)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=painted-screens&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="painted-screens preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=painted-screens&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

画屏 · PAINTED SCREENS — a growing set of switchable skins for the DSH Web UI (DeepSeek Harness). One plugin, many themes with their own 110-token palettes, brand marks, composer docks and boot screens; a draggable floating switcher changes skins live and remembers the choice.

```sh
dsh plugin --profile web add github:meihaoyangfang/painted-screens
```

**Repo:** [meihaoyangfang/painted-screens](https://github.com/meihaoyangfang/painted-screens) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/meihaoyangfang/painted-screens/blob/HEAD/package.json)

### [paper-skin](https://github.com/AidenWanggitgit/paper-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=paper-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="paper-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=paper-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A scholarly journal-desk skin for DeepSeek Harness: Nature, Science, IEEE and Elsevier covers, manuscript stages, and a professional editorial letter behind the conversation.

```sh
dsh plugin --profile web add github:AidenWanggitgit/paper-skin
```

**Repo:** [AidenWanggitgit/paper-skin](https://github.com/AidenWanggitgit/paper-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/AidenWanggitgit/paper-skin/blob/HEAD/package.json)

### [Rhine-Lab-Codex-Theme](https://github.com/Galaxy-2001/Rhine-Lab-Codex-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=Rhine-Lab-Codex-Theme&scheme=dark"><img src="https://raw.githubusercontent.com/Galaxy-2001/Rhine-Lab-Codex-Theme/HEAD/docs/media/full-demo-cover.png" width="360" alt="Rhine-Lab-Codex-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=Rhine-Lab-Codex-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

莱茵生命风格的 Windows Codex 动态主题，支持聊天与设置页背景、循环动画和可选 Skill。

```sh
dsh plugin --profile web add github:Galaxy-2001/Rhine-Lab-Codex-Theme
```

**Repo:** [Galaxy-2001/Rhine-Lab-Codex-Theme](https://github.com/Galaxy-2001/Rhine-Lab-Codex-Theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [dsh/skins/rhine-lab/skin.css#--dsw-tokens](https://github.com/Galaxy-2001/Rhine-Lab-Codex-Theme/blob/HEAD/dsh/skins/rhine-lab/skin.css)

### [sakura-afternoon-skin](https://github.com/zampie/sakura-afternoon-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=sakura-afternoon-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="sakura-afternoon-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=sakura-afternoon-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sakura-afternoon (樱色午后) skin for the DSH Web UI: pastel sakura palettes for both light and dark themes, a falling-petal overlay with a soft vignette, a header petal toggle and a General-settings master switch.

```sh
dsh plugin --profile web add github:zampie/sakura-afternoon-skin
```

**Repo:** [zampie/sakura-afternoon-skin](https://github.com/zampie/sakura-afternoon-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/zampie/sakura-afternoon-skin/blob/HEAD/client.js)

### [silk-background](https://github.com/z21for99/silk-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=silk-background&scheme=dark"><img src="https://raw.githubusercontent.com/z21for99/silk-background/main/screenshots/screenshot-1.png" width="360" alt="silk-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=silk-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

WebGL Silk shader wallpaper plus glass --dsw-alias-* overlays: dim/vivid/off modes, seven palettes, and a live RGB picker.

```sh
dsh plugin --profile web add github:z21for99/silk-background
```

**Repo:** [z21for99/silk-background](https://github.com/z21for99/silk-background) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/z21for99/silk-background/blob/HEAD/client.js)

### [skins](https://github.com/iasiv5/skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Modular DSH Web skin pack with official fallback, OpenBMC and UEFI appearances, and verified stable-Release updates

```sh
dsh plugin --profile web add github:iasiv5/skins
```

**Repo:** [iasiv5/skins](https://github.com/iasiv5/skins) · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-11-02*

### [solarized-dsh-theme](https://github.com/zhijun-dai/Solarized-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=solarized-dsh-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="solarized-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=solarized-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Solarized and Selenized palettes registered into the theme runtime, with a Settings picker and code-block colors.

```sh
dsh plugin --profile web add github:zhijun-dai/Solarized-dsh-theme
```

**Repo:** [zhijun-dai/Solarized-dsh-theme](https://github.com/zhijun-dai/Solarized-dsh-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhijun-dai/Solarized-dsh-theme/blob/HEAD/package.json)

### [theme-studio](https://github.com/FelixJiashengFu/theme-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=theme-studio&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="theme-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=theme-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Five app-wide themes for DeepSeek Harness: warm sunset, calm forest, midnight neon, pixel arcade, and the built-in default. Switch instantly and remember your choice.

```sh
dsh plugin --profile web add github:FelixJiashengFu/theme-studio
```

**Repo:** [FelixJiashengFu/theme-studio](https://github.com/FelixJiashengFu/theme-studio) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/FelixJiashengFu/theme-studio/blob/HEAD/package.json)

### [ui-song-theme](https://github.com/yunfei07/dsh-song-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ui-song-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ui-song-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ui-song-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Song-inspired light and dark theme: silk-paper surfaces, celadon accents, and CJK serif headings.

```sh
dsh plugin --profile web add github:yunfei07/dsh-song-ui
```

**Repo:** [yunfei07/dsh-song-ui](https://github.com/yunfei07/dsh-song-ui) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/yunfei07/dsh-song-ui/blob/HEAD/package.json)

### [united_nation_skin_deepseek_harness](https://github.com/muzapar00/united_nation_skin_deepseek_harness)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=united_nation_skin_deepseek_harness&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="united_nation_skin_deepseek_harness preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=united_nation_skin_deepseek_harness&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

United Nations — a UN-style theme for DeepSeek Harness with a 7,000-language picker and 128 translated interfaces.

```sh
dsh plugin --profile web add github:muzapar00/united_nation_skin_deepseek_harness
```

**Repo:** [muzapar00/united_nation_skin_deepseek_harness](https://github.com/muzapar00/united_nation_skin_deepseek_harness) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/muzapar00/united_nation_skin_deepseek_harness/blob/HEAD/package.json)

### [va-11-skin](https://github.com/Z4DFL/va-11-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=va-11-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="va-11-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=va-11-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

VA-11 HALL-A neon skin plugin for DeepSeek Harness

```sh
dsh plugin --profile web add github:Z4DFL/va-11-skin
```

**Repo:** [Z4DFL/va-11-skin](https://github.com/Z4DFL/va-11-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Z4DFL/va-11-skin/blob/HEAD/package.json)

### [weibo-wallpaper-dsh-plugin](https://github.com/Zhiye-Tang/weibo-wallpaper-dsh-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=weibo-wallpaper-dsh-plugin&scheme=dark"><img src="https://raw.githubusercontent.com/Zhiye-Tang/weibo-wallpaper-dsh-plugin/HEAD/docs/social-preview.png" width="360" alt="weibo-wallpaper-dsh-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=weibo-wallpaper-dsh-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把微博博主的相册内容变成 DSH(DeepSeek Harness)Web 界面壁纸的宿主插件(含多博主、按月归档、历史回填、三种显示模式)

```sh
dsh plugin --profile web add github:Zhiye-Tang/weibo-wallpaper-dsh-plugin
```

**Repo:** [Zhiye-Tang/weibo-wallpaper-dsh-plugin](https://github.com/Zhiye-Tang/weibo-wallpaper-dsh-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [plugins/zly-wallpaper-engine/index.cjs#--dsw-tokens](https://github.com/Zhiye-Tang/weibo-wallpaper-dsh-plugin/blob/HEAD/plugins/zly-wallpaper-engine/index.cjs)

### [wenfang-themes](https://github.com/zhangcaiqian/wenfang-themes/tree/HEAD/packages/dsh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=wenfang-themes&scheme=dark"><img src="https://raw.githubusercontent.com/zhangcaiqian/wenfang-themes/HEAD/packages/dsh/assets/screenshots/dsh-market.png" width="360" alt="wenfang-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=wenfang-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wenfang · 文房六色 — theme series source, Codex adapter and DeepSeek Harness theme plugin.

```sh
dsh plugin --profile web add github:zhangcaiqian/wenfang-themes
```

**Repo:** [zhangcaiqian/wenfang-themes](https://github.com/zhangcaiqian/wenfang-themes/tree/HEAD/packages/dsh) · **dsh:** 0.2.2-rc.1 · **Proof:** [packages/dsh/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhangcaiqian/wenfang-themes/blob/HEAD/packages/dsh/package.json)

### [whalechan-dsh-theme](https://github.com/online111111/whalechan-dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=whalechan-dsh-theme&scheme=dark"><img src="https://raw.githubusercontent.com/online111111/whalechan-dsh-theme/HEAD/theme/control-fanart/hero-agent-mode-16.png" width="360" alt="whalechan-dsh-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=whalechan-dsh-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Unofficial Whale-chan community fan-art theme for DeepSeek Harness

```sh
dsh plugin --profile web add github:online111111/whalechan-dsh-theme
```

**Repo:** [online111111/whalechan-dsh-theme](https://github.com/online111111/whalechan-dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [integrations/dsh-web-skin/whalechan-harness/skin.css#--dsw-tokens](https://github.com/online111111/whalechan-dsh-theme/blob/HEAD/integrations/dsh-web-skin/whalechan-harness/skin.css)

### [zephyr-theme](https://github.com/AYGYSKY/zephyr-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=zephyr-theme&scheme=dark"><img src="https://raw.githubusercontent.com/AYGYSKY/zephyr-theme/HEAD/preview/palette.png" width="360" alt="zephyr-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=zephyr-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Zephyr (防风) interface theme for DeepSeek Harness: cold-teal palette, character backdrop on the blank page and drifting snow.

```sh
dsh plugin --profile web add github:AYGYSKY/zephyr-theme
```

**Repo:** [AYGYSKY/zephyr-theme](https://github.com/AYGYSKY/zephyr-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [theme.css#--dsw-tokens](https://github.com/AYGYSKY/zephyr-theme/blob/HEAD/theme.css)

### [zero-one-lingjie-theme](https://github.com/XiaoSiKe/zero-one-lingjie-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=zero-one-lingjie-theme&scheme=dark"><img src="https://raw.githubusercontent.com/XiaoSiKe/zero-one-lingjie-theme/HEAD/docs/screenshots/desktop-preview.jpg" width="360" alt="zero-one-lingjie-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=zero-one-lingjie-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

零一·凌界｜零一 AI 日新社专属 DSH 黑白机械终端主题，含动态数据雨与桌面入场衔接

```sh
dsh plugin --profile web add github:XiaoSiKe/zero-one-lingjie-theme
```

**Repo:** [XiaoSiKe/zero-one-lingjie-theme](https://github.com/XiaoSiKe/zero-one-lingjie-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/XiaoSiKe/zero-one-lingjie-theme/blob/HEAD/src/theme.css)

## Skins

Theme and skin listings that restyle the dsh Web UI.

### [arknits-background-plugin](https://github.com/xxxxxs-ssdd/arknits-background-plugin/tree/HEAD/dsh-client-ui-arknights-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=arknits-background-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="arknits-background-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=arknits-background-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

一个适用于deepseek-harness的明日方舟背景插件

```sh
dsh plugin --profile web add github:xxxxxs-ssdd/arknits-background-plugin
```

**Repo:** [xxxxxs-ssdd/arknits-background-plugin](https://github.com/xxxxxs-ssdd/arknits-background-plugin/tree/HEAD/dsh-client-ui-arknights-background) · **dsh:** 0.1.0-rc.8 · **Proof:** [dsh-client-ui-arknights-background/package.json#dsh.client](https://github.com/xxxxxs-ssdd/arknits-background-plugin/blob/HEAD/dsh-client-ui-arknights-background/package.json)

### [ATRI-Theme-DSH](https://github.com/DKthreeFR/ATRI-Theme-DSH/tree/HEAD/dsh-client-ui-atri)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ATRI-Theme-DSH&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ATRI-Theme-DSH preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ATRI-Theme-DSH&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ATRI 亚托莉主题的DeepSeepk Harnesss装饰

```sh
dsh plugin --profile web add github:DKthreeFR/ATRI-Theme-DSH
```

**Repo:** [DKthreeFR/ATRI-Theme-DSH](https://github.com/DKthreeFR/ATRI-Theme-DSH/tree/HEAD/dsh-client-ui-atri) · **dsh:** 0.1.0-rc.6 · **Proof:** [dsh-client-ui-atri/package.json#dsh.client](https://github.com/DKthreeFR/ATRI-Theme-DSH/blob/HEAD/dsh-client-ui-atri/package.json)

### [background-plugin](https://github.com/cjz-wr/background-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=background-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="background-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=background-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background plugin: durable background image/video preference, General settings row, and document presenter

```sh
dsh plugin --profile web add github:cjz-wr/background-plugin
```

**Repo:** [cjz-wr/background-plugin](https://github.com/cjz-wr/background-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/cjz-wr/background-plugin/blob/HEAD/package.json)

### [Cyberpunk-theme-for-dsh](https://github.com/GGbao-114/Cyberpunk-theme-for-dsh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=Cyberpunk-theme-for-dsh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="Cyberpunk-theme-for-dsh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=Cyberpunk-theme-for-dsh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk 2077 red/neon fork of the Night City theme for DeepSeek Harness Web UI — neon red × cyan × green identity, base64-embedded Ryzes & Cyberpunk fonts, CYBERPUNK 2077 INFECTING boot screen, Tab 'relic virus' session switcher (left 120° arc + hacker terminal), green code-rain particles. Forked from

```sh
dsh plugin --profile web add github:GGbao-114/Cyberpunk-theme-for-dsh
```

**Repo:** [GGbao-114/Cyberpunk-theme-for-dsh](https://github.com/GGbao-114/Cyberpunk-theme-for-dsh) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/GGbao-114/Cyberpunk-theme-for-dsh/blob/HEAD/package.json)

### [deepseek-harness-animated-skin](https://github.com/bangbang-PPT/deepseek-harness-animated-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-animated-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-animated-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-animated-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated Web UI background skin with video or still wallpapers, a floating control panel, and built-in WebM clips.

```sh
dsh plugin --profile web add github:bangbang-PPT/deepseek-harness-animated-skin
```

**Repo:** [bangbang-PPT/deepseek-harness-animated-skin](https://github.com/bangbang-PPT/deepseek-harness-animated-skin) · **dsh:** 0.1.0-rc.6

### [deepseek-harness-background](https://github.com/HaoyueQin/deepseek-harness-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background image plugin for the DeepSeek Harness web GUI: upload a local picture or paste an image URL, and render it behind the whole app surface with adjustable opacity, scrim, panel transparency and frosted-glass blur.

```sh
dsh plugin --profile web add github:HaoyueQin/deepseek-harness-background
```

**Repo:** [HaoyueQin/deepseek-harness-background](https://github.com/HaoyueQin/deepseek-harness-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/HaoyueQin/deepseek-harness-background/blob/HEAD/package.json)

### [DeepSeek-Harness-Breathing-BG](https://github.com/CharserHH/DeepSeek-Harness-Breathing-BG)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DeepSeek-Harness-Breathing-BG&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DeepSeek-Harness-Breathing-BG preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DeepSeek-Harness-Breathing-BG&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Web ambient backdrop: a dot-wave breathing light over the conversation background, colored and paced by harness activity

```sh
dsh plugin --profile web add github:CharserHH/DeepSeek-Harness-Breathing-BG
```

**Repo:** [CharserHH/DeepSeek-Harness-Breathing-BG](https://github.com/CharserHH/DeepSeek-Harness-Breathing-BG) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/CharserHH/DeepSeek-Harness-Breathing-BG/blob/HEAD/package.json)

### [deepseek-harness-custom-background](https://github.com/vonPaulison/deepseek-harness-custom-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-custom-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-custom-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-custom-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web 界面自定义背景插件：主界面/边栏/顶栏三区域独立背景、拖拽定位、不透明度 0-100、主题色、圆角、缩放，附健壮定位与内置诊断

```sh
dsh plugin --profile web add github:vonPaulison/deepseek-harness-custom-background
```

**Repo:** [vonPaulison/deepseek-harness-custom-background](https://github.com/vonPaulison/deepseek-harness-custom-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/vonPaulison/deepseek-harness-custom-background/blob/HEAD/package.json)

### [deepseek-harness-skin-zdram](https://github.com/Zdram/deepseek-harness-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin-zdram&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-skin-zdram preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-skin-zdram&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Anime background skin for the DeepSeek Harness Web UI

```sh
dsh plugin --profile web add github:Zdram/deepseek-harness-skin
```

**Repo:** [Zdram/deepseek-harness-skin](https://github.com/Zdram/deepseek-harness-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Zdram/deepseek-harness-skin/blob/HEAD/package.json)

### [deepseek-harness-tool-palette](https://github.com/lizhecome/deepseek-harness-tool-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-tool-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-tool-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-tool-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Progressive tool discovery and per-agent unlocking for DeepSeek Harness

```sh
dsh plugin --profile web add github:lizhecome/deepseek-harness-tool-palette
```

**Repo:** [lizhecome/deepseek-harness-tool-palette](https://github.com/lizhecome/deepseek-harness-tool-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/lizhecome/deepseek-harness-tool-palette/blob/HEAD/package.json)

### [DeepSeek-Harness-yizi-themes](https://github.com/laoduu/DeepSeek-Harness-yizi-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DeepSeek-Harness-yizi-themes&scheme=dark"><img src="https://raw.githubusercontent.com/laoduu/DeepSeek-Harness-yizi-themes/HEAD/assets/dsh-yizi-themes.png" width="360" alt="DeepSeek-Harness-yizi-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DeepSeek-Harness-yizi-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

为 DeepSeek Harness（dsh）Web UI 提供的 19 个精品风格主题，完整移植自 YiziMarkdown 的设计语言。

```sh
dsh plugin --profile web add github:laoduu/DeepSeek-Harness-yizi-themes
```

**Repo:** [laoduu/DeepSeek-Harness-yizi-themes](https://github.com/laoduu/DeepSeek-Harness-yizi-themes) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/laoduu/DeepSeek-Harness-yizi-themes/blob/HEAD/package.json)

### [deepseek-skin-studio](https://github.com/JueMing2049/deepseek-skin-studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-skin-studio&scheme=dark"><img src="https://raw.githubusercontent.com/JueMing2049/deepseek-skin-studio/HEAD/docs/images/galaxy.png" width="360" alt="deepseek-skin-studio preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-skin-studio&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 换肤工作室：一张图一套皮肤。三通道注入（书签/CDP/原生插件）+ 可视化工坊 + 13 套内置主题 + DSH-SKIN-SPEC 导出。社区项目。

```sh
dsh plugin --profile web add github:JueMing2049/deepseek-skin-studio
```

**Repo:** [JueMing2049/deepseek-skin-studio](https://github.com/JueMing2049/deepseek-skin-studio) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.kind+name+displayName+description+version+compat+category+entry](https://github.com/JueMing2049/deepseek-skin-studio/blob/HEAD/package.json)

### [deepseek-style-theme](https://github.com/Lichtspur/deepseek-style-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-style-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-style-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-style-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek official-home style theme: fluid particle background, glass sidebar, glass composer, frosted header, running-subagent progress panel, and DeepSeek brand link for the dsh web GUI

```sh
dsh plugin --profile web add github:Lichtspur/deepseek-style-theme
```

**Repo:** [Lichtspur/deepseek-style-theme](https://github.com/Lichtspur/deepseek-style-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Lichtspur/deepseek-style-theme/blob/HEAD/package.json)

### [dph-endfield-theme](https://github.com/thjyy/dph-endfield-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dph-endfield-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dph-endfield-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dph-endfield-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Unofficial industrial Endfield-inspired theme bundle for DeepSeek Harness Web.

```sh
dsh plugin --profile web add github:thjyy/dph-endfield-theme
```

**Repo:** [thjyy/dph-endfield-theme](https://github.com/thjyy/dph-endfield-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/thjyy/dph-endfield-theme/blob/HEAD/package.json)

### [ds-mobile-skin](https://github.com/wenyixiaoqingnian/ds-mobile-skin/tree/HEAD/plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ds-mobile-skin&scheme=dark"><img src="https://raw.githubusercontent.com/wenyixiaoqingnian/ds-mobile-skin/HEAD/docs/screenshot-mobile-home.png" width="360" alt="ds-mobile-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ds-mobile-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Mobile DeepSeek-app look for DSH Web GUI + dsh-token-viewer billing patch

```sh
dsh plugin --profile web add github:wenyixiaoqingnian/ds-mobile-skin
```

**Repo:** [wenyixiaoqingnian/ds-mobile-skin](https://github.com/wenyixiaoqingnian/ds-mobile-skin/tree/HEAD/plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [plugin/package.json#dsh.bundle](https://github.com/wenyixiaoqingnian/ds-mobile-skin/blob/HEAD/plugin/package.json)

### [DSH Obsidian Prism](https://github.com/daniei-chen/dsh-obsidian-prism)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH+Obsidian+Prism&scheme=dark"><img src="https://raw.githubusercontent.com/daniei-chen/dsh-obsidian-prism/v0.0.7/docs/images/prism-home.jpg" width="360" alt="DSH Obsidian Prism preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH+Obsidian+Prism&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

An independently maintained Obsidian Prism adaptation for DeepSeek Harness with persistent horizon effects, pixel companions and native theme settings.

```sh
dsh plugin --profile web add https://github.com/daniei-chen/dsh-obsidian-prism/releases/download/v0.0.7/dsh-obsidian-prism-0.0.7.tgz
```

**Repo:** [daniei-chen/dsh-obsidian-prism](https://github.com/daniei-chen/dsh-obsidian-prism) · **License:** GPL-3.0-only · **dsh:** 0.2.2-rc.5

*The author tested the v0.0.7 package on Windows with Harness 0.2.2-rc.5. This submission does not claim marketplace verification. Derived from RMvdesi/obsidian-prism.*

### [dsh_Rhine_Lab_theme](https://github.com/ReLuckyLucy/dsh-Rhine-Lab-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh_Rhine_Lab_theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh_Rhine_Lab_theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh_Rhine_Lab_theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Arknights Rhine Lab archive-terminal reconstruction for the DeepSeek Harness Web GUI, with reversible deep styling and restrained institutional HUD

```sh
dsh plugin --profile web add github:ReLuckyLucy/dsh-Rhine-Lab-theme
```

**Repo:** [ReLuckyLucy/dsh-Rhine-Lab-theme](https://github.com/ReLuckyLucy/dsh-Rhine-Lab-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ReLuckyLucy/dsh-Rhine-Lab-theme/blob/HEAD/package.json)

### [dsh_theme_terraria](https://github.com/10086ggqq/dsh_theme_terraria)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh_theme_terraria&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh_theme_terraria preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh_theme_terraria&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Terraria pixel theme for the DeepSeek Harness Web UI: a self-contained frontend that replaces the served dist, with the Guide NPC dialog, character-creation mode select, quest HUD, 8-bit sound feedback, and wallpaper system.

```sh
dsh plugin --profile web add github:10086ggqq/dsh_theme_terraria
```

**Repo:** [10086ggqq/dsh_theme_terraria](https://github.com/10086ggqq/dsh_theme_terraria) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/10086ggqq/dsh_theme_terraria/blob/HEAD/package.json)

### [dsh-815-skin](https://github.com/lengduan/dsh-815-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-815-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-815-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-815-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

1945 终战皮肤：陈坚《公元一九四五年九月九日九时》作为 DeepSeek Harness Web 背景

```sh
dsh plugin --profile web add github:lengduan/dsh-815-skin
```

**Repo:** [lengduan/dsh-815-skin](https://github.com/lengduan/dsh-815-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/vj815.module.css#--dsw-tokens](https://github.com/lengduan/dsh-815-skin/blob/HEAD/src/client/vj815.module.css)

### [dsh-aemeath-skin](https://github.com/Rhongomyniadz/dsh-aemeath-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aemeath-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hot-pluggable Aemeath (Wuthering Waves fan) skin for the dsh web GUI: pink mecha palette, heart-shaped tacet mark, and user-provided wallpapers

```sh
dsh plugin --profile web add github:Rhongomyniadz/dsh-aemeath-skin
```

**Repo:** [Rhongomyniadz/dsh-aemeath-skin](https://github.com/Rhongomyniadz/dsh-aemeath-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/aemeath.css#--dsw-tokens](https://github.com/Rhongomyniadz/dsh-aemeath-skin/blob/HEAD/src/client/aemeath.css)

### [dsh-amadeus-skin](https://github.com/justintangsysu/dsh-amadeus-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-amadeus-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-amadeus-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-amadeus-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Amadeus (Steins;Gate 0) static skin for the dsh web GUI: Future Gadget Lab scene + Kurisu portrait layered under the native Harness UI

```sh
dsh plugin --profile web add github:justintangsysu/dsh-amadeus-skin
```

**Repo:** [justintangsysu/dsh-amadeus-skin](https://github.com/justintangsysu/dsh-amadeus-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/justintangsysu/dsh-amadeus-skin/blob/HEAD/package.json)

### [dsh-angelina-theme](https://github.com/Demigod-cyber/dsh-angelina-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelina-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-angelina-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelina-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

直到大地变成一颗酸橙 · Angelina 浅蓝主题：持久化主题插件，每次启动自动生效。

```sh
dsh plugin --profile web add github:Demigod-cyber/dsh-angelina-theme
```

**Repo:** [Demigod-cyber/dsh-angelina-theme](https://github.com/Demigod-cyber/dsh-angelina-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Demigod-cyber/dsh-angelina-theme/blob/HEAD/package.json)

### [dsh-angelsanddemon-fatesumphony-skin](https://github.com/zhangyuzhangyu233/dsh-angelsanddemon-fatesumphony-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelsanddemon-fatesumphony-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-angelsanddemon-fatesumphony-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-angelsanddemon-fatesumphony-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web 皮肤：《弹丸论破：天魔命曲》同人游戏素材全量皮肤。

```sh
dsh plugin --profile web add github:zhangyuzhangyu233/dsh-angelsanddemon-fatesumphony-skin
```

**Repo:** [zhangyuzhangyu233/dsh-angelsanddemon-fatesumphony-skin](https://github.com/zhangyuzhangyu233/dsh-angelsanddemon-fatesumphony-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/zhangyuzhangyu233/dsh-angelsanddemon-fatesumphony-skin/blob/HEAD/client.js)

### [dsh-anime-skins](https://github.com/ZRTBdSS/dsh-anime-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-skins&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-anime-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH anime skin manager: 6 skins, custom message layout, floating menus and theme-adaptive UI overrides.

```sh
dsh plugin --profile web add github:ZRTBdSS/dsh-anime-skins
```

**Repo:** [ZRTBdSS/dsh-anime-skins](https://github.com/ZRTBdSS/dsh-anime-skins) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/ZRTBdSS/dsh-anime-skins/blob/HEAD/package.json)

### [dsh-atom-commune-skin](https://github.com/dingdongji-hub/dsh-atom-commune-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-atom-commune-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-atom-commune-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-atom-commune-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

公社 (Commune) theme for the DeepSeek Harness Web UI — atompunk / Soviet monumental-building background, rose-red UI, yellow hammer-&-sickle & atom accents.

```sh
dsh plugin --profile web add github:dingdongji-hub/dsh-atom-commune-skin
```

**Repo:** [dingdongji-hub/dsh-atom-commune-skin](https://github.com/dingdongji-hub/dsh-atom-commune-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/dingdongji-hub/dsh-atom-commune-skin/blob/HEAD/package.json)

### [dsh-aurora-bg](https://github.com/KUNTING0701/dsh-aurora-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 官网风格动态极光背景：深蓝流体光斑 + 金色流纹 + 粒子网格，随 dsh 启动自动加载

```sh
dsh plugin --profile web add github:KUNTING0701/dsh-aurora-bg
```

**Repo:** [KUNTING0701/dsh-aurora-bg](https://github.com/KUNTING0701/dsh-aurora-bg) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/KUNTING0701/dsh-aurora-bg/blob/HEAD/lib/client.js)

### [dsh-aurora-theme](https://github.com/seekerwxy/dsh-aurora-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aurora-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aurora-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 动态插件：深黑冷色调主题 + 星网/极光背景 + 动态/静态背景模式开关

```sh
dsh plugin --profile web add github:seekerwxy/dsh-aurora-theme
```

**Repo:** [seekerwxy/dsh-aurora-theme](https://github.com/seekerwxy/dsh-aurora-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/seekerwxy/dsh-aurora-theme/blob/HEAD/package.json)

### [dsh-background](https://github.com/leavestring/awesome-dsh-background-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background&scheme=dark"><img src="https://raw.githubusercontent.com/leavestring/awesome-dsh-background-plugin/main/screenshots/dark-mode-image.png" width="360" alt="dsh-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background settings plugin: upload a local image or switch aurora, ember, and paper presets, with live opacity, mask, blur, and fit controls.

```sh
dsh plugin --profile web add github:leavestring/awesome-dsh-background-plugin
```

**Repo:** [leavestring/awesome-dsh-background-plugin](https://github.com/leavestring/awesome-dsh-background-plugin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/leavestring/awesome-dsh-background-plugin/blob/HEAD/lib/client.js)

### [dsh-background-carousel](https://github.com/MM071022/dsh-ui-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-carousel&scheme=dark"><img src="https://raw.githubusercontent.com/manjiayu20071022/dsh-ui-background/main/screenshots/01-panel-open.png" width="360" alt="dsh-background-carousel preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-carousel&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Web UI background carousel: local or URL images, blur, dark overlay, glass, fill modes, plus chat and sidebar font controls.

```sh
dsh plugin --profile web add github:MM071022/dsh-ui-background
```

**Repo:** [MM071022/dsh-ui-background](https://github.com/MM071022/dsh-ui-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/MM071022/dsh-ui-background/blob/HEAD/package.json)

### [dsh-background-image](https://github.com/rumeng-ming/dsh-background-image)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-image&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-image preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-image&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background plugin for the DeepSeek Harness Web GUI: gradient presets, solid colors, image URLs and local images with opacity and size controls

```sh
dsh plugin --profile web add github:rumeng-ming/dsh-background-image
```

**Repo:** [rumeng-ming/dsh-background-image](https://github.com/rumeng-ming/dsh-background-image) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/rumeng-ming/dsh-background-image/blob/HEAD/package.json)

### [dsh-background-lcohvnet](https://github.com/lcohvne-tomorin/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-lcohvnet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-lcohvnet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-lcohvnet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background wallpaper for the DeepSeek Harness chat page — upload a local image or paste an image link, tune opacity and brightness, scope to chat area or full screen.

```sh
dsh plugin --profile web add github:lcohvne-tomorin/dsh-background
```

**Repo:** [lcohvne-tomorin/dsh-background](https://github.com/lcohvne-tomorin/dsh-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/lcohvne-tomorin/dsh-background/blob/HEAD/lib/client.js)

### [dsh-background-snowinkk](https://github.com/SnoWinKK/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-snowinkk&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-background-snowinkk preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-background-snowinkk&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background wallpaper for the DSH desktop UI: image + overlay, configured via ~/.config/dsh-background/config.json.

```sh
dsh plugin --profile web add github:SnoWinKK/dsh-background
```

**Repo:** [SnoWinKK/dsh-background](https://github.com/SnoWinKK/dsh-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SnoWinKK/dsh-background/blob/HEAD/package.json)

### [dsh-beauty-skins](https://github.com/XieRW/dsh-beauty-skins/tree/HEAD/tree/packages/client/ui-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-beauty-skins&scheme=dark"><img src="https://raw.githubusercontent.com/XieRW/dsh-beauty-skins/HEAD/docs/screenshot.png" width="360" alt="dsh-beauty-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-beauty-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 DeepSeek Harness 用的美女系列皮肤：设置里从 哲风壁纸 拉预览网格，点一张即应用，配色从壁纸提取。支持动态壁纸，也保留自定义选图。

```sh
dsh plugin --profile web add github:XieRW/dsh-beauty-skins
```

**Repo:** [XieRW/dsh-beauty-skins](https://github.com/XieRW/dsh-beauty-skins/tree/HEAD/tree/packages/client/ui-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [tree/packages/client/ui-theme/package.json#dsh.client](https://github.com/XieRW/dsh-beauty-skins/blob/HEAD/tree/packages/client/ui-theme/package.json)

### [dsh-bg-beautify](https://github.com/halosb/dsh-bg-beautify)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-beautify&scheme=dark"><img src="https://raw.githubusercontent.com/halosb/dsh-bg-beautify/HEAD/docs/screenshots/demo-1.png" width="360" alt="dsh-bg-beautify preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-beautify&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background image and translucent panels for the DeepSeek Harness web UI, with a live settings page.

```sh
dsh plugin --profile web add github:halosb/dsh-bg-beautify
```

**Repo:** [halosb/dsh-bg-beautify](https://github.com/halosb/dsh-bg-beautify) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/halosb/dsh-bg-beautify/blob/HEAD/package.json)

### [dsh-bg-carousel](https://github.com/Jonah-Wu23/dsh-bg-carousel)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-carousel&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-carousel preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-carousel&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 背景轮播：把背景换成用户上传的图片并自动轮播

```sh
dsh plugin --profile web add github:Jonah-Wu23/dsh-bg-carousel
```

**Repo:** [Jonah-Wu23/dsh-bg-carousel](https://github.com/Jonah-Wu23/dsh-bg-carousel) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Jonah-Wu23/dsh-bg-carousel/blob/HEAD/lib/client.js)

### [dsh-bg-image](https://github.com/lyh9712/dsh-bg-image)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-image&scheme=dark"><img src="https://raw.githubusercontent.com/lyh9712/dsh-bg-image/HEAD/docs/screenshot.png" width="360" alt="dsh-bg-image preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-image&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 背景图插件（成品版，带设置界面）：选图/填 URL/本地图片/透明度/模糊度，设置持久化在浏览器 localStorage

```sh
dsh plugin --profile web add github:lyh9712/dsh-bg-image
```

**Repo:** [lyh9712/dsh-bg-image](https://github.com/lyh9712/dsh-bg-image) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/lyh9712/dsh-bg-image/blob/HEAD/package.json)

### [dsh-bg-image-mhwww](https://github.com/mhwww/DSH-Wallpaper-Engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-image-mhwww&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-image-mhwww preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-image-mhwww&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background image for the DeepSeek Harness web UI (theme token overlay + settings card)

```sh
dsh plugin --profile web add github:mhwww/DSH-Wallpaper-Engine
```

**Repo:** [mhwww/DSH-Wallpaper-Engine](https://github.com/mhwww/DSH-Wallpaper-Engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/mhwww/DSH-Wallpaper-Engine/blob/HEAD/lib/client.js)

### [dsh-bg-plugin](https://github.com/xiaoxingyuemiao/dsh-bg-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 自定义背景插件：为 DSH Web GUI 应用远程 URL 图片或本地图片作为背景，支持清晰度/压暗/模糊调节，设置面板保持默认外观。

```sh
dsh plugin --profile web add github:xiaoxingyuemiao/dsh-bg-plugin
```

**Repo:** [xiaoxingyuemiao/dsh-bg-plugin](https://github.com/xiaoxingyuemiao/dsh-bg-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/xiaoxingyuemiao/dsh-bg-plugin/blob/HEAD/client.js)

### [dsh-bg-skin](https://github.com/jinzhengen964-cmyk/dsh-bg-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

背景皮肤：将 DSH 界面背景替换为随插件分发的默认图片（assets/ds.jpeg，安装即用），可选 imagePath 覆盖，缺图自动回退默认皮肤。

```sh
dsh plugin --profile web add github:jinzhengen964-cmyk/dsh-bg-skin
```

**Repo:** [jinzhengen964-cmyk/dsh-bg-skin](https://github.com/jinzhengen964-cmyk/dsh-bg-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/jinzhengen964-cmyk/dsh-bg-skin/blob/HEAD/lib/client.js)

### [dsh-bg-tool](https://github.com/H-table/dsh-bg-tool)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-tool&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bg-tool preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bg-tool&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persistent rembg GPU background-removal tool (remove_background) for DeepSeek Harness, in the dsh-vision-toolkit bundle form.

```sh
dsh plugin --profile web add github:H-table/dsh-bg-tool
```

**Repo:** [H-table/dsh-bg-tool](https://github.com/H-table/dsh-bg-tool) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/H-table/dsh-bg-tool/blob/HEAD/package.json)

### [dsh-bgwall](https://github.com/hubo980205/dsh-bgwall-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bgwall&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bgwall preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bgwall&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

背景图片墙 (Background Wall)：把 DeepSeek Harness Web 界面背景换成任意图片（远程 URL 或服务器本地文件），支持透明度、模糊与铺放方式调节。控制面板位于「设置 → 背景图片」。

```sh
dsh plugin --profile web add github:hubo980205/dsh-bgwall-plugin
```

**Repo:** [hubo980205/dsh-bgwall-plugin](https://github.com/hubo980205/dsh-bgwall-plugin) · **License:** MIT · **Package:** [`dsh-bgwall-plugin`](https://www.npmjs.com/package/dsh-bgwall-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/hubo980205/dsh-bgwall-plugin/blob/HEAD/package.json)

### [dsh-bloom-theme](https://github.com/webkubor/dsh-bloom-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bloom-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-bloom-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-bloom-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness (DSH) 主题插件：Bloom 莫兰迪配色 4 变体（雾蓝/朱砂/花瓣/涟漪），OKLCH 调色，明暗双主题，顶栏一键切换，全部达 WCAG AA

```sh
dsh plugin --profile web add github:webkubor/dsh-bloom-theme
```

**Repo:** [webkubor/dsh-bloom-theme](https://github.com/webkubor/dsh-bloom-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/webkubor/dsh-bloom-theme/blob/HEAD/lib/client.js)

### [dsh-capsule-skin](https://github.com/DawnCloud1213/dsh-capsule-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-capsule-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-capsule-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-capsule-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper skin with capsule sidebar chrome and wallpaper-derived theme colors.

```sh
dsh plugin --profile web add github:DawnCloud1213/dsh-capsule-skin
```

**Repo:** [DawnCloud1213/dsh-capsule-skin](https://github.com/DawnCloud1213/dsh-capsule-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/DawnCloud1213/dsh-capsule-skin/blob/HEAD/package.json)

### [dsh-cerrda-theme](https://github.com/Cerrda/dsh-cerrda-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cerrda-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cerrda-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cerrda-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deployment-level static web plugin for DSH: cerrda dark re-theme of the DeepSeek Harness Web GUI (rose/purple oklch, Liquid Glass composer, Silk WebGL2 background, Sora/Fraunces/JetBrains Mono). Install with: dsh plugin --profile web add dsh-cerrda-theme

```sh
dsh plugin --profile web add github:Cerrda/dsh-cerrda-theme
```

**Repo:** [Cerrda/dsh-cerrda-theme](https://github.com/Cerrda/dsh-cerrda-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Cerrda/dsh-cerrda-theme/blob/HEAD/lib/client.js)

### [dsh-chat-skin-bg](https://github.com/yuemingyue1119-lune/dsh-chat-skin/tree/HEAD/dsh-chat-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-chat-skin-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-chat-skin-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Chat-area background skin: image wallpaper with brightness controls that leave the rest of the UI chrome alone.

```sh
dsh plugin --profile web add github:yuemingyue1119-lune/dsh-chat-skin
```

**Repo:** [yuemingyue1119-lune/dsh-chat-skin](https://github.com/yuemingyue1119-lune/dsh-chat-skin/tree/HEAD/dsh-chat-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [dsh-chat-skin/package.json#dsh.client](https://github.com/yuemingyue1119-lune/dsh-chat-skin/blob/HEAD/dsh-chat-skin/package.json)

### [dsh-claude-theme-kc0ed](https://github.com/kc0ed/dsh-claude-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-kc0ed&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-claude-theme-kc0ed preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-claude-theme-kc0ed&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude 主题：Cherry Studio Claude 社区主题（igeekbb/Cherry-Studio-Claude-theme）移植到 DSH 变量体系——米白/炭灰配色、SF Pro Rounded + 霞鹜文楷字体、cordis 插件面板气泡卡片（尖角尾巴）+ 设置页开关。

```sh
dsh plugin --profile web add github:kc0ed/dsh-claude-theme
```

**Repo:** [kc0ed/dsh-claude-theme](https://github.com/kc0ed/dsh-claude-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kc0ed/dsh-claude-theme/blob/HEAD/package.json)

### [dsh-client-ui-m3-theme](https://github.com/DarkskyX15/dsh-client-ui-m3-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-m3-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-m3-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-m3-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Material 3 theme plugin for DeepSeek Harness: full M3 token mapping (light/dark palettes with per-mode chroma) + settings panel with primary color picker, presets and preview

```sh
dsh plugin --profile web add github:DarkskyX15/dsh-client-ui-m3-theme
```

**Repo:** [DarkskyX15/dsh-client-ui-m3-theme](https://github.com/DarkskyX15/dsh-client-ui-m3-theme) · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-10-26*

### [dsh-client-ui-skin-claude](https://github.com/PAKIKNOWLEDGE/dsh-client-ui-skin-claude)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-claude&scheme=dark"><img src="https://raw.githubusercontent.com/PAKIKNOWLEDGE/dsh-client-ui-skin-claude/HEAD/preview/light.png" width="360" alt="dsh-client-ui-skin-claude preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-claude&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Claude-style dark skin for the DeepSeek Harness web GUI: charcoal panels and warm clay accent.

```sh
dsh plugin --profile web add github:PAKIKNOWLEDGE/dsh-client-ui-skin-claude
```

**Repo:** [PAKIKNOWLEDGE/dsh-client-ui-skin-claude](https://github.com/PAKIKNOWLEDGE/dsh-client-ui-skin-claude) · **License:** MIT · **Package:** [`@dsh-external/dsh-client-ui-skin-claude`](https://www.npmjs.com/package/@dsh-external/dsh-client-ui-skin-claude) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/PAKIKNOWLEDGE/dsh-client-ui-skin-claude/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-cottage](https://github.com/crack-time/dsh-client-ui-skin-cottage)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-cottage&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-cottage preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-cottage&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pastoral cottage skin for the DSH web GUI: full-screen wallpaper with frosted-glass panels

```sh
dsh plugin --profile web add github:crack-time/dsh-client-ui-skin-cottage
```

**Repo:** [crack-time/dsh-client-ui-skin-cottage](https://github.com/crack-time/dsh-client-ui-skin-cottage) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/crack-time/dsh-client-ui-skin-cottage/blob/HEAD/package.json)

### [dsh-client-ui-skin-denia](https://github.com/Ewnscat-ya/dsh-client-ui-skin-denia)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-denia&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-denia preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-denia&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Denia (Wuthering Waves) themed skin with bubble-and-chain ornaments and void-star palette for the dsh web GUI

```sh
dsh plugin --profile web add github:Ewnscat-ya/dsh-client-ui-skin-denia
```

**Repo:** [Ewnscat-ya/dsh-client-ui-skin-denia](https://github.com/Ewnscat-ya/dsh-client-ui-skin-denia) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Ewnscat-ya/dsh-client-ui-skin-denia/blob/HEAD/package.json)

### [dsh-client-ui-skin-jarvis](https://github.com/YiCheng-Zzz/dsh-client-ui-skin-jarvis)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-jarvis&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-jarvis preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-jarvis&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Jarvis blue-tech HUD skin for the DSH web GUI: deep blue-black palette, ice-cyan neon tokens, glass panels, HUD corners, and a breathing J.A.R.V.I.S. watermark that answers FOR YOU, SIR, ALWAYS while the agent thinks.

```sh
dsh plugin --profile web add github:YiCheng-Zzz/dsh-client-ui-skin-jarvis
```

**Repo:** [YiCheng-Zzz/dsh-client-ui-skin-jarvis](https://github.com/YiCheng-Zzz/dsh-client-ui-skin-jarvis) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/YiCheng-Zzz/dsh-client-ui-skin-jarvis/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-priestess](https://github.com/Sealessland/dsh-client-ui-skin-priestess)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-priestess&scheme=dark"><img src="https://raw.githubusercontent.com/Sealessland/dsh-client-ui-skin-priestess/main/assets/priestess-dark.webp" width="360" alt="dsh-client-ui-skin-priestess preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-priestess&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Priestess dual-theme skin for the dsh Web UI: night portrait with graphite glass, light portrait with cool-white glass.

```sh
dsh plugin --profile web add github:Sealessland/dsh-client-ui-skin-priestess
```

**Repo:** [Sealessland/dsh-client-ui-skin-priestess](https://github.com/Sealessland/dsh-client-ui-skin-priestess) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Sealessland/dsh-client-ui-skin-priestess/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-qingxiao](https://github.com/taoser258/dsh-client-ui-skin-qingxiao)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-qingxiao&scheme=dark"><img src="https://raw.githubusercontent.com/taoser258/dsh-client-ui-skin-qingxiao/HEAD/preview/screen-dark.png" width="360" alt="dsh-client-ui-skin-qingxiao preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-qingxiao&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Qingxiao (Wuthering Waves) themed skin with ice-blue/jade/moon-white palette, sword-light motes and user-swappable background for the dsh web GUI

```sh
dsh plugin --profile web add github:taoser258/dsh-client-ui-skin-qingxiao
```

**Repo:** [taoser258/dsh-client-ui-skin-qingxiao](https://github.com/taoser258/dsh-client-ui-skin-qingxiao) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/taoser258/dsh-client-ui-skin-qingxiao/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-real-madrid](https://github.com/alexfengrui/dsh-client-ui-skin-real-madrid)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-real-madrid&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-real-madrid preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-real-madrid&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Real Madrid dual-mode skin for DeepSeek Harness: Bernabéu night stadium for dark, white-kit pinstripes with crest and 1902 layers for light. Unofficial fan work.

```sh
dsh plugin --profile web add github:alexfengrui/dsh-client-ui-skin-real-madrid
```

**Repo:** [alexfengrui/dsh-client-ui-skin-real-madrid](https://github.com/alexfengrui/dsh-client-ui-skin-real-madrid) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/alexfengrui/dsh-client-ui-skin-real-madrid/blob/HEAD/lib/client.js)

### [dsh-client-ui-skin-verdandi](https://github.com/Sddft97/dsh-client-ui-skin-verdandi)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-verdandi&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-verdandi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-verdandi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Verdandi White Vow skin for the DSH Web GUI: deep crimson navigation, bridal-white workspace, soft-gold knight details, and scoped plugin-safe surfaces.

```sh
dsh plugin --profile web add github:Sddft97/dsh-client-ui-skin-verdandi
```

**Repo:** [Sddft97/dsh-client-ui-skin-verdandi](https://github.com/Sddft97/dsh-client-ui-skin-verdandi) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Sddft97/dsh-client-ui-skin-verdandi/blob/HEAD/package.json)

### [dsh-client-ui-skins](https://github.com/caoyiwei850/dsh-client-ui-skins)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skins&scheme=dark"><img src="https://raw.githubusercontent.com/caoyiwei850/dsh-client-ui-skins/HEAD/assets/screenshots/mint-forest-dsh.jpg" width="360" alt="dsh-client-ui-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH skin plugin: built-in skins + custom image skins, pure client plugin (no source patch)

```sh
dsh plugin --profile web add github:caoyiwei850/dsh-client-ui-skins
```

**Repo:** [caoyiwei850/dsh-client-ui-skins](https://github.com/caoyiwei850/dsh-client-ui-skins) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/caoyiwei850/dsh-client-ui-skins/blob/HEAD/package.json)

### [dsh-client-ui-theme-manager](https://github.com/thooy/dsh-client-ui-theme-manager)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-theme-manager&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-theme-manager preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-theme-manager&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dream Skin theme manager for DeepSeek Harness Web: visual theme picker in Settings with custom theme create/import/export, background images, pause/resume. Never see the official palette flash on refresh.

```sh
dsh plugin --profile web add github:thooy/dsh-client-ui-theme-manager
```

**Repo:** [thooy/dsh-client-ui-theme-manager](https://github.com/thooy/dsh-client-ui-theme-manager) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/thooy/dsh-client-ui-theme-manager/blob/HEAD/package.json)

### [dsh-client-ui-wallpaper](https://github.com/Joeytisaly/dsh-client-ui-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper plugin for DeepSeek Harness web: a photo behind the web surface, set from General settings (Host /wallpaper route + browser apply over the --dsw-* token stylesheets)

```sh
dsh plugin --profile web add github:Joeytisaly/dsh-client-ui-wallpaper
```

**Repo:** [Joeytisaly/dsh-client-ui-wallpaper](https://github.com/Joeytisaly/dsh-client-ui-wallpaper) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/Joeytisaly/dsh-client-ui-wallpaper/blob/HEAD/package.json)

### [dsh-codex-theme](https://github.com/Lxd-Ashe/dsh-codex-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-codex-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Codex themes (light + dark) for the DSH web GUI as a configurable appearance plugin: maps codex-theme-v1 knobs onto the DSH --dsw-* token system and adds a Codex appearance settings section (colors, contrast, diff/skill semantic colors, UI/code fonts) persisted to settings.yaml.

```sh
dsh plugin --profile web add github:Lxd-Ashe/dsh-codex-theme
```

**Repo:** [Lxd-Ashe/dsh-codex-theme](https://github.com/Lxd-Ashe/dsh-codex-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Lxd-Ashe/dsh-codex-theme/blob/HEAD/lib/client.js)

### [dsh-colorschemes](https://github.com/hatanokokosa/dsh-colorschemes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-colorschemes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-colorschemes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-colorschemes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A DSH web GUI color-scheme plugin: a data-driven registry of themes (Catppuccin, Everforest, Nord) selectable from a settings row, with theme-adapted tooltips and hover cards. Add new schemes by dropping one file into ./schemes and rebuilding.

```sh
dsh plugin --profile web add github:hatanokokosa/dsh-colorschemes
```

**Repo:** [hatanokokosa/dsh-colorschemes](https://github.com/hatanokokosa/dsh-colorschemes) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/hatanokokosa/dsh-colorschemes/blob/HEAD/lib/client.js)

### [dsh-command-palette](https://github.com/hajimixiaojie/dsh-command-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-command-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-command-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-command-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A searchable command palette for DeepSeek Harness and its plugins

```sh
dsh plugin --profile web add github:hajimixiaojie/dsh-command-palette
```

**Repo:** [hajimixiaojie/dsh-command-palette](https://github.com/hajimixiaojie/dsh-command-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/hajimixiaojie/dsh-command-palette/blob/HEAD/package.json)

### [dsh-cool-theme](https://github.com/CoolTea001/dsh-cool-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cool-theme&scheme=dark"><img src="https://raw.githubusercontent.com/CoolTea001/dsh-cool-theme/HEAD/assets/previews/1.png" width="360" alt="dsh-cool-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cool-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A plugin for changing themes for DSH, with a number of popular default themes built in.

```sh
dsh plugin --profile web add github:CoolTea001/dsh-cool-theme
```

**Repo:** [CoolTea001/dsh-cool-theme](https://github.com/CoolTea001/dsh-cool-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/CoolTea001/dsh-cool-theme/blob/HEAD/lib/client.js)

### [dsh-cornell-classic-theme](https://github.com/leamonac0823/dsh-cornell-classic-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cornell-classic-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cornell-classic-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cornell-classic-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Cornell notebook workspace and task brief for DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:leamonac0823/dsh-cornell-classic-theme
```

**Repo:** [leamonac0823/dsh-cornell-classic-theme](https://github.com/leamonac0823/dsh-cornell-classic-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/leamonac0823/dsh-cornell-classic-theme/blob/HEAD/package.json)

### [dsh-crimson-theme](https://github.com/aze0695/dsh-crimson-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crimson-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-crimson-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-crimson-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

CRIMSON 暗夜流火 · 黑红金属质感主题皮肤 for DeepSeek Harness (DSH). Dark obsidian + crimson + gold metallic UI, with a floating control panel (on/off, glow, metal).

```sh
dsh plugin --profile web add github:aze0695/dsh-crimson-theme
```

**Repo:** [aze0695/dsh-crimson-theme](https://github.com/aze0695/dsh-crimson-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client](https://github.com/aze0695/dsh-crimson-theme/blob/HEAD/package.json)

### [dsh-custom-background](https://github.com/StarryHui/dsh-custom-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

自定义 DSH WebUI 背景：图库随机、自由拉伸裁切框、不透明度、高斯模糊、面板透明、多图交叉淡化轮播。

```sh
dsh plugin --profile web add github:StarryHui/dsh-custom-background
```

**Repo:** [StarryHui/dsh-custom-background](https://github.com/StarryHui/dsh-custom-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/index.js#--dsw-tokens](https://github.com/StarryHui/dsh-custom-background/blob/HEAD/lib/index.js)

### [dsh-custom-skin](https://github.com/SLin-code/dsh-custom-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom wallpapers and translucent skins for DeepSeek Harness Web

```sh
dsh plugin --profile web add github:SLin-code/dsh-custom-skin
```

**Repo:** [SLin-code/dsh-custom-skin](https://github.com/SLin-code/dsh-custom-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/SLin-code/dsh-custom-skin/blob/HEAD/package.json)

### [dsh-custom-skin-v587d](https://github.com/v587d/dsh-custom-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-skin-v587d&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-skin-v587d preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-skin-v587d&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI plugin: custom UI/code fonts plus theme selection (palettes ported from dsh-refined: Border / Nord / Twilight / GitHub / Atom One), live settings page, localStorage persistence.

```sh
dsh plugin --profile web add github:v587d/dsh-custom-skin
```

**Repo:** [v587d/dsh-custom-skin](https://github.com/v587d/dsh-custom-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/v587d/dsh-custom-skin/blob/HEAD/package.json)

### [dsh-custom-theme-import](https://github.com/Juryorca/dsh-custom-theme-import)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-import&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-theme-import preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-theme-import&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH WebUI theme manager: import, preview, use, refresh, and manage mainstream DSH skin packages, persisted on the host at ~/.dsh/dsh-custom-theme-import/library.json.

```sh
dsh plugin --profile web add github:Juryorca/dsh-custom-theme-import
```

**Repo:** [Juryorca/dsh-custom-theme-import](https://github.com/Juryorca/dsh-custom-theme-import) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Juryorca/dsh-custom-theme-import/blob/HEAD/package.json)

### [dsh-custom-wallpaper](https://github.com/FunctionHookTJU/dsh-custom-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 外观定制：主题色 / 背景色 / 壁纸（渐变·URL·本地图片）/ 面板不透明度 / 磨砂玻璃，设置自动持久化。

```sh
dsh plugin --profile web add github:FunctionHookTJU/dsh-custom-wallpaper
```

**Repo:** [FunctionHookTJU/dsh-custom-wallpaper](https://github.com/FunctionHookTJU/dsh-custom-wallpaper) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/FunctionHookTJU/dsh-custom-wallpaper/blob/HEAD/package.json)

### [dsh-custom-wallpaper-baihejia](https://github.com/baihejiangnan/dsh-custom-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-wallpaper-baihejia&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-custom-wallpaper-baihejia preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-custom-wallpaper-baihejia&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom wallpaper engine for the dsh web GUI: upload an image (client-side WebP/JPEG compression), frosted-glass blur, pane opacity, and auto font-color linkage.

```sh
dsh plugin --profile web add github:baihejiangnan/dsh-custom-wallpaper
```

**Repo:** [baihejiangnan/dsh-custom-wallpaper](https://github.com/baihejiangnan/dsh-custom-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.template.js#--dsw-tokens](https://github.com/baihejiangnan/dsh-custom-wallpaper/blob/HEAD/client.template.js)

### [dsh-cyberpunk-theme-zjwzjw10](https://github.com/zjwzjw1018-git/dsh-cyberpunk-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyberpunk-theme-zjwzjw10&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cyberpunk-theme-zjwzjw10 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyberpunk-theme-zjwzjw10&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk theme for the DeepSeek Harness Web UI

```sh
dsh plugin --profile web add github:zjwzjw1018-git/dsh-cyberpunk-theme
```

**Repo:** [zjwzjw1018-git/dsh-cyberpunk-theme](https://github.com/zjwzjw1018-git/dsh-cyberpunk-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zjwzjw1018-git/dsh-cyberpunk-theme/blob/HEAD/package.json)

### [dsh-decor-palette](https://github.com/uckkk/dsh-decor-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-decor-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-decor-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-decor-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

decorpalette：软装配色：按参数精确计算，返回明确建议。

```sh
dsh plugin --profile web add github:uckkk/dsh-decor-palette
```

**Repo:** [uckkk/dsh-decor-palette](https://github.com/uckkk/dsh-decor-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/uckkk/dsh-decor-palette/blob/HEAD/package.json)

### [dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deep-whale&scheme=dark"><img src="https://raw.githubusercontent.com/Small-tailqwq/dsh-deep-whale/main/maid-atelier/preview/dark.webp" width="360" alt="dsh-deep-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deep-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web whale-girl skin series (maid-atelier). Theme/skin-shaped third-party listing.

```sh
dsh plugin --profile web add github:Small-tailqwq/dsh-deep-whale
```

**Repo:** [Small-tailqwq/dsh-deep-whale](https://github.com/Small-tailqwq/dsh-deep-whale) · **License:** CC-BY-NC-SA-4.0 · **dsh:** 0.1.1-rc.2 · **Proof:** [maid-atelier/package.json#dsh.bundle](https://github.com/Small-tailqwq/dsh-deep-whale/blob/HEAD/maid-atelier/package.json)

### [dsh-deepseek-ui-skin](https://github.com/aslixzhou-byte/dsh-deepseek-ui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-ui-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-deepseek-ui-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-ui-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Minimal navy DeepSeek Web UI skin with light/dark and a left-to-right looping particle stream along the bottom.

```sh
dsh plugin --profile web add github:aslixzhou-byte/dsh-deepseek-ui-skin
```

**Repo:** [aslixzhou-byte/dsh-deepseek-ui-skin](https://github.com/aslixzhou-byte/dsh-deepseek-ui-skin) · **License:** CC-BY-NC-SA-4.0 · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/deepseek-whale.module.css#--dsw-tokens](https://github.com/aslixzhou-byte/dsh-deepseek-ui-skin/blob/HEAD/src/client/deepseek-whale.module.css)

### [dsh-dream-skin](https://github.com/RevolutionLA/dsh-dream-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dream-skin&scheme=dark"><img src="https://raw.githubusercontent.com/RevolutionLA/dsh-dream-skin/HEAD/docs/screenshots/preview.png" width="360" alt="dsh-dream-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dream-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 换肤插件 (Dream Skin for DeepSeek Harness): curated --dsw-alias-* theme presets, a custom translucent wallpaper with opacity/blur controls, theme-pack import/export + share links

```sh
dsh plugin --profile web add github:RevolutionLA/dsh-dream-skin
```

**Repo:** [RevolutionLA/dsh-dream-skin](https://github.com/RevolutionLA/dsh-dream-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/RevolutionLA/dsh-dream-skin/blob/HEAD/package.json)

### [dsh-dumpling-skin](https://github.com/uckkk/dsh-dumpling-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dumpling-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-dumpling-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dumpling-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dumplingskin：饺子皮用量：按参数返回面食制作方案。

```sh
dsh plugin --profile web add github:uckkk/dsh-dumpling-skin
```

**Repo:** [uckkk/dsh-dumpling-skin](https://github.com/uckkk/dsh-dumpling-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/uckkk/dsh-dumpling-skin/blob/HEAD/package.json)

### [dsh-elon-skin](https://github.com/kingOfSoySauce/dsh-elon-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-elon-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-elon-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-elon-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

滑动变祖 · 马圣皮肤：an opt-in adaptive reasoning slider skin for DeepSeek Harness

```sh
dsh plugin --profile web add github:kingOfSoySauce/dsh-elon-skin
```

**Repo:** [kingOfSoySauce/dsh-elon-skin](https://github.com/kingOfSoySauce/dsh-elon-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/kingOfSoySauce/dsh-elon-skin/blob/HEAD/package.json)

### [dsh-eva-theme-plugin](https://github.com/oceanxuikun/dsh-eva-theme-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-theme-plugin&scheme=dark"><img src="https://raw.githubusercontent.com/oceanxuikun/dsh-eva-theme-plugin/master/assets/screenshot01.png" width="360" alt="dsh-eva-theme-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-theme-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Evangelion-inspired Web UI themes: Unit-00, Unit-01, and Unit-02, with immersive backgrounds and mecha-style chrome.

```sh
dsh plugin --profile web add github:oceanxuikun/dsh-eva-theme-plugin
```

**Repo:** [oceanxuikun/dsh-eva-theme-plugin](https://github.com/oceanxuikun/dsh-eva-theme-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/oceanxuikun/dsh-eva-theme-plugin/blob/HEAD/package.json)

### [dsh-free-skins](https://github.com/0928OYX/dsh-free-skins/tree/HEAD/skin-gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-free-skins&scheme=dark"><img src="https://raw.githubusercontent.com/0928OYX/dsh-free-skins/HEAD/preview/session-shorekeeper-poster.jpg" width="360" alt="dsh-free-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-free-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 界面皮肤插件：原创免费皮肤 + 皮肤画廊 + 自定义对话区背景

```sh
dsh plugin --profile web add github:0928OYX/dsh-free-skins
```

**Repo:** [0928OYX/dsh-free-skins](https://github.com/0928OYX/dsh-free-skins/tree/HEAD/skin-gallery) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin-gallery/package.json#dsh.bundle](https://github.com/0928OYX/dsh-free-skins/blob/HEAD/skin-gallery/package.json)

### [dsh-FreeBackground](https://github.com/SkyM31/dsh-FreeBackground)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-FreeBackground&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-FreeBackground preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-FreeBackground&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dsh-FreeBackground — a WebUI background customizer for DeepSeek Harness: upload images or a folder, single-image or slideshow mode (sequential/random), image/UI opacity and blur controls, with light & dark theme support.

```sh
dsh plugin --profile web add github:SkyM31/dsh-FreeBackground
```

**Repo:** [SkyM31/dsh-FreeBackground](https://github.com/SkyM31/dsh-FreeBackground) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#dsh.client](https://github.com/SkyM31/dsh-FreeBackground/blob/HEAD/package.json)

### [dsh-gemini-m3e-theme](https://github.com/makajo/dsh-gemini-m3e-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gemini-m3e-theme&scheme=dark"><img src="https://raw.githubusercontent.com/makajo/dsh-gemini-m3e-theme/HEAD/docs/screenshots/dark.png" width="360" alt="dsh-gemini-m3e-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gemini-m3e-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Gemini-style Material 3 Expressive theme for DeepSeek Harness Web (persistent bundle).

```sh
dsh plugin --profile web add github:makajo/dsh-gemini-m3e-theme
```

**Repo:** [makajo/dsh-gemini-m3e-theme](https://github.com/makajo/dsh-gemini-m3e-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/makajo/dsh-gemini-m3e-theme/blob/HEAD/package.json)

### [dsh-gif-background](https://github.com/alcohol-101/dsh-gif-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gif-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-gif-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-gif-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Custom background (images / GIFs / animated wallpapers) plugin for the DeepSeek Harness (DSH) Web GUI: an enable switch plus a local asset library, with separate display mechanisms for the official theme and skin-center skins.

```sh
dsh plugin --profile web add github:alcohol-101/dsh-gif-background
```

**Repo:** [alcohol-101/dsh-gif-background](https://github.com/alcohol-101/dsh-gif-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [client/client.template.js#--dsw-tokens](https://github.com/alcohol-101/dsh-gif-background/blob/HEAD/client/client.template.js)

### [dsh-glassic-mist-theme](https://github.com/VlanTech/dsh-glassic-mist-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glassic-mist-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glassic-mist-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glassic-mist-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Glassic Mist 雾蓝主题：极浅雾蓝界面 + 云端动效背景 + 全弹窗毛玻璃质感；设置持久化开关 + /misttheme 命令

```sh
dsh plugin --profile web add github:VlanTech/dsh-glassic-mist-theme
```

**Repo:** [VlanTech/dsh-glassic-mist-theme](https://github.com/VlanTech/dsh-glassic-mist-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/VlanTech/dsh-glassic-mist-theme/blob/HEAD/package.json)

### [dsh-glassmorphism-theme](https://github.com/EdwardHamu/dsh-glassmorphism-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glassmorphism-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-glassmorphism-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-glassmorphism-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Glassmorphism theme layer for the DeepSeek Harness web UI.

```sh
dsh plugin --profile web add github:EdwardHamu/dsh-glassmorphism-theme
```

**Repo:** [EdwardHamu/dsh-glassmorphism-theme](https://github.com/EdwardHamu/dsh-glassmorphism-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/EdwardHamu/dsh-glassmorphism-theme/blob/HEAD/package.json)

### [dsh-hacker-terminal-theme](https://github.com/chengwill45-bot/dsh-hacker-terminal-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hacker-terminal-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hacker-terminal-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hacker-terminal-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A standalone hacker-terminal theme plugin for DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:chengwill45-bot/dsh-hacker-terminal-theme
```

**Repo:** [chengwill45-bot/dsh-hacker-terminal-theme](https://github.com/chengwill45-bot/dsh-hacker-terminal-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/chengwill45-bot/dsh-hacker-terminal-theme/blob/HEAD/lib/client.js)

### [dsh-home-ui](https://github.com/lehhair/dsh-home-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-home-ui&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-home-ui preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-home-ui&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Home-feed visual refinement: sidebar palette unified with the conversation and a soft gradient hairline.

```sh
dsh plugin --profile web add github:lehhair/dsh-home-ui
```

**Repo:** [lehhair/dsh-home-ui](https://github.com/lehhair/dsh-home-ui) · **License:** BSD-3-Clause · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/home-ui.css#--dsw-tokens](https://github.com/lehhair/dsh-home-ui/blob/HEAD/src/client/home-ui.css)

### [dsh-homepage-skin](https://github.com/changan0617/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-homepage-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-homepage-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-homepage-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Homepage-style chat background for DeepSeek Harness: deep-blue gradient, dot grid, and a digitile whale.

```sh
dsh plugin --profile web add github:changan0617/dsh-skin
```

**Repo:** [changan0617/dsh-skin](https://github.com/changan0617/dsh-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [harness-bg.css#--dsw-tokens](https://github.com/changan0617/dsh-skin/blob/HEAD/harness-bg.css)

### [dsh-hubble-theme](https://github.com/Socrates666/dsh-hubble-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hubble-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hubble-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hubble-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep-space skin for the DeepSeek Harness (dsh) web client: live daily Hubble imagery from NASA public APIs, procedural starfield, glass panels, hot-reloadable visual tuning — all through official Cordis extension points.

```sh
dsh plugin --profile web add github:Socrates666/dsh-hubble-theme
```

**Repo:** [Socrates666/dsh-hubble-theme](https://github.com/Socrates666/dsh-hubble-theme) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#dsh.client](https://github.com/Socrates666/dsh-hubble-theme/blob/HEAD/package.json)

### [dsh-hubu-theme](https://github.com/Amazing-XiaoLi/dsh-hubu-theme/tree/HEAD/hubu-floatball)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hubu-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Amazing-XiaoLi/dsh-hubu-theme/HEAD/assets/screenshot-dark.png" width="360" alt="dsh-hubu-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hubu-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 湖北大学主题插件：护眼淡绿背景主题（浅色/深色自适应 + 校训动画跟随）+ 校标悬浮球（DeepSeek 余额查询）

```sh
dsh plugin --profile web add github:Amazing-XiaoLi/dsh-hubu-theme
```

**Repo:** [Amazing-XiaoLi/dsh-hubu-theme](https://github.com/Amazing-XiaoLi/dsh-hubu-theme/tree/HEAD/hubu-floatball) · **dsh:** 0.1.0-rc.8 · **Proof:** [hubu-floatball/package.json#dsh.client](https://github.com/Amazing-XiaoLi/dsh-hubu-theme/blob/HEAD/hubu-floatball/package.json)

### [dsh-icon-theme](https://github.com/yzke/dsh-icon-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-icon-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-icon-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-icon-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Auto-detected, user-customizable icons for DeepSeek Harness settings and sidebar surfaces.

```sh
dsh plugin --profile web add github:yzke/dsh-icon-theme
```

**Repo:** [yzke/dsh-icon-theme](https://github.com/yzke/dsh-icon-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/yzke/dsh-icon-theme/blob/HEAD/package.json)

### [dsh-inkscreen-theme](https://github.com/Jimmyzwang-cloud/dsh-inkscreen-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-inkscreen-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-inkscreen-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-inkscreen-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: an ink-and-paper Apple-glass theme with editorial typography, conversation status tabs, a Conversation/Trace switch, and a handwritten jimmy brand.

```sh
dsh plugin --profile web add github:Jimmyzwang-cloud/dsh-inkscreen-theme
```

**Repo:** [Jimmyzwang-cloud/dsh-inkscreen-theme](https://github.com/Jimmyzwang-cloud/dsh-inkscreen-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Jimmyzwang-cloud/dsh-inkscreen-theme/blob/HEAD/lib/client.js)

### [dsh-kimino-theme](https://github.com/niiang/dsh-kimino-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kimino-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-kimino-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kimino-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kimi no Na wa (Your Name) theme for DeepSeek Harness Web GUI — dynamic Cordis plugin source (host + client halves) plus an installable dsh bundle, with wallpaper/logo assets

```sh
dsh plugin --profile web add github:niiang/dsh-kimino-theme
```

**Repo:** [niiang/dsh-kimino-theme](https://github.com/niiang/dsh-kimino-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin/kimino/skin.css#--dsw-tokens](https://github.com/niiang/dsh-kimino-theme/blob/HEAD/skin/kimino/skin.css)

### [dsh-Landscape-painting-themed-interface](https://github.com/Dahuangb/dsh-Landscape-painting-themed-interface/tree/HEAD/dsh-shanshui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Landscape-painting-themed-interface&scheme=dark"><img src="https://raw.githubusercontent.com/Dahuangb/dsh-Landscape-painting-themed-interface/HEAD/screenshots/dark-theme.png" width="360" alt="dsh-Landscape-painting-themed-interface preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Landscape-painting-themed-interface&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A dsh landscape painting themed background interface with a built-in theme time-following function, allowing you to set the theme to change according to the local sunrise and sunset times.

```sh
dsh plugin --profile web add github:Dahuangb/dsh-Landscape-painting-themed-interface
```

**Repo:** [Dahuangb/dsh-Landscape-painting-themed-interface](https://github.com/Dahuangb/dsh-Landscape-painting-themed-interface/tree/HEAD/dsh-shanshui-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [dsh-shanshui-skin/package.json#dsh.bundle](https://github.com/Dahuangb/dsh-Landscape-painting-themed-interface/blob/HEAD/dsh-shanshui-skin/package.json)

### [dsh-live-wallpaper](https://github.com/hinayoung23/dsh-live-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-live-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A dependency-free live wallpaper and theme center for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:hinayoung23/dsh-live-wallpaper
```

**Repo:** [hinayoung23/dsh-live-wallpaper](https://github.com/hinayoung23/dsh-live-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/hinayoung23/dsh-live-wallpaper/blob/HEAD/client.js)

### [dsh-local-background](https://github.com/luoyu-xingu/dsh-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-local-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-local-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-local-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Local-path wallpaper plugin: host-served background image with a theme-matched readability wash and a live Settings General preview.

```sh
dsh plugin --profile web add github:luoyu-xingu/dsh-background
```

**Repo:** [luoyu-xingu/dsh-background](https://github.com/luoyu-xingu/dsh-background) · **License:** MIT · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-macos-skin](https://github.com/hero-goblins/dsh-macos-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-macos-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-macos-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-macos-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

macOS desktop skin for the DeepSeek Harness web GUI + real-time plugin install/runtime error log panel (host route serves ~/.dsh/logs)

```sh
dsh plugin --profile web add github:hero-goblins/dsh-macos-skin
```

**Repo:** [hero-goblins/dsh-macos-skin](https://github.com/hero-goblins/dsh-macos-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/hero-goblins/dsh-macos-skin/blob/HEAD/package.json)

### [dsh-mario-pixel-skin](https://github.com/EachSheep/dsh-mario-pixel-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mario-pixel-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-mario-pixel-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mario-pixel-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

An unofficial Mario-inspired pixel-adventure skin for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:EachSheep/dsh-mario-pixel-skin
```

**Repo:** [EachSheep/dsh-mario-pixel-skin](https://github.com/EachSheep/dsh-mario-pixel-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [patches.css#--dsw-tokens](https://github.com/EachSheep/dsh-mario-pixel-skin/blob/HEAD/patches.css)

### [dsh-matrix-skin](https://github.com/emeryxu1-blip/dsh-matrix-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matrix-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Black-first Matrix hacker skin for DeepSeek Harness (DSH) Web with session-powered code rain and readable provider reasoning.

```sh
dsh plugin --profile web add github:emeryxu1-blip/dsh-matrix-skin
```

**Repo:** [emeryxu1-blip/dsh-matrix-skin](https://github.com/emeryxu1-blip/dsh-matrix-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [styles/matrix.css#--dsw-tokens](https://github.com/emeryxu1-blip/dsh-matrix-skin/blob/HEAD/styles/matrix.css)

### [dsh-matrix-skin-nicecx](https://github.com/nicecx/dsh-matrix-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-skin-nicecx&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matrix-skin-nicecx preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-skin-nicecx&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Matrix-style night-friendly dark skin for the dsh web GUI: near-black green background, ink-green monospace text, low-opacity digital rain (forces dark, no system-theme follow)

```sh
dsh plugin --profile web add github:nicecx/dsh-matrix-skin
```

**Repo:** [nicecx/dsh-matrix-skin](https://github.com/nicecx/dsh-matrix-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/matrix.module.css#--dsw-tokens](https://github.com/nicecx/dsh-matrix-skin/blob/HEAD/src/client/matrix.module.css)

### [dsh-matrix-theme](https://github.com/wuzhong962-alt/dsh-matrix-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-matrix-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-matrix-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Matrix / cyberpunk skin for the DeepSeek Harness (DSH) web GUI — a client plugin that overrides the design tokens with a green-on-black palette plus Matrix rain, CRT scanlines, a galaxy starfield, a

```sh
dsh plugin --profile web add github:wuzhong962-alt/dsh-matrix-theme
```

**Repo:** [wuzhong962-alt/dsh-matrix-theme](https://github.com/wuzhong962-alt/dsh-matrix-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/wuzhong962-alt/dsh-matrix-theme/blob/HEAD/package.json)

### [dsh-mcskin](https://github.com/DongDong1997/dsh-mcskin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mcskin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-mcskin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mcskin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Minecraft-themed skin for the DeepSeek Harness Web GUI. 6 themes (3 styles x 2 modes), with MC pixel-art icons, sidebar biome gradient, page-level MC decorations, and chest/sword/pickaxe control replacements.

```sh
dsh plugin --profile web add github:DongDong1997/dsh-mcskin
```

**Repo:** [DongDong1997/dsh-mcskin](https://github.com/DongDong1997/dsh-mcskin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/DongDong1997/dsh-mcskin/blob/HEAD/package.json)

### [dsh-minecraft-theme](https://github.com/SuperLS-X/dsh-minecraft-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minecraft-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-minecraft-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minecraft-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Minecraft 主题插件（DeepSeek Harness）：方块纹理背景铺满页面、像素字体、MC 风格按钮与点击音效、纹理导入与管理、音乐播放器（16 首 Minecraft 原声 + 本地音乐文件夹）。

```sh
dsh plugin --profile web add github:SuperLS-X/dsh-minecraft-theme
```

**Repo:** [SuperLS-X/dsh-minecraft-theme](https://github.com/SuperLS-X/dsh-minecraft-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SuperLS-X/dsh-minecraft-theme/blob/HEAD/package.json)

### [dsh-minecraft-theme-edmok](https://github.com/EDMOK/dsh-minecraft-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minecraft-theme-edmok&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-minecraft-theme-edmok preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-minecraft-theme-edmok&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hot-pluggable Minecraft Launcher pixel skin for the DeepSeek Harness Web GUI

```sh
dsh plugin --profile web add github:EDMOK/dsh-minecraft-theme
```

**Repo:** [EDMOK/dsh-minecraft-theme](https://github.com/EDMOK/dsh-minecraft-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/EDMOK/dsh-minecraft-theme/blob/HEAD/package.json)

### [dsh-model-palette](https://github.com/Jensen-Yao/dsh-model-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-model-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Global model command palette and provider/model configuration panel for DeepSeek Harness, with online capacity presets and optional OpenRouter media tools.

```sh
dsh plugin --profile web add github:Jensen-Yao/dsh-model-palette
```

**Repo:** [Jensen-Yao/dsh-model-palette](https://github.com/Jensen-Yao/dsh-model-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Jensen-Yao/dsh-model-palette/blob/HEAD/package.json)

### [dsh-model-palette-quanqqq](https://github.com/QuanQQQ/dsh-model-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-palette-quanqqq&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-model-palette-quanqqq preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-model-palette-quanqqq&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dense searchable model palette for DeepSeek Harness Web

```sh
dsh plugin --profile web add github:QuanQQQ/dsh-model-palette
```

**Repo:** [QuanQQQ/dsh-model-palette](https://github.com/QuanQQQ/dsh-model-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/QuanQQQ/dsh-model-palette/blob/HEAD/package.json)

### [dsh-mpkg-wallpaper](https://github.com/XHR666/dsh-mpkg-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mpkg-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-mpkg-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-mpkg-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 壁纸引擎 Wallpaper Engine mpkg 背景插件：浏览器内直接解析 .mpkg（preview.gif 动态背景/内嵌 mp4 视频/多时段切换），整屏统一虚化/对话框/弹层/遮罩独立虚化、镜头缩放平移、时钟、冲突检测。

```sh
dsh plugin --profile web add github:XHR666/dsh-mpkg-wallpaper
```

**Repo:** [XHR666/dsh-mpkg-wallpaper](https://github.com/XHR666/dsh-mpkg-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/XHR666/dsh-mpkg-wallpaper/blob/HEAD/lib/client.js)

### [dsh-naiwa-theme](https://github.com/DevourerM/dsh-naiwa-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-naiwa-theme&scheme=dark"><img src="https://raw.githubusercontent.com/DevourerM/dsh-naiwa-theme/HEAD/assets/naiwa-laugh-mark.png" width="360" alt="dsh-naiwa-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-naiwa-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Milk-frog Web theme: peek overlay, wordmark treatment, and send/complete sounds.

```sh
dsh plugin --profile web add github:DevourerM/dsh-naiwa-theme
```

**Repo:** [DevourerM/dsh-naiwa-theme](https://github.com/DevourerM/dsh-naiwa-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/DevourerM/dsh-naiwa-theme/blob/HEAD/package.json)

### [dsh-neo-skin](https://github.com/0nt-one/dsh-neo-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neo-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-neo-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-neo-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Neo-brutalism skin for DeepSeek Harness Web UI — stacks hard-border / high-contrast --dsw-alias-* token overrides (DS-native blue + black-white + green + orange) on top of the built-in light/dark palettes.

```sh
dsh plugin --profile web add github:0nt-one/dsh-neo-skin
```

**Repo:** [0nt-one/dsh-neo-skin](https://github.com/0nt-one/dsh-neo-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/0nt-one/dsh-neo-skin/blob/HEAD/package.json)

### [dsh-nothing-skin](https://github.com/shafuneko/dsh-nothing-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nothing-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-nothing-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nothing-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nothing Phone style skin for DeepSeek Harness Web — dot-matrix background, Space Grotesk/Mono typography, monochrome hierarchy, zero radius, signal red accent. Each feature is toggleable from Settings → Nothing Skin.

```sh
dsh plugin --profile web add github:shafuneko/dsh-nothing-skin
```

**Repo:** [shafuneko/dsh-nothing-skin](https://github.com/shafuneko/dsh-nothing-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/shafuneko/dsh-nothing-skin/blob/HEAD/package.json)

### [dsh-official-homepage-theme](https://github.com/JohnnyTing/dsh-official-homepage-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-official-homepage-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-official-homepage-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-official-homepage-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness官方首页主题插件，包含流体鼠标效果、弹性网格与动态小鱼。

```sh
dsh plugin --profile web add github:JohnnyTing/dsh-official-homepage-theme
```

**Repo:** [JohnnyTing/dsh-official-homepage-theme](https://github.com/JohnnyTing/dsh-official-homepage-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/JohnnyTing/dsh-official-homepage-theme/blob/HEAD/package.json)

### [dsh-oh-my-theme](https://github.com/zhxqc/dsh-oh-my-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-oh-my-theme&scheme=dark"><img src="https://raw.githubusercontent.com/zhxqc/dsh-oh-my-theme/HEAD/docs/assets/md-preview.png" width="360" alt="dsh-oh-my-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-oh-my-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme + file workspace plugin for DeepSeek Harness (dsh) web GUI: curated --dsw-alias-* skin palettes with live hover preview, @file mentions in the composer, a lazy-loading project file tree, and

```sh
dsh plugin --profile web add github:zhxqc/dsh-oh-my-theme
```

**Repo:** [zhxqc/dsh-oh-my-theme](https://github.com/zhxqc/dsh-oh-my-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhxqc/dsh-oh-my-theme/blob/HEAD/package.json)

### [dsh-opencode-palette](https://github.com/FeatherHunter/dsh-opencode-palette)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-opencode-palette&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-opencode-palette preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-opencode-palette&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 多主题引擎：完整支持 opencode TUI 全部 34 个主题（33 内置 + system）。数据驱动三层管线：主题 JSON → 颜色解析 → DSH 适配注入。

```sh
dsh plugin --profile web add github:FeatherHunter/dsh-opencode-palette
```

**Repo:** [FeatherHunter/dsh-opencode-palette](https://github.com/FeatherHunter/dsh-opencode-palette) · **dsh:** 0.1.1-rc.2 · **Proof:** [package/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/FeatherHunter/dsh-opencode-palette/blob/HEAD/package/package.json)

### [dsh-palenight-theme](https://github.com/youyli03/dsh-palenight-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-palenight-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-palenight-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-palenight-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persistent DeepSeek Palenight Theme for dsh — a dsh client bundle (survives restarts, unlike the dynamic-plugin form).

```sh
dsh plugin --profile web add github:youyli03/dsh-palenight-theme
```

**Repo:** [youyli03/dsh-palenight-theme](https://github.com/youyli03/dsh-palenight-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/youyli03/dsh-palenight-theme/blob/HEAD/package.json)

### [dsh-pixel-skin](https://github.com/ADAning/dsh-pixel-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pixel-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

8-bit pixel skin for the DeepSeek Harness web GUI: Fusion Pixel type, chunky CRT palette, hard-edged controls and scanlines.

```sh
dsh plugin --profile web add github:ADAning/dsh-pixel-skin
```

**Repo:** [ADAning/dsh-pixel-skin](https://github.com/ADAning/dsh-pixel-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/ADAning/dsh-pixel-skin/blob/HEAD/package.json)

### [dsh-pixel-ui](https://github.com/zhang66633/dsh-pixel-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-ui&scheme=dark"><img src="https://raw.githubusercontent.com/zhang66633/dsh-pixel-ui/HEAD/assets/preview-marble.png" width="360" alt="dsh-pixel-ui preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pixel-ui&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pixel skin for DeepSeek Harness with four palettes, pixel fonts, and CRT scanlines.

```sh
dsh plugin --profile web add github:zhang66633/dsh-pixel-ui
```

**Repo:** [zhang66633/dsh-pixel-ui](https://github.com/zhang66633/dsh-pixel-ui) · **License:** MIT · **Package:** [`dsh-pixel-ui`](https://www.npmjs.com/package/dsh-pixel-ui) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhang66633/dsh-pixel-ui/blob/HEAD/package.json)

### [dsh-plugin-background](https://github.com/gameswu/dsh-plugin-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Per-area Web GUI backgrounds for conversation, trajectory, sidebar, and settings with image or video groups and local files.

```sh
dsh plugin --profile web add github:gameswu/dsh-plugin-background
```

**Repo:** [gameswu/dsh-plugin-background](https://github.com/gameswu/dsh-plugin-background) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/gameswu/dsh-plugin-background/blob/HEAD/package.json)

### [dsh-plugin-background-haozhu11](https://github.com/haozhu11/dsh-plugin-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-haozhu11&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-background-haozhu11 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-haozhu11&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Background image plugin for the DeepSeek Harness web UI (dsh web): pick a local image as the whole-UI background, adjust a theme-aware matte, or clear it anytime.

```sh
dsh plugin --profile web add github:haozhu11/dsh-plugin-background
```

**Repo:** [haozhu11/dsh-plugin-background](https://github.com/haozhu11/dsh-plugin-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/haozhu11/dsh-plugin-background/blob/HEAD/package.json)

### [dsh-plugin-background-image](https://github.com/Voyage-He/dsh-background-image)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-image&scheme=dark"><img src="https://raw.githubusercontent.com/Voyage-He/dsh-plugin-background-image/HEAD/demo/screenshot-2.png" width="360" alt="dsh-plugin-background-image preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-image&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 界面背景图片插件：网络/本地图片与预设渐变背景，支持开关、透明度调节、沉浸式全屏或仅对话区域显示。

```sh
dsh plugin --profile web add github:Voyage-He/dsh-background-image
```

**Repo:** [Voyage-He/dsh-background-image](https://github.com/Voyage-He/dsh-background-image) · **License:** MIT · **Package:** [`dsh-plugin-background-image`](https://www.npmjs.com/package/dsh-plugin-background-image) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Voyage-He/dsh-background-image/blob/HEAD/package.json)

### [dsh-plugin-background-tasks](https://github.com/yaopushen/dsh-plugin-background-tasks)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-tasks&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-background-tasks preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-background-tasks&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Seam-aligned background command execution for DeepSeek Harness — run_command via ctx.shell under the session sandbox policy, auto-promotion into ctx.jobs

```sh
dsh plugin --profile web add github:yaopushen/dsh-plugin-background-tasks
```

**Repo:** [yaopushen/dsh-plugin-background-tasks](https://github.com/yaopushen/dsh-plugin-background-tasks) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/yaopushen/dsh-plugin-background-tasks/blob/HEAD/package.json)

### [dsh-plugin-gemini-theme](https://github.com/dingyi580/dsh-plugin-gemini-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-gemini-theme&scheme=dark"><img src="https://raw.githubusercontent.com/dingyi580/dsh-plugin-gemini-theme/HEAD/assets/hero-dark.png" width="360" alt="dsh-plugin-gemini-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-gemini-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Gemini-styled skin for the DeepSeek Harness web client: one stylesheet layered over the --dsw-* tokens, no DOM of its own

```sh
dsh plugin --profile web add github:dingyi580/dsh-plugin-gemini-theme
```

**Repo:** [dingyi580/dsh-plugin-gemini-theme](https://github.com/dingyi580/dsh-plugin-gemini-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/dingyi580/dsh-plugin-gemini-theme/blob/HEAD/client.js)

### [dsh-plugin-image-wallpaper](https://github.com/CaoNing3212/dsh-plugin-image-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-image-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-image-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-image-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Upload an image as the DeepSeek Harness background wallpaper with adjustable dark scrim.

```sh
dsh plugin --profile web add github:CaoNing3212/dsh-plugin-image-wallpaper
```

**Repo:** [CaoNing3212/dsh-plugin-image-wallpaper](https://github.com/CaoNing3212/dsh-plugin-image-wallpaper) · **License:** MIT · **Package:** [`dsh-plugin-image-wallpaper`](https://www.npmjs.com/package/dsh-plugin-image-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/CaoNing3212/dsh-plugin-image-wallpaper/blob/HEAD/lib/client.js)

### [dsh-plugin-wallpaper](https://github.com/shukookie/dsh-plugin-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper switcher for DeepSeek Harness — sidebar picker with local image upload, dim slider, and a one-click next-wallpaper button. · DSH 壁纸切换：页面上直接添加本地图片壁纸、遮罩浓度滑块（0–100%）、一键切换下一张。

```sh
dsh plugin --profile web add github:shukookie/dsh-plugin-wallpaper
```

**Repo:** [shukookie/dsh-plugin-wallpaper](https://github.com/shukookie/dsh-plugin-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/shukookie/dsh-plugin-wallpaper/blob/HEAD/package.json)

### [dsh-plugin-webui-bg](https://github.com/z827439974/dsh-background-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-webui-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-webui-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-webui-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pick a local image as the dsh web UI background with a theme-matched translucent mask; persistence is browser-local.

```sh
dsh plugin --profile web add github:z827439974/dsh-background-plugin
```

**Repo:** [z827439974/dsh-background-plugin](https://github.com/z827439974/dsh-background-plugin) · **License:** MIT · **Package:** [`dsh-plugin-webui-bg`](https://www.npmjs.com/package/dsh-plugin-webui-bg) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/z827439974/dsh-background-plugin/blob/HEAD/package.json)

### [dsh-pnc-theme](https://github.com/Morinissleeping/dsh-pnc-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pnc-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pnc-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pnc-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

PNC 云图风格主题插件（自包含可移植版）：背景视频/等高线/康威/配额条/LLM 活跃度评分

```sh
dsh plugin --profile web add github:Morinissleeping/dsh-pnc-theme
```

**Repo:** [Morinissleeping/dsh-pnc-theme](https://github.com/Morinissleeping/dsh-pnc-theme) · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-problem-skin](https://github.com/uckkk/dsh-problem-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-problem-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-problem-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-problem-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

problemskin：问题肌护理：按参数返回面部护肤方案。

```sh
dsh plugin --profile web add github:uckkk/dsh-problem-skin
```

**Repo:** [uckkk/dsh-problem-skin](https://github.com/uckkk/dsh-problem-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/uckkk/dsh-problem-skin/blob/HEAD/package.json)

### [dsh-qq2006](https://github.com/LaplaceYoung/dsh-qq2006)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq2006&scheme=dark"><img src="https://raw.githubusercontent.com/LaplaceYoung/dsh-qq2006/HEAD/assets/screenshots/qq2006-window-view.webp" width="360" alt="dsh-qq2006 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq2006&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

QQ2006 skin plugin: registers a qq2006 theme, mirrors body[data-ds-skin], ships a global skin sheet and assets.

```sh
dsh plugin --profile web add github:LaplaceYoung/dsh-qq2006
```

**Repo:** [LaplaceYoung/dsh-qq2006](https://github.com/LaplaceYoung/dsh-qq2006) · **License:** BSD-3-Clause · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/LaplaceYoung/dsh-qq2006/blob/HEAD/package.json)

### [dsh-qq2007-skin](https://github.com/LeemanCheung/dsh-qq2007-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq2007-skin&scheme=dark"><img src="https://raw.githubusercontent.com/LeemanCheung/dsh-qq2007-skin/HEAD/docs/screenshot.png" width="360" alt="dsh-qq2007-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-qq2007-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

QQ 2007-inspired retro messenger skin for the DeepSeek Harness Web GUI, with native theme tokens, blue window chrome, compact three-pane styling, an original pixel buddy, and a reversible settings

```sh
dsh plugin --profile web add github:LeemanCheung/dsh-qq2007-skin
```

**Repo:** [LeemanCheung/dsh-qq2007-skin](https://github.com/LeemanCheung/dsh-qq2007-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/LeemanCheung/dsh-qq2007-skin/blob/HEAD/package.json)

### [dsh-rhine-theme](https://github.com/mjn96/dsh-rhine-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhine-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-rhine-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhine-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

RHINE LAB 分析工作台主题：暖冷灰实验室表面、无穷符号品牌、信号橙主操作，为 DeepSeek Harness Web 客户端提供浅色莱茵生命主题。

```sh
dsh plugin --profile web add github:mjn96/dsh-rhine-theme
```

**Repo:** [mjn96/dsh-rhine-theme](https://github.com/mjn96/dsh-rhine-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/mjn96/dsh-rhine-theme/blob/HEAD/package.json)

### [dsh-rhodes-angelina](https://github.com/FlowerWater1019/Angelina-dsh-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhodes-angelina&scheme=dark"><img src="https://raw.githubusercontent.com/FlowerWater1019/Angelina-dsh-plugin/HEAD/assets/angelina-mellow-wish.png" width="360" alt="dsh-rhodes-angelina preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-rhodes-angelina&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Angelina companion and Rhodes-inspired theme for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:FlowerWater1019/Angelina-dsh-plugin
```

**Repo:** [FlowerWater1019/Angelina-dsh-plugin](https://github.com/FlowerWater1019/Angelina-dsh-plugin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/FlowerWater1019/Angelina-dsh-plugin/blob/HEAD/package.json)

### [dsh-scenery-background](https://github.com/soslowsnail/dsh-scenery-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-scenery-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-scenery-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-scenery-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

山海背景每日轮换插件：唯美的山·海大美景色背景（每日一图 / 循环轮播）、毛玻璃半透明界面、悬浮控制按钮。

```sh
dsh plugin --profile web add github:soslowsnail/dsh-scenery-background
```

**Repo:** [soslowsnail/dsh-scenery-background](https://github.com/soslowsnail/dsh-scenery-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/soslowsnail/dsh-scenery-background/blob/HEAD/lib/client.js)

### [dsh-session-theme](https://github.com/Xliecc/dsh-session-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-session-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-session-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-session-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web plugin: show every session's theme in the left sidebar on open — warms the session projection cache at startup so session.list carries titles for cold sessions.

```sh
dsh plugin --profile web add github:Xliecc/dsh-session-theme
```

**Repo:** [Xliecc/dsh-session-theme](https://github.com/Xliecc/dsh-session-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Xliecc/dsh-session-theme/blob/HEAD/package.json)

### [dsh-shunshun-wallpaper](https://github.com/Ddamage/dsh-shunshun-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shunshun-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-shunshun-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-shunshun-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

顺顺壁纸：GIF 壁纸（主题融合、突出度控制）+ B站音乐播放器（B站链接下载添加、删除、音量、进度条、单曲/列表/随机循环、侧栏迷你播放器、设置与播放列表持久化）

```sh
dsh plugin --profile web add github:Ddamage/dsh-shunshun-wallpaper
```

**Repo:** [Ddamage/dsh-shunshun-wallpaper](https://github.com/Ddamage/dsh-shunshun-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Ddamage/dsh-shunshun-wallpaper/blob/HEAD/lib/client.js)

### [dsh-simple-background](https://github.com/RunCross/dsh-simple-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-simple-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-simple-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-simple-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dynamically change DSH Web CSS from Settings: raw CSS, background image, and a user JS file.

```sh
dsh plugin --profile web add github:RunCross/dsh-simple-background
```

**Repo:** [RunCross/dsh-simple-background](https://github.com/RunCross/dsh-simple-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/RunCross/dsh-simple-background/blob/HEAD/lib/client.js)

### [dsh-skin-alphacoders](https://github.com/sakka6868/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-alphacoders&scheme=dark"><img src="https://raw.githubusercontent.com/sakka6868/dsh-skin/HEAD/docs/preview-main.png" width="360" alt="dsh-skin-alphacoders preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-alphacoders&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Alphacoders wallpapers as the DeepSeek Harness Web GUI background.

```sh
dsh plugin --profile web add github:sakka6868/dsh-skin
```

**Repo:** [sakka6868/dsh-skin](https://github.com/sakka6868/dsh-skin) · **License:** MIT · **Package:** [`dsh-skin-alphacoders`](https://www.npmjs.com/package/dsh-skin-alphacoders) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/sakka6868/dsh-skin/blob/HEAD/package.json)

### [dsh-skin-amis](https://github.com/wanzhiwei5/dsh-skin-amis)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-amis&scheme=dark"><img src="https://raw.githubusercontent.com/wanzhiwei5/dsh-skin-amis/main/preview/light.png" width="360" alt="dsh-skin-amis preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-amis&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wuthering Waves Amis-inspired Web GUI skin: cherry-pink and white gradients, neon machine accents, and frosted-glass panels.

```sh
dsh plugin --profile web add github:wanzhiwei5/dsh-skin-amis
```

**Repo:** [wanzhiwei5/dsh-skin-amis](https://github.com/wanzhiwei5/dsh-skin-amis) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/wanzhiwei5/dsh-skin-amis/blob/HEAD/lib/client.js)

### [dsh-skin-appearance](https://github.com/Vim0x3c/dsh-skin-appearance)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-appearance&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-appearance preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-appearance&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Eight built-in DeepSeek Harness appearance presets plus custom wallpaper with opacity and blur.

```sh
dsh plugin --profile web add github:Vim0x3c/dsh-skin-appearance
```

**Repo:** [Vim0x3c/dsh-skin-appearance](https://github.com/Vim0x3c/dsh-skin-appearance) · **License:** MIT · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-10-26*

### [dsh-skin-argentina](https://github.com/henrychenhao/dsh-skin-argentina)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-argentina&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-argentina preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-argentina&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

阿根廷·梅西 (Argentina · Messi) web skin for the DeepSeek Harness GUI: celeste/navy/gold alias-token theme, photo & gold backgrounds, roaming #10 badge.

```sh
dsh plugin --profile web add github:henrychenhao/dsh-skin-argentina
```

**Repo:** [henrychenhao/dsh-skin-argentina](https://github.com/henrychenhao/dsh-skin-argentina) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/henrychenhao/dsh-skin-argentina/blob/HEAD/package.json)

### [dsh-skin-background](https://github.com/megatronyy/dsh-skin-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin plugin for the DeepSeek Harness web client: selectable image backgrounds (shipped + user wallpapers), translucent glass surfaces, live dim and blur controls. · dsh 皮肤插件：图片背景、毛玻璃面板、亮度与模糊调节。

```sh
dsh plugin --profile web add github:megatronyy/dsh-skin-background
```

**Repo:** [megatronyy/dsh-skin-background](https://github.com/megatronyy/dsh-skin-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/megatronyy/dsh-skin-background/blob/HEAD/package.json)

### [dsh-skin-blue-whale](https://github.com/zenghuizhu69-hub/dsh-skin-blue-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-blue-whale&scheme=dark"><img src="https://raw.githubusercontent.com/zenghuizhu69-hub/dsh-skin-blue-whale/HEAD/screenshots/work.png" width="360" alt="dsh-skin-blue-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-blue-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

蓝鲸跃海皮肤 —— 为 dsh Web UI 打造的极简深海蓝鲸主题：官网同款蓝白流动海水渐变背景、跃出海面的官方蓝鲸 logo、主页/会话双场景自适应，以及整套蓝鲸配色的界面令牌。

```sh
dsh plugin --profile web add github:zenghuizhu69-hub/dsh-skin-blue-whale
```

**Repo:** [zenghuizhu69-hub/dsh-skin-blue-whale](https://github.com/zenghuizhu69-hub/dsh-skin-blue-whale) · **License:** MIT · **Package:** [`dsh-skin-blue-whale`](https://www.npmjs.com/package/dsh-skin-blue-whale) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/zenghuizhu69-hub/dsh-skin-blue-whale/blob/HEAD/lib/client.js)

### [dsh-skin-center](https://github.com/bruce-hmz/dsh-skin-center)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-center&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-center preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-center&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Skin as an out-of-tree plugin bundle: 21 skins, one-image custom themes, runtime chrome stamping — no host source patches

```sh
dsh plugin --profile web add github:bruce-hmz/dsh-skin-center
```

**Repo:** [bruce-hmz/dsh-skin-center](https://github.com/bruce-hmz/dsh-skin-center) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/styles/base.css#--dsw-tokens](https://github.com/bruce-hmz/dsh-skin-center/blob/HEAD/src/styles/base.css)

### [dsh-skin-chatlab](https://github.com/Liyuk/dsh-skin-chatlab/tree/HEAD/packages/core)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-chatlab&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-chatlab preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-chatlab&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ChatLab 可扩展聊天皮肤 monorepo：core 基座 + 各皮肤包 + 聚合包。

```sh
dsh plugin --profile web add github:Liyuk/dsh-skin-chatlab
```

**Repo:** [Liyuk/dsh-skin-chatlab](https://github.com/Liyuk/dsh-skin-chatlab/tree/HEAD/packages/core) · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/core/package.json#dsh.bundle](https://github.com/Liyuk/dsh-skin-chatlab/blob/HEAD/packages/core/package.json)

### [dsh-skin-collection](https://github.com/flyingludens/dsh-skin-collection)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-collection&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-collection preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-collection&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Multi-style skin collection for the DeepSeek Harness (dsh) web GUI. Each skin registers a theme (Settings → Appearance / sidebar picker) plus scoped decoration CSS keyed to its active state.

```sh
dsh plugin --profile web add github:flyingludens/dsh-skin-collection
```

**Repo:** [flyingludens/dsh-skin-collection](https://github.com/flyingludens/dsh-skin-collection) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/flyingludens/dsh-skin-collection/blob/HEAD/package.json)

### [dsh-skin-digital-arcade](https://github.com/RizenHNT/dsh-skin-digital-arcade)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-digital-arcade&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-digital-arcade preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-digital-arcade&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Rizen Signal Console — digital arcade HUD skin for DeepSeek Harness Web GUI: neon cyan/violet/magenta palette, pixel fonts, animated HUD sprites, custom crosshair cursor

```sh
dsh plugin --profile web add github:RizenHNT/dsh-skin-digital-arcade
```

**Repo:** [RizenHNT/dsh-skin-digital-arcade](https://github.com/RizenHNT/dsh-skin-digital-arcade) · **dsh:** 0.1.1-rc.2 · **Proof:** [skin.css#--dsw-tokens](https://github.com/RizenHNT/dsh-skin-digital-arcade/blob/HEAD/skin.css)

### [dsh-skin-engine](https://github.com/xylt369/dsh-open-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-engine&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-engine preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-engine&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

换肤中心 skin-engine：上传背景图作为 DSH 应用皮肤，叠加多种光标交互动态背景（skin / theme / background plugin for DeepSeek Harness web UI）

```sh
dsh plugin --profile web add github:xylt369/dsh-open-theme
```

**Repo:** [xylt369/dsh-open-theme](https://github.com/xylt369/dsh-open-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-skin-galactic-opera](https://github.com/xmnathan/dsh-skin-galactic-opera)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-galactic-opera&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-galactic-opera preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-galactic-opera&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Unofficial cinematic space-opera dark skin bundle for the DSH Web GUI.

```sh
dsh plugin --profile web add github:xmnathan/dsh-skin-galactic-opera
```

**Repo:** [xmnathan/dsh-skin-galactic-opera](https://github.com/xmnathan/dsh-skin-galactic-opera) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/xmnathan/dsh-skin-galactic-opera/blob/HEAD/package.json)

### [dsh-skin-glass](https://github.com/noexcs/dsh-skin-glass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-glass&scheme=dark"><img src="https://raw.githubusercontent.com/noexcs/dsh-skin-glass/HEAD/screenshots/screenshot_1.jpg" width="360" alt="dsh-skin-glass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-glass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Frosted-glass skin for the DeepSeek Harness web UI: pick any image as background, theme colors extracted from it, glassmorphism surfaces.

```sh
dsh plugin --profile web add github:noexcs/dsh-skin-glass
```

**Repo:** [noexcs/dsh-skin-glass](https://github.com/noexcs/dsh-skin-glass) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/noexcs/dsh-skin-glass/blob/HEAD/package.json)

### [dsh-skin-huyanshe](https://github.com/huyansheng3/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-huyanshe&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-huyanshe preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-huyanshe&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme / skin plugin for DeepSeek Harness (DSH) web client. Override CSS variables, add background images, and switch themes — loaded as a native Cordis plugin, no browser extension or CDP required.

```sh
dsh plugin --profile web add github:huyansheng3/dsh-skin
```

**Repo:** [huyansheng3/dsh-skin](https://github.com/huyansheng3/dsh-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/huyansheng3/dsh-skin/blob/HEAD/package.json)

### [dsh-skin-kamisato](https://github.com/Danieltoraji/dsh-skin-kamisato)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kamisato&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-kamisato preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kamisato&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

「神里印象」DeepSeek Harness 皮肤插件：神里纹章/绫华取色的青蓝·蓝紫金主题 + 汉仪文黑标题字体（浅色/深色双配色）。

```sh
dsh plugin --profile web add github:Danieltoraji/dsh-skin-kamisato
```

**Repo:** [Danieltoraji/dsh-skin-kamisato](https://github.com/Danieltoraji/dsh-skin-kamisato) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Danieltoraji/dsh-skin-kamisato/blob/HEAD/package.json)

### [dsh-skin-kit](https://github.com/mysn777/dsh-skin-kit)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kit&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-kit preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-kit&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness (DSH) skin toolbox: ten built-in wallpaper skins, a live tuning panel inside DSH settings, and a DIY generator that turns your own image or video into a skin.

```sh
dsh plugin --profile web add github:mysn777/dsh-skin-kit
```

**Repo:** [mysn777/dsh-skin-kit](https://github.com/mysn777/dsh-skin-kit) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/skin.mjs#--dsw-tokens](https://github.com/mysn777/dsh-skin-kit/blob/HEAD/src/skin.mjs)

### [dsh-skin-koi-pond](https://github.com/Kogisune/dsh-skin-koi-pond)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-koi-pond&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-koi-pond preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-koi-pond&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

锦鲤池塘 — Koi Pond theme for the DeepSeek Harness web GUI (Canvas koi pond animation, component-split CSS)

```sh
dsh plugin --profile web add github:Kogisune/dsh-skin-koi-pond
```

**Repo:** [Kogisune/dsh-skin-koi-pond](https://github.com/Kogisune/dsh-skin-koi-pond) · **dsh:** 0.1.1-rc.2 · **Proof:** [css/base.css#--dsw-tokens](https://github.com/Kogisune/dsh-skin-koi-pond/blob/HEAD/css/base.css)

### [dsh-skin-leg](https://github.com/lovetpy/dsh-skin-leg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-leg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-leg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-leg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hot-pluggable custom skin for the dsh web GUI: 2K full-viewport backdrop with a live theme scrim and translucent panes.

```sh
dsh plugin --profile web add github:lovetpy/dsh-skin-leg
```

**Repo:** [lovetpy/dsh-skin-leg](https://github.com/lovetpy/dsh-skin-leg) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/lovetpy/dsh-skin-leg/blob/HEAD/package.json)

### [dsh-skin-manager](https://github.com/xiaoyangcheng84-svg/dsh-skin-manager)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-manager&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-manager preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-manager&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dynamic skin manager for the dsh web GUI: discovers every installed skin (packages with skin.json), lets you toggle the active skin from a dedicated Settings page, mutually exclusive, hot-reloaded without restart

```sh
dsh plugin --profile web add github:xiaoyangcheng84-svg/dsh-skin-manager
```

**Repo:** [xiaoyangcheng84-svg/dsh-skin-manager](https://github.com/xiaoyangcheng84-svg/dsh-skin-manager) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/xiaoyangcheng84-svg/dsh-skin-manager/blob/HEAD/package.json)

### [dsh-skin-manuspurs](https://github.com/ManuSpurs/dsh-skin20260814)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-manuspurs&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-manuspurs preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-manuspurs&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin switcher + custom wallpaper for DeepSeek Harness: curated --dsw-alias-* palettes, translucent wallpaper with opacity/blur controls, and durable per-user persistence (like Codex themes)

```sh
dsh plugin --profile web add github:ManuSpurs/dsh-skin20260814
```

**Repo:** [ManuSpurs/dsh-skin20260814](https://github.com/ManuSpurs/dsh-skin20260814) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/ManuSpurs/dsh-skin20260814/blob/HEAD/package.json)

### [dsh-skin-mari](https://github.com/unpain/dsh-skin-mari)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-mari&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-mari preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-mari&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Unit-08 optical test-lab interface in magenta, smoked plum, acid green, and warm ivory.

```sh
dsh plugin --profile web add github:unpain/dsh-skin-mari
```

**Repo:** [unpain/dsh-skin-mari](https://github.com/unpain/dsh-skin-mari) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/unpain/dsh-skin-mari/blob/HEAD/lib/client.js)

### [dsh-skin-market](https://github.com/kingOfSoySauce/dsh-skin-market)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-market&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-market preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-market&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Native skin marketplace and lifecycle manager for DeepSeek Harness

```sh
dsh plugin --profile web add github:kingOfSoySauce/dsh-skin-market
```

**Repo:** [kingOfSoySauce/dsh-skin-market](https://github.com/kingOfSoySauce/dsh-skin-market) · **dsh:** 0.1.1-rc.2 · **Proof:** [preview/preview.css#--dsw-tokens](https://github.com/kingOfSoySauce/dsh-skin-market/blob/HEAD/preview/preview.css)

### [dsh-skin-market-kemanai](https://github.com/keman-ai/dsh-skin-market)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-market-kemanai&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-market-kemanai preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-market-kemanai&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin marketplace inside DSH: search and one-click install community skins from dsh.a2hmarket.ai

```sh
dsh plugin --profile web add github:keman-ai/dsh-skin-market
```

**Repo:** [keman-ai/dsh-skin-market](https://github.com/keman-ai/dsh-skin-market) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/keman-ai/dsh-skin-market/blob/HEAD/package.json)

### [dsh-skin-nebula](https://github.com/lyq3/dsh-skin-nebula)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nebula&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-nebula preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-nebula&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nebula skin for DeepSeek Harness Web UI — deep-space neon theme with HD generated backgrounds. · DSH 深空霓虹皮肤，自带高清星云背景。

```sh
dsh plugin --profile web add github:lyq3/dsh-skin-nebula
```

**Repo:** [lyq3/dsh-skin-nebula](https://github.com/lyq3/dsh-skin-nebula) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lyq3/dsh-skin-nebula/blob/HEAD/package.json)

### [dsh-skin-pack-kemanai](https://github.com/keman-ai/dsh-skin-pack/tree/HEAD/packages/dsh-ai-work-slogan)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack-kemanai&scheme=dark"><img src="https://raw.githubusercontent.com/keman-ai/dsh-skin-pack/HEAD/packages/dsh-niulai/preview/dark.webp" width="360" alt="dsh-skin-pack-kemanai preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-pack-kemanai&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A full set of skins for DeepSeek Harness — one repository, each theme installable on its own

```sh
dsh plugin --profile web add github:keman-ai/dsh-skin-pack
```

**Repo:** [keman-ai/dsh-skin-pack](https://github.com/keman-ai/dsh-skin-pack/tree/HEAD/packages/dsh-ai-work-slogan) · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-ai-work-slogan/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/keman-ai/dsh-skin-pack/blob/HEAD/packages/dsh-ai-work-slogan/package.json)

### [dsh-skin-picker](https://github.com/Lzh-12/dsh-skin-picker)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-picker&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-picker preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-picker&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 换肤插件：10 套预设皮肤 + 自然语言换肤 + 自定义背景图片 + 界面控件联动 + 恢复默认，设置 → 通用 →「皮肤」行内切换，settings.yaml 跨设备同步。

```sh
dsh plugin --profile web add github:Lzh-12/dsh-skin-picker
```

**Repo:** [Lzh-12/dsh-skin-picker](https://github.com/Lzh-12/dsh-skin-picker) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Lzh-12/dsh-skin-picker/blob/HEAD/package.json)

### [dsh-skin-prts](https://github.com/QinpanWan/dsh-skin-prts)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-prts&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-prts preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-prts&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Arknights PRTS terminal skin for dsh Web UI — 深色工业终端 / 航空控制台，直角面板 + 硬阴影 + 青强调色

```sh
dsh plugin --profile web add github:QinpanWan/dsh-skin-prts
```

**Repo:** [QinpanWan/dsh-skin-prts](https://github.com/QinpanWan/dsh-skin-prts) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/QinpanWan/dsh-skin-prts/blob/HEAD/lib/client.js)

### [dsh-skin-schierke](https://github.com/unpain/dsh-skin-schierke)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-schierke&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-schierke preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-schierke&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Schierke living field-folio interface skin for the DSH Web UI

```sh
dsh plugin --profile web add github:unpain/dsh-skin-schierke
```

**Repo:** [unpain/dsh-skin-schierke](https://github.com/unpain/dsh-skin-schierke) · **dsh:** 0.1.1-rc.2 · **Proof:** [shared/theme-css.js#--dsw-tokens](https://github.com/unpain/dsh-skin-schierke/blob/HEAD/shared/theme-css.js)

### [dsh-skin-studio-dabogebe](https://github.com/daboge-beach/dsh-skin-studio/tree/HEAD/packages/gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-dabogebe&scheme=dark"><img src="https://raw.githubusercontent.com/daboge-beach/dsh-skin-studio/HEAD/packages/skins/yasuo-gale/preview.png" width="360" alt="dsh-skin-studio-dabogebe preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-studio-dabogebe&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 皮肤工作室 — 内置精选皮肤 + 用户上传皮肤中心

```sh
dsh plugin --profile web add github:daboge-beach/dsh-skin-studio
```

**Repo:** [daboge-beach/dsh-skin-studio](https://github.com/daboge-beach/dsh-skin-studio/tree/HEAD/packages/gallery) · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/gallery/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/daboge-beach/dsh-skin-studio/blob/HEAD/packages/gallery/package.json)

### [DSH-Skin-Studio-tobewin](https://github.com/ToBeWin/DSH-Skin-Studio)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Skin-Studio-tobewin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="DSH-Skin-Studio-tobewin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=DSH-Skin-Studio-tobewin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Vibrant, switchable application skins for DeepSeek Harness

```sh
dsh plugin --profile web add github:ToBeWin/DSH-Skin-Studio
```

**Repo:** [ToBeWin/DSH-Skin-Studio](https://github.com/ToBeWin/DSH-Skin-Studio) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ToBeWin/DSH-Skin-Studio/blob/HEAD/package.json)

### [dsh-skin-study](https://github.com/linzhuoliSOC/dsh-skin-study)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-study&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-study preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-study&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 3D 书房。Cozy Study skin for DSH web.

```sh
dsh plugin --profile web add github:linzhuoliSOC/dsh-skin-study
```

**Repo:** [linzhuoliSOC/dsh-skin-study](https://github.com/linzhuoliSOC/dsh-skin-study) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/study.css#--dsw-tokens](https://github.com/linzhuoliSOC/dsh-skin-study/blob/HEAD/src/client/study.css)

### [dsh-skin-switcher-aminuosi](https://github.com/aminuosi/dsh-skin-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-aminuosi&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-switcher-aminuosi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-aminuosi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Settings skin switcher for the dsh web GUI: lists installed skins (bundles shipping skin.json), lets the user pick one, and applies it on the next page refresh through the profile patch layer's live reload

```sh
dsh plugin --profile web add github:aminuosi/dsh-skin-switcher
```

**Repo:** [aminuosi/dsh-skin-switcher](https://github.com/aminuosi/dsh-skin-switcher) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/aminuosi/dsh-skin-switcher/blob/HEAD/package.json)

### [dsh-skin-switcher-tsdfy](https://github.com/tsdfy/dsh-skin-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-tsdfy&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-switcher-tsdfy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-switcher-tsdfy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin switcher for DeepSeek Harness web UI: one-click theme switching with auto-discovery of community skins

```sh
dsh plugin --profile web add github:tsdfy/dsh-skin-switcher
```

**Repo:** [tsdfy/dsh-skin-switcher](https://github.com/tsdfy/dsh-skin-switcher) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/tsdfy/dsh-skin-switcher/blob/HEAD/package.json)

### [dsh-skin-Tlipoca](https://github.com/znnVSNOOU/dsh-skin-Tlipoca)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-Tlipoca&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-Tlipoca preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-Tlipoca&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《犹格索托斯的庭院》特莉波卡 (Tlipoca) GAL 视觉小说沉浸式皮肤插件 for DeepSeek Harness

```sh
dsh plugin --profile web add github:znnVSNOOU/dsh-skin-Tlipoca
```

**Repo:** [znnVSNOOU/dsh-skin-Tlipoca](https://github.com/znnVSNOOU/dsh-skin-Tlipoca) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/znnVSNOOU/dsh-skin-Tlipoca/blob/HEAD/package.json)

### [dsh-skin-toggle](https://github.com/tiantyu/dsh-skin-toggle)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-toggle&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-toggle preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-toggle&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Skin manager for the DeepSeek Harness (DSH) web GUI: a floating button — left-click restores the default look, right-click lists every installed skin and switches between them (mutually exclusive). Pure client-side presentation utility.

```sh
dsh plugin --profile web add github:tiantyu/dsh-skin-toggle
```

**Repo:** [tiantyu/dsh-skin-toggle](https://github.com/tiantyu/dsh-skin-toggle) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/tiantyu/dsh-skin-toggle/blob/HEAD/package.json)

### [dsh-skin-type](https://github.com/uckkk/dsh-skin-type)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-type&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-type preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-type&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

skintype：肤质判断：按参数返回明确建议。

```sh
dsh plugin --profile web add github:uckkk/dsh-skin-type
```

**Repo:** [uckkk/dsh-skin-type](https://github.com/uckkk/dsh-skin-type) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/uckkk/dsh-skin-type/blob/HEAD/package.json)

### [dsh-skin-wei80620](https://github.com/wei-806206088/dsh-skin/tree/HEAD/packages/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-wei80620&scheme=dark"><img src="https://raw.githubusercontent.com/wei-806206088/dsh-skin/HEAD/images/preview-static.jpg" width="360" alt="dsh-skin-wei80620 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-wei80620&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

内置极简主题、主色、文字色、区域文字色、图片 / GIF / 视频换肤、每个背景独立不透明度、可保存的命名预设。所有设置自动持久化，重启后自加载

```sh
dsh plugin --profile web add github:wei-806206088/dsh-skin
```

**Repo:** [wei-806206088/dsh-skin](https://github.com/wei-806206088/dsh-skin/tree/HEAD/packages/dsh-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [packages/dsh-skin/package.json#dsh.client](https://github.com/wei-806206088/dsh-skin/blob/HEAD/packages/dsh-skin/package.json)

### [dsh-skinctl](https://github.com/lovetpy/dsh-skinctl)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skinctl&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skinctl preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skinctl&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Lightweight skin manager for the dsh web GUI: scans installed skins at runtime (no hardcoded list) and switches the active one via profile patch + config HMR.

```sh
dsh plugin --profile web add github:lovetpy/dsh-skinctl
```

**Repo:** [lovetpy/dsh-skinctl](https://github.com/lovetpy/dsh-skinctl) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/lovetpy/dsh-skinctl/blob/HEAD/package.json)

### [dsh-skins](https://github.com/abab-team/dsh-skins/tree/HEAD/skins/RemielleDan)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins&scheme=dark"><img src="https://raw.githubusercontent.com/abab-team/dsh-skins/HEAD/imgs/RemielleDan.png" width="360" alt="dsh-skins preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skins&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Remielle Dan skin for the DeepSeek Harness web interface: a sakura-pink palette pair with the character art rendered as the app background wallpaper, plus a picker row in Settings.

```sh
dsh plugin --profile web add github:abab-team/dsh-skins
```

**Repo:** [abab-team/dsh-skins](https://github.com/abab-team/dsh-skins/tree/HEAD/skins/RemielleDan) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [skins/RemielleDan/package.json#dsh.client](https://github.com/abab-team/dsh-skins/blob/HEAD/skins/RemielleDan/package.json)

### [dsh-sky-skin](https://github.com/QinpanWan/dsh-sky-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sky-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-sky-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sky-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

光遇·遇境 (Sky: Children of the Light — Home Arena) 主题皮肤 — 星盘上的光之子、烛光与六门星图

```sh
dsh plugin --profile web add github:QinpanWan/dsh-sky-skin
```

**Repo:** [QinpanWan/dsh-sky-skin](https://github.com/QinpanWan/dsh-sky-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/QinpanWan/dsh-sky-skin/blob/HEAD/package.json)

### [dsh-theme-aurum](https://github.com/fengb3/dsh-theme-aurum)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aurum&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-aurum preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-aurum&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 鎏金主题插件:oklch 金粉配色 + 点阵画布 + 浮动卡片侧栏 + 会话栏/会话流/输入坞/工具卡全量接管(未知工具官方图标兜底),图标一律 DSH 官方原版,theme.overrideTokens 常驻 {light,dark} 双色层,零构建 loader 格式

```sh
dsh plugin --profile web add github:fengb3/dsh-theme-aurum
```

**Repo:** [fengb3/dsh-theme-aurum](https://github.com/fengb3/dsh-theme-aurum) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/fengb3/dsh-theme-aurum/blob/HEAD/package.json)

### [dsh-theme-background-center](https://github.com/syOPV/dsh-theme-background-center)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-background-center&scheme=dark"><img src="https://raw.githubusercontent.com/syOPV/dsh-theme-background-center/HEAD/assets/screenshot.jpg" width="360" alt="dsh-theme-background-center preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-background-center&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme and background center for DeepSeek Harness: presets, gradient or custom image, frosted glass.

```sh
dsh plugin --profile web add github:syOPV/dsh-theme-background-center
```

**Repo:** [syOPV/dsh-theme-background-center](https://github.com/syOPV/dsh-theme-background-center) · **License:** MIT · **Package:** [`dsh-theme-background-center`](https://www.npmjs.com/package/dsh-theme-background-center) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/syOPV/dsh-theme-background-center/blob/HEAD/package.json)

### [dsh-theme-bgimage](https://github.com/yuyedaidao/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bgimage&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-bgimage preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-bgimage&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Web UI background-image plugin: paste a URL or pick a local image under Settings, with sharpness and overlay-opacity controls.

```sh
dsh plugin --profile web add github:yuyedaidao/dsh-theme
```

**Repo:** [yuyedaidao/dsh-theme](https://github.com/yuyedaidao/dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/yuyedaidao/dsh-theme/blob/HEAD/package.json)

### [dsh-theme-blackhole](https://github.com/jiangwangyang/dsh-theme-blackhole)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blackhole&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-blackhole preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-blackhole&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Black hole theme plugin for the DeepSeek Harness Web UI: WebGL Schwarzschild black hole background with deep-space glass panels, switchable from Settings > General > 主题-黑洞. Install into a web profile: dsh plugin --profile web add <path-to-this-package>

```sh
dsh plugin --profile web add github:jiangwangyang/dsh-theme-blackhole
```

**Repo:** [jiangwangyang/dsh-theme-blackhole](https://github.com/jiangwangyang/dsh-theme-blackhole) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/jiangwangyang/dsh-theme-blackhole/blob/HEAD/package.json)

### [dsh-theme-center](https://github.com/dac114514/dsh-theme-center)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-center&scheme=dark"><img src="https://raw.githubusercontent.com/dac114514/dsh-theme-center/HEAD/docs/screenshots/theme.png" width="360" alt="dsh-theme-center preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-center&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 主题中心 · Theme Center for dsh web UI：精选主题画廊（浅色/深色分组）、一键切换、自定义壁纸、dsh-theme 导入导出

```sh
dsh plugin --profile web add github:dac114514/dsh-theme-center
```

**Repo:** [dac114514/dsh-theme-center](https://github.com/dac114514/dsh-theme-center) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/dac114514/dsh-theme-center/blob/HEAD/package.json)

### [dsh-theme-colorizer](https://github.com/RealHacker/dsh-theme-colorizer)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-colorizer&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-colorizer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-colorizer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH plugin: adds customizable color themes to the DeepSeek Web UI, selectable in the Settings page

```sh
dsh plugin --profile web add github:RealHacker/dsh-theme-colorizer
```

**Repo:** [RealHacker/dsh-theme-colorizer](https://github.com/RealHacker/dsh-theme-colorizer) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/RealHacker/dsh-theme-colorizer/blob/HEAD/package.json)

### [dsh-theme-customizer](https://github.com/lxxz1918/dsh-theme-customizer)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-customizer&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-customizer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-customizer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness (DSH) Web 界面自定义主题插件：七区域背景（主界面/侧边栏/输入区/设置界面/浮窗/Cordis，纯色/图片/选区裁剪/透明度）、文字颜色 5 类、框线颜色、标志调色、对话区细节定制、输入区统计条接管、浮动主题面板、预设导入导出（.tczp 含图）、localStorage 持久化。

```sh
dsh plugin --profile web add github:lxxz1918/dsh-theme-customizer
```

**Repo:** [lxxz1918/dsh-theme-customizer](https://github.com/lxxz1918/dsh-theme-customizer) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/lxxz1918/dsh-theme-customizer/blob/HEAD/package.json)

### [dsh-theme-cyberpunk2077](https://github.com/Tommy00748/dsh-theme-cyberpunk2077)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk2077&scheme=dark"><img src="https://raw.githubusercontent.com/Tommy00748/dsh-theme-cyberpunk2077/HEAD/assets/screenshot.png" width="360" alt="dsh-theme-cyberpunk2077 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk2077&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk 2077 / Night City theme for the DeepSeek Harness Web UI — NC yellow × neon cyan identity, CRT scanlines, Kiroshi hover lock-on, combat-state HUD, synthesized typewriter & message SFX, boot

```sh
dsh plugin --profile web add github:Tommy00748/dsh-theme-cyberpunk2077
```

**Repo:** [Tommy00748/dsh-theme-cyberpunk2077](https://github.com/Tommy00748/dsh-theme-cyberpunk2077) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Tommy00748/dsh-theme-cyberpunk2077/blob/HEAD/package.json)

### [dsh-theme-cyberpunk2077-custom](https://github.com/Gewuji/dsh-theme-cyberpunk2077-custom)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk2077-custom&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-cyberpunk2077-custom preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-cyberpunk2077-custom&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyberpunk 2077 / Night City theme for the DeepSeek Harness Web UI — NC yellow × neon cyan identity, CRT scanlines, Kiroshi hover lock-on, combat-state HUD, synthesized typewriter & message SFX, boot glitch, Relic interference, slang chips, and hidden easter eggs (try sending: relic / johnny).

```sh
dsh plugin --profile web add github:Gewuji/dsh-theme-cyberpunk2077-custom
```

**Repo:** [Gewuji/dsh-theme-cyberpunk2077-custom](https://github.com/Gewuji/dsh-theme-cyberpunk2077-custom) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Gewuji/dsh-theme-cyberpunk2077-custom/blob/HEAD/package.json)

### [dsh-theme-dodger-17](https://github.com/caisiyang123/dsh-theme-dodger-17)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-dodger-17&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-dodger-17 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-dodger-17&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dodger-blue ballpark theme for the DeepSeek Harness web UI — a day and a night palette in LA Dodger blue with baseball-stitch red accents and a nod to #17, plus a settings switcher that remembers your pick.

```sh
dsh plugin --profile web add github:caisiyang123/dsh-theme-dodger-17
```

**Repo:** [caisiyang123/dsh-theme-dodger-17](https://github.com/caisiyang123/dsh-theme-dodger-17) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/caisiyang123/dsh-theme-dodger-17/blob/HEAD/package.json)

### [dsh-theme-eink-retro](https://github.com/exoticknight/dsh-theme-eink-retro)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eink-retro&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-eink-retro preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eink-retro&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A paper-and-ink client-side theme for DeepSeek Harness with Balanced and Immersive modes.

```sh
dsh plugin --profile web add github:exoticknight/dsh-theme-eink-retro
```

**Repo:** [exoticknight/dsh-theme-eink-retro](https://github.com/exoticknight/dsh-theme-eink-retro) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/exoticknight/dsh-theme-eink-retro/blob/HEAD/package.json)

### [dsh-theme-endfield](https://github.com/ymh0000123/dsh-theme-endfield)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-endfield preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-endfield&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web theme: the industrial editorial look of the Arknights: Endfield official site — cream paper, ink text, signal-yellow accents, zero radius.

```sh
dsh plugin --profile web add github:ymh0000123/dsh-theme-endfield
```

**Repo:** [ymh0000123/dsh-theme-endfield](https://github.com/ymh0000123/dsh-theme-endfield) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/ymh0000123/dsh-theme-endfield/blob/HEAD/client.js)

### [dsh-theme-eternaln](https://github.com/EternalNight996/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eternaln&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-eternaln preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-eternaln&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 主题皮肤插件：给 DSH Web GUI 换背景（内置主题 / 静态图片 / 动态视频环绕跟随帧），设置页与侧边栏底部一键切换。

```sh
dsh plugin --profile web add github:EternalNight996/dsh-theme
```

**Repo:** [EternalNight996/dsh-theme](https://github.com/EternalNight996/dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/EternalNight996/dsh-theme/blob/HEAD/lib/client.js)

### [dsh-theme-factory](https://github.com/satan9394/dsh-theme-factory)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-factory&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-factory preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-factory&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

SQL 优化模式：EXPLAIN 分析、索引策略、N+1 解决、查询改写。受 wshobson/agents（38k MIT）启发。

```sh
dsh plugin --profile web add github:satan9394/dsh-theme-factory
```

**Repo:** [satan9394/dsh-theme-factory](https://github.com/satan9394/dsh-theme-factory) · **dsh:** 0.1.0-rc.8

*repository returns 404 as of 2026-10-26*

### [dsh-theme-firefly](https://github.com/Liu-ZA-81/dsh-theme-firefly)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-firefly&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-firefly preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-firefly&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

崩坏：星穹铁道 · 流萤主题 —— 立绘壁纸背景 + 萤火绿霓虹配色 + 开屏变身动画

```sh
dsh plugin --profile web add github:Liu-ZA-81/dsh-theme-firefly
```

**Repo:** [Liu-ZA-81/dsh-theme-firefly](https://github.com/Liu-ZA-81/dsh-theme-firefly) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Liu-ZA-81/dsh-theme-firefly/blob/HEAD/package.json)

### [dsh-theme-hacker-terminal](https://github.com/XiaoluoFoxington/dsh-theme-hacker-terminal)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-hacker-terminal&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-hacker-terminal preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-hacker-terminal&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hacker-terminal skin for the dsh web GUI: pure black background, high-contrast green, right-angle geometry, monospace font, full-width conversation, OLED-safe, scrollbars on Gecko/Blink/WebKit.

```sh
dsh plugin --profile web add github:XiaoluoFoxington/dsh-theme-hacker-terminal
```

**Repo:** [XiaoluoFoxington/dsh-theme-hacker-terminal](https://github.com/XiaoluoFoxington/dsh-theme-hacker-terminal) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/XiaoluoFoxington/dsh-theme-hacker-terminal/blob/HEAD/lib/client.js)

### [dsh-theme-huluwa](https://github.com/Jayliu2025-vip/dsh-theme-huluwa)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-huluwa&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-huluwa preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-huluwa&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

葫芦娃（Calabash Brothers）主题 for the DeepSeek Harness Web UI — 七兄弟七彩配色、葫芦宝匣控制台、山中时钟、修炼中状态、蛇精/宝葫芦彩蛋，暖色宣纸底，全部音效 Web Audio 实时合成。

```sh
dsh plugin --profile web add github:Jayliu2025-vip/dsh-theme-huluwa
```

**Repo:** [Jayliu2025-vip/dsh-theme-huluwa](https://github.com/Jayliu2025-vip/dsh-theme-huluwa) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/Jayliu2025-vip/dsh-theme-huluwa/blob/HEAD/package.json)

### [dsh-theme-lab](https://github.com/Ultronen/dsh-theme-lab)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-lab&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-lab preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-lab&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 液态玻璃：点一下，整个界面通透起来。透明度随心调，背景图自由换——让你的 Agent 住进风景里。Liquid glass for DeepSeek Harness: one toggle to turn the whole shell translucent, with a live opacity slider and a custom full-page

```sh
dsh plugin --profile web add github:Ultronen/dsh-theme-lab
```

**Repo:** [Ultronen/dsh-theme-lab](https://github.com/Ultronen/dsh-theme-lab) · **License:** MIT · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-08-19*

### [dsh-theme-lab-slymaste](https://github.com/Slymaster/dsh-theme-lab)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-lab-slymaste&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-lab-slymaste preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-lab-slymaste&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Unofficial modular theme collection and starter kit for DeepSeek Harness.

```sh
dsh plugin --profile web add github:Slymaster/dsh-theme-lab
```

**Repo:** [Slymaster/dsh-theme-lab](https://github.com/Slymaster/dsh-theme-lab) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Slymaster/dsh-theme-lab/blob/HEAD/package.json)

### [dsh-theme-machine](https://github.com/yuqisun/dsh-theme-machine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-machine&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-machine preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-machine&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Person-of-Interest skin for DeepSeek Harness: THE MACHINE surveillance-HUD theme (dark, cyan-on-black). Token override layer + HUD chrome + live telemetry panel for the dsh web UI.

```sh
dsh plugin --profile web add github:yuqisun/dsh-theme-machine
```

**Repo:** [yuqisun/dsh-theme-machine](https://github.com/yuqisun/dsh-theme-machine) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/yuqisun/dsh-theme-machine/blob/HEAD/package.json)

### [dsh-theme-mux9056b](https://github.com/mux9056-bot/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mux9056b&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-mux9056b preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-mux9056b&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

30-theme pack for the DeepSeek Harness web UI — a zero-dependency DSH client plugin plus drop-in CSS themes.

```sh
dsh plugin --profile web add github:mux9056-bot/dsh-theme
```

**Repo:** [mux9056-bot/dsh-theme](https://github.com/mux9056-bot/dsh-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [themes/amber.css#--dsw-tokens](https://github.com/mux9056-bot/dsh-theme/blob/HEAD/themes/amber.css)

### [dsh-theme-paper](https://github.com/WuWL-98/dsh-theme-paper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-paper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-paper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-paper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

纸质主题 — a warm paper-texture appearance for DeepSeek Harness, inspired by Claude Code (cream paper, ink text, terracotta accents).

```sh
dsh plugin --profile web add github:WuWL-98/dsh-theme-paper
```

**Repo:** [WuWL-98/dsh-theme-paper](https://github.com/WuWL-98/dsh-theme-paper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/WuWL-98/dsh-theme-paper/blob/HEAD/package.json)

### [dsh-theme-picker](https://github.com/yhPrime/dsh-theme-picker)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-picker&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-picker preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-picker&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme picker settings section: switch app themes and manage installed theme plugins through the dsh-market API.

```sh
dsh plugin --profile web add github:yhPrime/dsh-theme-picker
```

**Repo:** [yhPrime/dsh-theme-picker](https://github.com/yhPrime/dsh-theme-picker) · **dsh:** 0.1.0-rc.6

### [dsh-theme-rheostat](https://github.com/nineandnine-9/dsh-theme-rheostat)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-rheostat&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-rheostat preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-rheostat&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sliding-rheostat theme: model + reasoning-effort driven accent, glow and gear dock for the dsh web GUI

```sh
dsh plugin --profile web add github:nineandnine-9/dsh-theme-rheostat
```

**Repo:** [nineandnine-9/dsh-theme-rheostat](https://github.com/nineandnine-9/dsh-theme-rheostat) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/nineandnine-9/dsh-theme-rheostat/blob/HEAD/package.json)

### [dsh-theme-stardew](https://github.com/jungeer/dsh-theme-stardew)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-stardew&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-stardew preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-stardew&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A Stardew Valley themed client plugin for the DeepSeek Harness web surface. Non-commercial fan theme.

```sh
dsh plugin --profile web add github:jungeer/dsh-theme-stardew
```

**Repo:** [jungeer/dsh-theme-stardew](https://github.com/jungeer/dsh-theme-stardew) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/styles/stardew.css#--dsw-tokens](https://github.com/jungeer/dsh-theme-stardew/blob/HEAD/lib/styles/stardew.css)

### [dsh-theme-switch](https://github.com/kinmat-A/dsh-theme-switch)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-switch&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-switch preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-switch&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 主题切换：自动检测已安装皮肤，官方风格 UI 一键互斥切换，全部禁用时回退官方皮肤

```sh
dsh plugin --profile web add github:kinmat-A/dsh-theme-switch
```

**Repo:** [kinmat-A/dsh-theme-switch](https://github.com/kinmat-A/dsh-theme-switch) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/kinmat-A/dsh-theme-switch/blob/HEAD/package.json)

### [dsh-theme-switcher-wenjin](https://github.com/Wenjin-111/dsh-theme-switcher)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-switcher-wenjin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-switcher-wenjin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-switcher-wenjin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Theme switcher for the Web UI: glass and retro-paper styles, color presets, light/dark mode, and custom image backgrounds.

```sh
dsh plugin --profile web add github:Wenjin-111/dsh-theme-switcher
```

**Repo:** [Wenjin-111/dsh-theme-switcher](https://github.com/Wenjin-111/dsh-theme-switcher) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [client-body.js#--dsw-tokens](https://github.com/Wenjin-111/dsh-theme-switcher/blob/HEAD/client-body.js)

### [dsh-theme-synthwave](https://github.com/1MLightyears/dsh-theme-synthwave)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-synthwave&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-synthwave preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-synthwave&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Synthwave theme plugin: neon glow hover/focus, translucent panels over image/video background, configurable blur, fontScale root font-size.

```sh
dsh plugin --profile web add github:1MLightyears/dsh-theme-synthwave
```

**Repo:** [1MLightyears/dsh-theme-synthwave](https://github.com/1MLightyears/dsh-theme-synthwave) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/1MLightyears/dsh-theme-synthwave/blob/HEAD/lib/client.js)

### [dsh-theme-taffy](https://github.com/Misaki14987/dsh-theme-taffy)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-taffy&scheme=dark"><img src="https://raw.githubusercontent.com/Misaki14987/dsh-theme-taffy/main/assets/art-light.jpg" width="360" alt="dsh-theme-taffy preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-taffy&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Taffy-themed skin for the dsh Web UI (我不是雏草姬).

```sh
dsh plugin --profile web add github:Misaki14987/dsh-theme-taffy
```

**Repo:** [Misaki14987/dsh-theme-taffy](https://github.com/Misaki14987/dsh-theme-taffy) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Misaki14987/dsh-theme-taffy/blob/HEAD/package.json)

### [dsh-theme-whalegirl](https://github.com/ZHOUcourier/dsh-theme-whalegirl)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-whalegirl&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-whalegirl preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-whalegirl&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek-鲸鱼娘 (Whale Girl) theme for the DeepSeek Harness web GUI — ported from the DreamSkin skin package: full --dsw-* token remap on the native theme runtime, ambient whale-girl wallpaper behind a lightly frosted rose/periwinkle UI with user-adjustable glass strength, coffee-accent composer focus and soft pill

```sh
dsh plugin --profile web add github:ZHOUcourier/dsh-theme-whalegirl
```

**Repo:** [ZHOUcourier/dsh-theme-whalegirl](https://github.com/ZHOUcourier/dsh-theme-whalegirl) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client.js#--dsw-tokens](https://github.com/ZHOUcourier/dsh-theme-whalegirl/blob/HEAD/src/client.js)

### [dsh-theme-yanami-sky](https://github.com/lgYanami/dsh-theme-yanami-sky/tree/HEAD/package)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yanami-sky&scheme=dark"><img src="https://raw.githubusercontent.com/lgYanami/dsh-theme-yanami-sky/HEAD/assets/rooftop.jpg" width="360" alt="dsh-theme-yanami-sky preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yanami-sky&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Yanami Sky theme skin for the DeepSeek Harness Web GUI: rooftop backdrop, sky-blue light palette, and a faded Anna corner figure

```sh
dsh plugin --profile web add github:lgYanami/dsh-theme-yanami-sky
```

**Repo:** [lgYanami/dsh-theme-yanami-sky](https://github.com/lgYanami/dsh-theme-yanami-sky/tree/HEAD/package) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package/package.json#dsh.client](https://github.com/lgYanami/dsh-theme-yanami-sky/blob/HEAD/package/package.json)

### [dsh-theme-yangatc](https://github.com/YangAtC/dsh-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yangatc&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-yangatc preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yangatc&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 主题自定义插件：上传背景图（拉伸/适应/居中）+ 各界面层透明度调节，开箱即用（内置默认预设），设置持久化重启保留。Durable profile plugin for DeepSeek Harness.

```sh
dsh plugin --profile web add github:YangAtC/dsh-theme
```

**Repo:** [YangAtC/dsh-theme](https://github.com/YangAtC/dsh-theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/YangAtC/dsh-theme/blob/HEAD/package.json)

### [dsh-theme-yourname](https://github.com/elfin1z/dsh-theme-yourname)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yourname&scheme=dark"><img src="https://raw.githubusercontent.com/elfin1z/dsh-theme-yourname/HEAD/assets/sidebar.png" width="360" alt="dsh-theme-yourname preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-yourname&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Your Name starry-sky Web theme: plum palette, full-page starfield wallpaper, and floating stardust.

```sh
dsh plugin --profile web add github:elfin1z/dsh-theme-yourname
```

**Repo:** [elfin1z/dsh-theme-yourname](https://github.com/elfin1z/dsh-theme-yourname) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/elfin1z/dsh-theme-yourname/blob/HEAD/package.json)

### [dsh-themes-guillaum](https://github.com/guillaumemeyer/dsh-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-guillaum&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-themes-guillaum preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-guillaum&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Selectable DSH theme palettes (Tokyo Night, Catppuccin, Dracula, Gruvbox, Nord, One Dark) with live previews, applied from the General settings page.

```sh
dsh plugin --profile web add github:guillaumemeyer/dsh-themes
```

**Repo:** [guillaumemeyer/dsh-themes](https://github.com/guillaumemeyer/dsh-themes) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#dsh.client](https://github.com/guillaumemeyer/dsh-themes/blob/HEAD/package.json)

### [dsh-themes-naniwet](https://github.com/naniwet/dsh-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-naniwet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-themes-naniwet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-naniwet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Configurable skin for the DeepSeek Harness web UI

```sh
dsh plugin --profile web add github:naniwet/dsh-themes
```

**Repo:** [naniwet/dsh-themes](https://github.com/naniwet/dsh-themes) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/naniwet/dsh-themes/blob/HEAD/client.js)

### [dsh-themes-people-ai](https://github.com/95384/DSH-themes-people-ai)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-people-ai&scheme=dark"><img src="https://raw.githubusercontent.com/95384/DSH-themes-people-ai/HEAD/assets/background.jpg" width="360" alt="dsh-themes-people-ai preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-themes-people-ai&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

People AI wallpaper theme for the DeepSeek Harness Web GUI.

```sh
dsh plugin --profile web add github:95384/DSH-themes-people-ai
```

**Repo:** [95384/DSH-themes-people-ai](https://github.com/95384/DSH-themes-people-ai) · **License:** MIT · **Package:** [`people-ai`](https://www.npmjs.com/package/people-ai) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/95384/DSH-themes-people-ai/blob/HEAD/package.json)

### [dsh-thinking-status-customizer](https://github.com/Dbi-Eshuh/dsh-thinking-status-customizer)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-thinking-status-customizer&scheme=dark"><img src="https://raw.githubusercontent.com/Dbi-Eshuh/dsh-thinking-status-customizer/HEAD/assets/settings-preview.png" width="360" alt="dsh-thinking-status-customizer preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-thinking-status-customizer&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Lifecycle-safe CSS customizer for the visible DeepSeek Harness Web thinking status.

```sh
dsh plugin --profile web add github:Dbi-Eshuh/dsh-thinking-status-customizer
```

**Repo:** [Dbi-Eshuh/dsh-thinking-status-customizer](https://github.com/Dbi-Eshuh/dsh-thinking-status-customizer) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Dbi-Eshuh/dsh-thinking-status-customizer/blob/HEAD/package.json)

### [dsh-thirteen-bg](https://github.com/feng78-boop/dsh-thirteen-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-thirteen-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-thirteen-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-thirteen-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated and video live wallpaper for the DeepSeek Harness Web GUI — GIF, animated WebP/APNG images plus MP4/WebM video backgrounds, with auto format detection, a dim slider, and UI chrome tone matching.

```sh
dsh plugin --profile web add github:feng78-boop/dsh-thirteen-bg
```

**Repo:** [feng78-boop/dsh-thirteen-bg](https://github.com/feng78-boop/dsh-thirteen-bg) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/feng78-boop/dsh-thirteen-bg/blob/HEAD/package.json)

### [dsh-tp7-skin](https://github.com/adamwdff/dsh-tp7-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tp7-skin&scheme=dark"><img src="https://raw.githubusercontent.com/adamwdff/dsh-tp7-skin/master/docs/preview.png" width="360" alt="dsh-tp7-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-tp7-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Turbo Pascal 7.0 blue-screen skin for the dsh Web GUI.

```sh
dsh plugin --profile web add github:adamwdff/dsh-tp7-skin
```

**Repo:** [adamwdff/dsh-tp7-skin](https://github.com/adamwdff/dsh-tp7-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/adamwdff/dsh-tp7-skin/blob/HEAD/package.json)

### [dsh-ui-background](https://github.com/ropz12138/dsh-ui-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Conversation-column wallpaper: upload a raster, paint it behind the chat with a readable wash, and float the composer as an island.

```sh
dsh plugin --profile web add github:ropz12138/dsh-ui-background
```

**Repo:** [ropz12138/dsh-ui-background](https://github.com/ropz12138/dsh-ui-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/ropz12138/dsh-ui-background/blob/HEAD/package.json)

### [dsh-ui-beautify](https://github.com/Junt184/dsh-ui-beautify)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-beautify&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-beautify preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-beautify&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Apple-style appearance suite: wallpaper carousel with Ken Burns, glass blur, font presets, and particle backgrounds.

```sh
dsh plugin --profile web add github:Junt184/dsh-ui-beautify
```

**Repo:** [Junt184/dsh-ui-beautify](https://github.com/Junt184/dsh-ui-beautify) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Junt184/dsh-ui-beautify/blob/HEAD/package.json)

### [dsh-ui-beautify-zalpha](https://github.com/Zalpha263/dsh-ui-beautify)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-beautify-zalpha&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-beautify-zalpha preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-beautify-zalpha&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Web UI beautify client plugin with color presets for the main area, sidebar, message bubbles, and send button.

```sh
dsh plugin --profile web add github:Zalpha263/dsh-ui-beautify
```

**Repo:** [Zalpha263/dsh-ui-beautify](https://github.com/Zalpha263/dsh-ui-beautify) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Zalpha263/dsh-ui-beautify/blob/HEAD/lib/client.js)

### [dsh-ui-liteglass](https://github.com/mumuer1024/dsh-ui-liteglass)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-liteglass&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-liteglass preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-liteglass&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A lightweight appearance plugin for DeepSeek Harness: custom wallpaper, glass-like panel transparency, and accent color. Ships a host half plus a web client half in one npm package.

```sh
dsh plugin --profile web add github:mumuer1024/dsh-ui-liteglass
```

**Repo:** [mumuer1024/dsh-ui-liteglass](https://github.com/mumuer1024/dsh-ui-liteglass) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/mumuer1024/dsh-ui-liteglass/blob/HEAD/package.json)

### [dsh-ui-skin](https://github.com/huabai-flowerwhite/dsh-ui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ui-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

dsh ui skin — DeepSeek Harness UI 皮肤插件（静态壁纸 + 动态背景）

```sh
dsh plugin --profile web add github:huabai-flowerwhite/dsh-ui-skin
```

**Repo:** [huabai-flowerwhite/dsh-ui-skin](https://github.com/huabai-flowerwhite/dsh-ui-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/huabai-flowerwhite/dsh-ui-skin/blob/HEAD/lib/client.js)

### [dsh-unknown-theme](https://github.com/ycqaq233/dsh-unknown-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-unknown-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-unknown-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-unknown-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 官网视觉主题：官网流体渐变背景 + 交互网格 + 粒子鱼 LOGO + 标题聚光灯 + 官网质感磨砂玻璃（双模式）

```sh
dsh plugin --profile web add github:ycqaq233/dsh-unknown-theme
```

**Repo:** [ycqaq233/dsh-unknown-theme](https://github.com/ycqaq233/dsh-unknown-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/ycqaq233/dsh-unknown-theme/blob/HEAD/package.json)

### [dsh-uplink-skin](https://github.com/cavaljames/dsh-uplink-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-uplink-skin&scheme=dark"><img src="https://raw.githubusercontent.com/cavaljames/dsh-uplink-skin/master/preview/dark.svg" width="360" alt="dsh-uplink-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-uplink-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Uplink cyberpunk Web skin: indigo night, neon cyan/magenta, CRT scanlines, glass panels, and a terminal-style composer placeholder.

```sh
dsh plugin --profile web add github:cavaljames/dsh-uplink-skin
```

**Repo:** [cavaljames/dsh-uplink-skin](https://github.com/cavaljames/dsh-uplink-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/uplink.module.css#--dsw-tokens](https://github.com/cavaljames/dsh-uplink-skin/blob/HEAD/src/client/uplink.module.css)

### [dsh-use-wallpaper](https://github.com/yu502950715yang/dsh-use-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-use-wallpaper&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-use-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-use-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

为 DSH（DeepSeek Harness）Web GUI 提供 Wallpaper Engine 壁纸背景：Scene 壁纸由 Three.js / WebGPU（wasm）在浏览器实时渲染，视频壁纸直接播放、Web 壁纸加载，其余回退 preview 图 + Ken Burns。

```sh
dsh plugin --profile web add github:yu502950715yang/dsh-use-wallpaper
```

**Repo:** [yu502950715yang/dsh-use-wallpaper](https://github.com/yu502950715yang/dsh-use-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/yu502950715yang/dsh-use-wallpaper/blob/HEAD/package.json)

### [dsh-valley-pixel-skin](https://github.com/EachSheep/dsh-valley-pixel-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-valley-pixel-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-valley-pixel-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-valley-pixel-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

An original cozy farm pixel skin for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:EachSheep/dsh-valley-pixel-skin
```

**Repo:** [EachSheep/dsh-valley-pixel-skin](https://github.com/EachSheep/dsh-valley-pixel-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [patches.css#--dsw-tokens](https://github.com/EachSheep/dsh-valley-pixel-skin/blob/HEAD/patches.css)

### [dsh-visual-skin](https://github.com/HuggingFries/dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-visual-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-visual-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-visual-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Visual customization for the Web UI: localized wallpapers, theme management, and conversation readability controls.

```sh
dsh plugin --profile web add github:HuggingFries/dsh-skin
```

**Repo:** [HuggingFries/dsh-skin](https://github.com/HuggingFries/dsh-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/HuggingFries/dsh-skin/blob/HEAD/lib/client.js)

### [dsh-visual-skin-trrrrrry](https://github.com/trrrrrryg/dsh-visual-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-visual-skin-trrrrrry&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-visual-skin-trrrrrry preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-visual-skin-trrrrrry&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Skin Studio — 为 DeepSeek Harness (DSH) 打造的一键可视化换肤工具：Agent Skill + MCP Server + DSH 插件，图片即皮肤，隔离预览、人工确认后安全应用。A visual skin studio for DeepSeek Harness: design, preview and safely apply

```sh
dsh plugin --profile web add github:trrrrrryg/dsh-visual-skin
```

**Repo:** [trrrrrryg/dsh-visual-skin](https://github.com/trrrrrryg/dsh-visual-skin) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#devDependencies.@deepseek-ai/dsh](https://github.com/trrrrrryg/dsh-visual-skin/blob/HEAD/package.json)

### [dsh-vscode-theme](https://github.com/Sim-xia/dsh-vscode-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vscode-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-vscode-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-vscode-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Import VS Code .vsix themes into DeepSeek Harness Web

```sh
dsh plugin --profile web add github:Sim-xia/dsh-vscode-theme
```

**Repo:** [Sim-xia/dsh-vscode-theme](https://github.com/Sim-xia/dsh-vscode-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Sim-xia/dsh-vscode-theme/blob/HEAD/package.json)

### [dsh-wallpaper](https://github.com/Gao-Yee/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper&scheme=dark"><img src="https://raw.githubusercontent.com/Gao-Yee/dsh-wallpaper/HEAD/screenshots/screenshot-2.jpg" width="360" alt="dsh-wallpaper preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Custom wallpaper background for the dsh web GUI (light theme only): fixed cover image under translucent liquid-glass surfaces, with an in-page control panel.

```sh
dsh plugin --profile web add github:Gao-Yee/dsh-wallpaper
```

**Repo:** [Gao-Yee/dsh-wallpaper](https://github.com/Gao-Yee/dsh-wallpaper) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/Gao-Yee/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper_share](https://github.com/YRN-playmaker/dsh-wallpaper_share)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper_share&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper_share preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper_share&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine ↔ DeepSeek Harness wallpaper sync (display-only): the page background follows the current Wallpaper Engine wallpaper, with a wallpaper_share conversation-view tab (monitor selector, power toggle, focus mode, render-mode toggle, transparency/blur/shadow sliders)

```sh
dsh plugin --profile web add github:YRN-playmaker/dsh-wallpaper_share
```

**Repo:** [YRN-playmaker/dsh-wallpaper_share](https://github.com/YRN-playmaker/dsh-wallpaper_share) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/YRN-playmaker/dsh-wallpaper_share/blob/HEAD/package.json)

### [dsh-wallpaper-bg](https://github.com/nishuoyang/dsh-wallpaper-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 网页界面独立壁纸背景插件：内置壁纸 / 自定义上传 / Wallpaper Engine 壁纸库（只读）三种来源，支持图片、视频、场景预览渲染与遮罩·模糊·亮度·安全放大调节。

```sh
dsh plugin --profile web add github:nishuoyang/dsh-wallpaper-bg
```

**Repo:** [nishuoyang/dsh-wallpaper-bg](https://github.com/nishuoyang/dsh-wallpaper-bg) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/nishuoyang/dsh-wallpaper-bg/blob/HEAD/package.json)

### [dsh-wallpaper-chinarxq](https://github.com/RexCue/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-chinarxq&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-chinarxq preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-chinarxq&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper skin for the DeepSeek Harness web UI: image background with opacity, mask, and blur controls.

```sh
dsh plugin --profile web add github:RexCue/dsh-wallpaper
```

**Repo:** [RexCue/dsh-wallpaper](https://github.com/RexCue/dsh-wallpaper) · **License:** MIT · **Package:** [`dsh-wallpaper`](https://www.npmjs.com/package/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [client.js#--dsw-tokens](https://github.com/RexCue/dsh-wallpaper/blob/HEAD/client.js)

### [dsh-wallpaper-codemonk](https://github.com/codeMonkey-Pine/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-codemonk&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-codemonk preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-codemonk&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine integration for the dsh web GUI: scan the local Wallpaper Engine library (Steam workshop 431960 + local projects), use its wallpapers as the page background (image / video / web / scene-preview), and control them from a right-side '婢逛胶鐒婄拋鎹愵吀' panel (opacity, scope, fill, blur, vignette, fps, parallax

```sh
dsh plugin --profile web add github:codeMonkey-Pine/dsh-wallpaper
```

**Repo:** [codeMonkey-Pine/dsh-wallpaper](https://github.com/codeMonkey-Pine/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/codeMonkey-Pine/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-engine](https://github.com/drmi5446/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-engine preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine backgrounds for the DSH web GUI: render your local Wallpaper Engine Video/Web wallpapers behind the chat, with iOS-style liquid glass, adjustable scrim/border/blur.

```sh
dsh plugin --profile web add github:drmi5446/dsh-wallpaper-engine
```

**Repo:** [drmi5446/dsh-wallpaper-engine](https://github.com/drmi5446/dsh-wallpaper-engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/drmi5446/dsh-wallpaper-engine/blob/HEAD/lib/client.js)

### [dsh-wallpaper-engine-elysia39](https://github.com/elysia395/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-elysia39&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-engine-elysia39 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-elysia39&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine backgrounds for the DSH web GUI: render your local Wallpaper Engine Video/Web wallpapers behind the chat, with iOS-style liquid glass, adjustable scrim/border/blur.

```sh
dsh plugin --profile web add github:elysia395/dsh-wallpaper-engine
```

**Repo:** [elysia395/dsh-wallpaper-engine](https://github.com/elysia395/dsh-wallpaper-engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/elysia395/dsh-wallpaper-engine/blob/HEAD/package.json)

### [dsh-wallpaper-engine-marlonla](https://github.com/marlonLau/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-marlonla&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-engine-marlonla preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-marlonla&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

One-click DSH background switcher backed by local Wallpaper Engine images/videos (WE Web API first, Steam workshop/myprojects directory scan fallback)

```sh
dsh plugin --profile web add github:marlonLau/dsh-wallpaper-engine
```

**Repo:** [marlonLau/dsh-wallpaper-engine](https://github.com/marlonLau/dsh-wallpaper-engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/marlonLau/dsh-wallpaper-engine/blob/HEAD/lib/client.js)

### [dsh-wallpaper-engine-sakuraaa](https://github.com/sakuraaa667/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-sakuraaa&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-engine-sakuraaa preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-sakuraaa&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Use wallpapers downloaded in Wallpaper Engine as the DeepSeek Harness web background. 将 Wallpaper Engine 中已下载的壁纸用作 DeepSeek Harness 的背景。

```sh
dsh plugin --profile web add github:sakuraaa667/dsh-wallpaper-engine
```

**Repo:** [sakuraaa667/dsh-wallpaper-engine](https://github.com/sakuraaa667/dsh-wallpaper-engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [client/client.js#--dsw-tokens](https://github.com/sakuraaa667/dsh-wallpaper-engine/blob/HEAD/client/client.js)

### [dsh-wallpaper-engine-tianyada](https://github.com/TianYa-DAO/dsh-wallpaper-engine/tree/HEAD/packages/dsh-wallpaper-engine)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-tianyada&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-engine-tianyada preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-engine-tianyada&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Monorepo for dsh-wallpaper-engine: the installable DSH plugin and the DSH Windows desktop shell

```sh
dsh plugin --profile web add github:TianYa-DAO/dsh-wallpaper-engine
```

**Repo:** [TianYa-DAO/dsh-wallpaper-engine](https://github.com/TianYa-DAO/dsh-wallpaper-engine/tree/HEAD/packages/dsh-wallpaper-engine) · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-wallpaper-engine/package.json#dsh.bundle](https://github.com/TianYa-DAO/dsh-wallpaper-engine/blob/HEAD/packages/dsh-wallpaper-engine/package.json)

### [dsh-wallpaper-flyingpe](https://github.com/flyingpetals520/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-flyingpe&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-flyingpe preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-flyingpe&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH web client plugin: semi-transparent wallpaper background (image URL or local file, opacity/blur adjustable)

```sh
dsh plugin --profile web add github:flyingpetals520/dsh-wallpaper
```

**Repo:** [flyingpetals520/dsh-wallpaper](https://github.com/flyingpetals520/dsh-wallpaper) · **dsh:** 0.1.0-rc.8 · **Proof:** [package.json#dsh.client](https://github.com/flyingpetals520/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-keke050](https://github.com/keke050/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-keke050&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-keke050 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-keke050&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Set a custom background wallpaper for the DeepSeek Harness desktop app — presets, image URL, upload, and an opacity slider

```sh
dsh plugin --profile web add github:keke050/dsh-wallpaper
```

**Repo:** [keke050/dsh-wallpaper](https://github.com/keke050/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/keke050/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-lueb386l](https://github.com/lueb386-lgtm/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-lueb386l&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-lueb386l preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-lueb386l&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness wallpaper plugin (static dual-face package): host half serves /wallpaper/bing, client half provides the wallpaper settings page and rendering.

```sh
dsh plugin --profile web add github:lueb386-lgtm/dsh-wallpaper
```

**Repo:** [lueb386-lgtm/dsh-wallpaper](https://github.com/lueb386-lgtm/dsh-wallpaper) · **dsh:** 0.1.0-rc.7 · **Proof:** [package.json#dsh.client](https://github.com/lueb386-lgtm/dsh-wallpaper/blob/HEAD/package.json)

### [dsh-wallpaper-rnlao](https://github.com/RNlao/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rnlao&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-rnlao preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rnlao&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Choose an image or gradient as the DeepSeek Harness web background.

```sh
dsh plugin --profile web add github:RNlao/dsh-wallpaper
```

**Repo:** [RNlao/dsh-wallpaper](https://github.com/RNlao/dsh-wallpaper) · **License:** MIT · **Package:** [`dsh-wallpaper`](https://www.npmjs.com/package/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/RNlao/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-rotator](https://github.com/liceses/dsh-wallpaper-rotator/tree/HEAD/wallpaper-rotator)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rotator&scheme=dark"><img src="https://raw.githubusercontent.com/liceses/dsh-wallpaper-rotator/HEAD/demo-wallpapers/anima_base_v1_0-yoneyama_mai-whale_festival_v5_s3_steps_a_00001_.png" width="360" alt="dsh-wallpaper-rotator preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rotator&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 壁纸轮换插件：定时轮换应用背景壁纸（交叉淡化动效），内置 SVG 壁纸集，毛玻璃/压暗/文字阴影/背景不透明度等可读性调节，设置页可配置。

```sh
dsh plugin --profile web add github:liceses/dsh-wallpaper-rotator
```

**Repo:** [liceses/dsh-wallpaper-rotator](https://github.com/liceses/dsh-wallpaper-rotator/tree/HEAD/wallpaper-rotator) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [wallpaper-rotator/package.json#dsh.bundle](https://github.com/liceses/dsh-wallpaper-rotator/blob/HEAD/wallpaper-rotator/package.json)

### [dsh-wallpaper-rotator-enhanced](https://github.com/Jieice/dsh-wallpaper-rotator-enhanced)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rotator-enhanced&scheme=dark"><img src="https://raw.githubusercontent.com/Jieice/dsh-wallpaper-rotator-enhanced/HEAD/docs/preview-1.png" width="360" alt="dsh-wallpaper-rotator-enhanced preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-rotator-enhanced&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 壁纸轮换插件：定时轮换应用背景壁纸（交叉淡化动效），内置 SVG 壁纸集，毛玻璃/压暗/文字阴影/背景不透明度等可读性调节，设置页可配置。

```sh
dsh plugin --profile web add github:Jieice/dsh-wallpaper-rotator-enhanced
```

**Repo:** [Jieice/dsh-wallpaper-rotator-enhanced](https://github.com/Jieice/dsh-wallpaper-rotator-enhanced) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Jieice/dsh-wallpaper-rotator-enhanced/blob/HEAD/lib/client.js)

### [dsh-wallpaper-scigeoli](https://github.com/SciGeoLight/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-scigeoli&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-scigeoli preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-scigeoli&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 客户端插件：在「设置」里上传壁纸，并调整磨砂玻璃（透明度 / 模糊 / 饱和度）。

```sh
dsh plugin --profile web add github:SciGeoLight/dsh-wallpaper
```

**Repo:** [SciGeoLight/dsh-wallpaper](https://github.com/SciGeoLight/dsh-wallpaper) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/SciGeoLight/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-wallpaper-skin](https://github.com/ddbj-hub/dsh-wallpaper-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Persistent wallpaper skin: static image or muted looping video background with translucent panels, path editable live from Settings Plugins.

```sh
dsh plugin --profile web add github:ddbj-hub/dsh-wallpaper-skin
```

**Repo:** [ddbj-hub/dsh-wallpaper-skin](https://github.com/ddbj-hub/dsh-wallpaper-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ddbj-hub/dsh-wallpaper-skin/blob/HEAD/lib/client.js)

### [dsh-wallpaper-zypchloe](https://github.com/zypchloe-del/dsh-wallpaper)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-zypchloe&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-wallpaper-zypchloe preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wallpaper-zypchloe&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness (DSH) web GUI 换壁纸插件：上传自定义壁纸铺满整个界面背景，本地持久化(IndexedDB)，左下角可拖拽的换壁纸按钮 + 设置面板。

```sh
dsh plugin --profile web add github:zypchloe-del/dsh-wallpaper
```

**Repo:** [zypchloe-del/dsh-wallpaper](https://github.com/zypchloe-del/dsh-wallpaper) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/zypchloe-del/dsh-wallpaper/blob/HEAD/lib/client.js)

### [dsh-we-wallpaper-sync](https://github.com/tiger0012/dsh-we-wallpaper-sync)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-we-wallpaper-sync&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-we-wallpaper-sync preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-we-wallpaper-sync&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

把 Wallpaper Engine（小红车，Steam 431960）创意工坊壁纸浏览、搜索、下载并接入 DSH 皮肤中心的可复用技能。

```sh
dsh plugin --profile web add github:tiger0012/dsh-we-wallpaper-sync
```

**Repo:** [tiger0012/dsh-we-wallpaper-sync](https://github.com/tiger0012/dsh-we-wallpaper-sync) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/tiger0012/dsh-we-wallpaper-sync/blob/HEAD/package.json)

### [dsh-web-skin](https://github.com/SnoWinKK/dsh-web-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Permanent wallpaper skin for the DSH web UI: the host serves any local image over an HTTP route, the client pins it behind the window, makes theme surfaces translucent, and offers a Settings → 背景图 panel to change the image anytime — survives restarts, no re-define needed.

```sh
dsh plugin --profile web add github:SnoWinKK/dsh-web-skin
```

**Repo:** [SnoWinKK/dsh-web-skin](https://github.com/SnoWinKK/dsh-web-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/SnoWinKK/dsh-web-skin/blob/HEAD/package.json)

### [dsh-web-ui](https://github.com/zhu1090093659/dsh-web)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-ui&scheme=dark"><img src="https://raw.githubusercontent.com/zhu1090093659/dsh-web-ui/main/docs/screenshots/13-hero-main.png" width="360" alt="dsh-web-ui preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-ui&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Third-party plugin/skin collection for the dsh Web UI. Skin center routes around the theme-persistence gap. Also listed in awesome-dsh-plugins.

```sh
dsh plugin --profile web add github:zhu1090093659/dsh-web
```

**Repo:** [zhu1090093659/dsh-web](https://github.com/zhu1090093659/dsh-web) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/zhu1090093659/dsh-web/blob/HEAD/package.json)

### [dsh-web-ui-skin](https://github.com/crack-time/dsh-web-ui-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-ui-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-web-ui-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-web-ui-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pastoral cottage skin for the DSH web GUI: full-screen wallpaper with frosted-glass panels

```sh
dsh plugin --profile web add github:crack-time/dsh-web-ui-skin
```

**Repo:** [crack-time/dsh-web-ui-skin](https://github.com/crack-time/dsh-web-ui-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/crack-time/dsh-web-ui-skin/blob/HEAD/package.json)

### [dsh-webui-background](https://github.com/lx963/dsh-webui-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webui-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-webui-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webui-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Standalone DeepSeek Harness plugin for a configurable Web UI background

```sh
dsh plugin --profile web add github:lx963/dsh-webui-background
```

**Repo:** [lx963/dsh-webui-background](https://github.com/lx963/dsh-webui-background) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/lx963/dsh-webui-background/blob/HEAD/package.json)

### [dsh-webUI-Glass-Theme](https://github.com/makuralymi/dsh-webUI-Glass-Theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webUI-Glass-Theme&scheme=dark"><img src="https://raw.githubusercontent.com/makuralymi/dsh-webUI-Glass-Theme/master/assets/sc.png" width="360" alt="dsh-webUI-Glass-Theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webUI-Glass-Theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Frosted-glass theme for the dsh Web UI: translucent surfaces and a global backdrop blur.

```sh
dsh plugin --profile web add github:makuralymi/dsh-webUI-Glass-Theme
```

**Repo:** [makuralymi/dsh-webUI-Glass-Theme](https://github.com/makuralymi/dsh-webUI-Glass-Theme) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/makuralymi/dsh-webUI-Glass-Theme/blob/HEAD/package.json)

### [dsh-wechat-mobile-skin](https://github.com/xdongHo/dsh-wechat-mobile-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-mobile-skin&scheme=dark"><img src="https://raw.githubusercontent.com/xdongHo/dsh-wechat-mobile-skin/HEAD/docs/screenshot-new.png" width="360" alt="dsh-wechat-mobile-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wechat-mobile-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

WeChat-style mobile skin for the DeepSeek Harness Web GUI. Mobile browsers get a WeChat chat-list (sessions as contacts) and a WeChat-style chat page; desktop stays untouched. · DeepSeek Harness 移动端微信风格皮肤：手机浏览器自动切换微信聊天交互，历史会话展示为微信好友样式，解决移动端排版问题；桌面端零改动。

```sh
dsh plugin --profile web add github:xdongHo/dsh-wechat-mobile-skin
```

**Repo:** [xdongHo/dsh-wechat-mobile-skin](https://github.com/xdongHo/dsh-wechat-mobile-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/xdongHo/dsh-wechat-mobile-skin/blob/HEAD/package.json)

### [dsh-weniger-theme](https://github.com/lesliechowsh/dsh-weniger-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-weniger-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-weniger-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-weniger-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Weniger — "less, but better": a Dieter Rams-inspired theme for the DeepSeek Harness Web GUI. Warm paper whites, hairline borders, one signal-orange accent, squared 0-4px geometry, flat surfaces, one Swiss type stack.

```sh
dsh plugin --profile web add github:lesliechowsh/dsh-weniger-theme
```

**Repo:** [lesliechowsh/dsh-weniger-theme](https://github.com/lesliechowsh/dsh-weniger-theme) · **dsh:** 0.1.0-rc.7 · **Proof:** [package.json#dsh.client](https://github.com/lesliechowsh/dsh-weniger-theme/blob/HEAD/package.json)

### [dsh-whale-background](https://github.com/tuogusa/dsh-whale-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-background&scheme=dark"><img src="https://raw.githubusercontent.com/tuogusa/dsh-whale-background/HEAD/assets/wallpaper.jpg" width="360" alt="dsh-whale-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Deep-sea whale-girl wallpaper with a translucent app surface for the DeepSeek Harness web UI.

```sh
dsh plugin --profile web add github:tuogusa/dsh-whale-background
```

**Repo:** [tuogusa/dsh-whale-background](https://github.com/tuogusa/dsh-whale-background) · **License:** MIT · **Package:** [`dsh-whale-background`](https://www.npmjs.com/package/dsh-whale-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client.template.js#--dsw-tokens](https://github.com/tuogusa/dsh-whale-background/blob/HEAD/src/client.template.js)

### [dsh-wx-skin](https://github.com/wangxilhy23/dsh-wx-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wx-skin&scheme=dark"><img src="https://raw.githubusercontent.com/wangxilhy23/dsh-wx-skin/HEAD/assets/demo1.png" width="360" alt="dsh-wx-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-wx-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Full-screen wallpaper skin: local image or URL background with presets, dim, blur, and persistence.

```sh
dsh plugin --profile web add github:wangxilhy23/dsh-wx-skin
```

**Repo:** [wangxilhy23/dsh-wx-skin](https://github.com/wangxilhy23/dsh-wx-skin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/wangxilhy23/dsh-wx-skin/blob/HEAD/package.json)

### [dsh-x9-theme](https://github.com/X9wd09ncc/dsh-x9-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-x9-theme&scheme=dark"><img src="https://raw.githubusercontent.com/X9wd09ncc/dsh-x9-theme/HEAD/assets/screenshots/background.png" width="360" alt="dsh-x9-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-x9-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness WebUI 主题插件：6 种预设风格、背景图片（本地上传/路径/URL）、分区独立样式（毛玻璃/浮雕/霓虹等）、四区透明度、分区自定义 CSS（免 F12 显示当前样式）、字体/阴影/动效等全套外观定制

```sh
dsh plugin --profile web add github:X9wd09ncc/dsh-x9-theme
```

**Repo:** [X9wd09ncc/dsh-x9-theme](https://github.com/X9wd09ncc/dsh-x9-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/X9wd09ncc/dsh-x9-theme/blob/HEAD/package.json)

### [dsh-xiaoxinxin-skin](https://github.com/tinnyxx/dsh-xiaoxinxin-skin/tree/HEAD/maid-atelier)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xiaoxinxin-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-xiaoxinxin-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-xiaoxinxin-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness WebUI 蜡笔小新主题皮肤（基于 dsh-deep-whale maid-atelier 工程）

```sh
dsh plugin --profile web add github:tinnyxx/dsh-xiaoxinxin-skin
```

**Repo:** [tinnyxx/dsh-xiaoxinxin-skin](https://github.com/tinnyxx/dsh-xiaoxinxin-skin/tree/HEAD/maid-atelier) · **dsh:** 0.1.1-rc.2 · **Proof:** [maid-atelier/package.json#dsh.bundle](https://github.com/tinnyxx/dsh-xiaoxinxin-skin/blob/HEAD/maid-atelier/package.json)

### [dsh-yelan-skin](https://github.com/oevon364-ship-it/dsh-yelan-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yelan-skin&scheme=dark"><img src="https://raw.githubusercontent.com/oevon364-ship-it/dsh-yelan-skin/HEAD/screenshots/preview-3.png" width="360" alt="dsh-yelan-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yelan-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

17-theme Yelan skin pack for DeepSeek Harness (dsh) - 夜兰皮肤包

```sh
dsh plugin --profile web add github:oevon364-ship-it/dsh-yelan-skin
```

**Repo:** [oevon364-ship-it/dsh-yelan-skin](https://github.com/oevon364-ship-it/dsh-yelan-skin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [yelan-harness/theme.css#--dsw-tokens](https://github.com/oevon364-ship-it/dsh-yelan-skin/blob/HEAD/yelan-harness/theme.css)

### [dskin](https://github.com/dancingmemory/dskin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dskin&scheme=dark"><img src="https://raw.githubusercontent.com/dancingmemory/dskin/main/preview/dark.png" width="360" alt="dskin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dskin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cartoon pixel skin for the dsh Web GUI: living pixel pets that stroll, blink, and hop.

```sh
dsh plugin --profile web add github:dancingmemory/dskin
```

**Repo:** [dancingmemory/dskin](https://github.com/dancingmemory/dskin) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/dancingmemory/dskin/blob/HEAD/package.json)

### [galgame-skin](https://github.com/Shmilyol/dsh-hiyori-web-ui)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=galgame-skin&scheme=dark"><img src="https://raw.githubusercontent.com/Shmilyol/dsh-hiyori-web-ui/HEAD/docs/readme/hero.png" width="360" alt="galgame-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=galgame-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

给 DeepSeek Harness Web 一套暖色、温柔的界面，也给每段任务一位会回应你的桃濑日和（Live2D 角色）。

```sh
dsh plugin --profile web add github:Shmilyol/dsh-hiyori-web-ui
```

**Repo:** [Shmilyol/dsh-hiyori-web-ui](https://github.com/Shmilyol/dsh-hiyori-web-ui) · **dsh:** 0.2.1-rc.5 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Shmilyol/dsh-hiyori-web-ui/blob/HEAD/package.json)

### [Genshin-odette-skin-dsh](https://github.com/lkdx0220/Genshin-odette-skin-dsh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=Genshin-odette-skin-dsh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="Genshin-odette-skin-dsh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=Genshin-odette-skin-dsh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Odette 冰雪梦幻主题：深/浅双模式 UI 美化皮肤（背景图 + 主题 token + 毛玻璃）

```sh
dsh plugin --profile web add github:lkdx0220/Genshin-odette-skin-dsh
```

**Repo:** [lkdx0220/Genshin-odette-skin-dsh](https://github.com/lkdx0220/Genshin-odette-skin-dsh) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/enhance.css#--dsw-tokens](https://github.com/lkdx0220/Genshin-odette-skin-dsh/blob/HEAD/src/client/enhance.css)

### [ikun-theme-skin](https://github.com/AKS1st/ikun-theme-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ikun-theme-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="ikun-theme-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ikun-theme-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

IKUN 主题皮肤 for DeepSeek Harness — ikun 应援主题（星蓝昼/夜、背带裤黑金三套配色接入系统主题列表）、全屏壁纸轮播、基尼太美音乐盒、发送自动播「你干嘛~哎哟」

```sh
dsh plugin --profile web add github:AKS1st/ikun-theme-skin
```

**Repo:** [AKS1st/ikun-theme-skin](https://github.com/AKS1st/ikun-theme-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/AKS1st/ikun-theme-skin/blob/HEAD/package.json)

### [jarvis-skin-publish-dsh-client-ui-skin-jarvis-own](https://github.com/YiCheng-Zzz/jarvis-skin-publish-dsh-client-ui-skin-jarvis-own)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=jarvis-skin-publish-dsh-client-ui-skin-jarvis-own&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="jarvis-skin-publish-dsh-client-ui-skin-jarvis-own preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=jarvis-skin-publish-dsh-client-ui-skin-jarvis-own&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Jarvis blue-tech HUD skin for the DSH web GUI: deep blue-black palette, ice-cyan neon tokens, glass panels, HUD corners, and a breathing J.A.R.V.I.S. watermark that answers FOR YOU, SIR, ALWAYS while the agent thinks.

```sh
dsh plugin --profile web add github:YiCheng-Zzz/jarvis-skin-publish-dsh-client-ui-skin-jarvis-own
```

**Repo:** [YiCheng-Zzz/jarvis-skin-publish-dsh-client-ui-skin-jarvis-own](https://github.com/YiCheng-Zzz/jarvis-skin-publish-dsh-client-ui-skin-jarvis-own) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/YiCheng-Zzz/jarvis-skin-publish-dsh-client-ui-skin-jarvis-own/blob/HEAD/lib/client.js)

### [kaori-theme](https://github.com/Bonny0430/kaori-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=kaori-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Bonny0430/kaori-theme/HEAD/images/03-mockup-a.png" width="360" alt="kaori-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=kaori-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

kaori theme for DeepSeek Harness.

```sh
dsh plugin --profile web add github:Bonny0430/kaori-theme
```

**Repo:** [Bonny0430/kaori-theme](https://github.com/Bonny0430/kaori-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [kaori-kitten-v3.css#--dsw-tokens](https://github.com/Bonny0430/kaori-theme/blob/HEAD/kaori-kitten-v3.css)

### [majia7-dsh-skin](https://github.com/Carlown/majia7-dsh-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=majia7-dsh-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="majia7-dsh-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=majia7-dsh-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

majia7-skin 四档爆改版：an opt-in adaptive reasoning slider skin for DeepSeek Harness

```sh
dsh plugin --profile web add github:Carlown/majia7-dsh-skin
```

**Repo:** [Carlown/majia7-dsh-skin](https://github.com/Carlown/majia7-dsh-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Carlown/majia7-dsh-skin/blob/HEAD/package.json)

### [my-skin-for-DeepSeek-Harness](https://github.com/EphoReal/my-skin-for-DeepSeek-Harness)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=my-skin-for-DeepSeek-Harness&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="my-skin-for-DeepSeek-Harness preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=my-skin-for-DeepSeek-Harness&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 皮肤扩展插件 Skin plugin

```sh
dsh plugin --profile web add github:EphoReal/my-skin-for-DeepSeek-Harness
```

**Repo:** [EphoReal/my-skin-for-DeepSeek-Harness](https://github.com/EphoReal/my-skin-for-DeepSeek-Harness) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/EphoReal/my-skin-for-DeepSeek-Harness/blob/HEAD/package.json)

### [open-sea-skin](https://github.com/d-dev0101/open-sea-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=open-sea-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="open-sea-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=open-sea-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Realtime WebGPU ocean skin for DeepSeek Harness, Chrome, and Edge

```sh
dsh plugin --profile web add github:d-dev0101/open-sea-skin
```

**Repo:** [d-dev0101/open-sea-skin](https://github.com/d-dev0101/open-sea-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [harness-plugin/package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/d-dev0101/open-sea-skin/blob/HEAD/harness-plugin/package.json)

### [particle-background](https://github.com/barucaa908/particle-background/tree/HEAD/plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=particle-background&scheme=dark"><img src="https://raw.githubusercontent.com/barucaa908/particle-background/HEAD/release/screenshots/blog-light.png" width="360" alt="particle-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=particle-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web GUI 粒子背景：星座连线 + 星云光晕 + 鼠标交互，主题自适应

```sh
dsh plugin --profile web add github:barucaa908/particle-background
```

**Repo:** [barucaa908/particle-background](https://github.com/barucaa908/particle-background/tree/HEAD/plugin) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [plugin/package.json#dsh.client](https://github.com/barucaa908/particle-background/blob/HEAD/plugin/package.json)

### [pdf-background-gray-codex-skill](https://github.com/zjsthmjialin/pdf-background-gray-codex-skill/tree/HEAD/dsh-pdf-background-gray)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=pdf-background-gray-codex-skill&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="pdf-background-gray-codex-skill preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=pdf-background-gray-codex-skill&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Codex skill for removing gray backgrounds from scanned PDFs without changing resolution or anti-aliased text.

```sh
dsh plugin --profile web add github:zjsthmjialin/pdf-background-gray-codex-skill
```

**Repo:** [zjsthmjialin/pdf-background-gray-codex-skill](https://github.com/zjsthmjialin/pdf-background-gray-codex-skill/tree/HEAD/dsh-pdf-background-gray) · **dsh:** 0.1.1-rc.2 · **Proof:** [dsh-pdf-background-gray/package.json#dsh.bundle](https://github.com/zjsthmjialin/pdf-background-gray-codex-skill/blob/HEAD/dsh-pdf-background-gray/package.json)

### [pixel-skin](https://github.com/zhuifengqug/pixel-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=pixel-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="pixel-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=pixel-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Web 的宝可梦风像素皮肤：能力等级面板、推理档位补全、四色主题、像素字体、HP 段与 GBA 窗框。

```sh
dsh plugin --profile web add github:zhuifengqug/pixel-skin
```

**Repo:** [zhuifengqug/pixel-skin](https://github.com/zhuifengqug/pixel-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zhuifengqug/pixel-skin/blob/HEAD/package.json)

### [shuimo-skin](https://github.com/cnskycn/shuimo-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=shuimo-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="shuimo-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=shuimo-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

水墨国风皮肤 for DeepSeek Harness Web: rice-paper warm palette + ink bamboo / distant mountains / plum blossom / seal decorations + falling bamboo leaves animation

```sh
dsh plugin --profile web add github:cnskycn/shuimo-skin
```

**Repo:** [cnskycn/shuimo-skin](https://github.com/cnskycn/shuimo-skin) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/cnskycn/shuimo-skin/blob/HEAD/package.json)

### [touhou-hakurei](https://github.com/xiake595/touhou-hakurei)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=touhou-hakurei&scheme=dark"><img src="https://raw.githubusercontent.com/xiake595/touhou-hakurei/master/preview/dark.webp" width="360" alt="touhou-hakurei preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=touhou-hakurei&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

Touhou Hakurei Shrine skin: day/night shrine wallpapers, Reimu portraits, vermilion-and-paper framed sidebar and composer, gold shrine chrome.

```sh
dsh plugin --profile web add github:xiake595/touhou-hakurei
```

**Repo:** [xiake595/touhou-hakurei](https://github.com/xiake595/touhou-hakurei) · **License:** CC-BY-NC-SA-4.0 · **dsh:** 0.1.1-rc.2 · **Proof:** [src/client/hakurei.module.css#--dsw-tokens](https://github.com/xiake595/touhou-hakurei/blob/HEAD/src/client/hakurei.module.css)

### [ui-theme-background-custom](https://github.com/wwxiaoqi/ui-theme-background-custom)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=ui-theme-background-custom&scheme=dark"><img src="https://raw.githubusercontent.com/wwxiaoqi/ui-theme-background-custom/HEAD/PictureExamples.webp" width="360" alt="ui-theme-background-custom preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=ui-theme-background-custom&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web UI plugin: a local-image page background with per-surface opacity and transparency modes, plus an editable plugin-settings card that works on stock builds via a built-in settings

```sh
dsh plugin --profile web add github:wwxiaoqi/ui-theme-background-custom
```

**Repo:** [wwxiaoqi/ui-theme-background-custom](https://github.com/wwxiaoqi/ui-theme-background-custom) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/wwxiaoqi/ui-theme-background-custom/blob/HEAD/package.json)

### [uiskin-theme](https://github.com/chouxiaohuai/dsh-uiskin-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=uiskin-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="uiskin-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=uiskin-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Blue Glass Theme (ocean fantasy) for DeepSeek Harness Web — a static profile bundle. 海洋幻想主题：海洋背景、玻璃气泡、海洋侧边栏、鲸鱼设置按钮、炫彩模型文字。

```sh
dsh plugin --profile web add github:chouxiaohuai/dsh-uiskin-theme
```

**Repo:** [chouxiaohuai/dsh-uiskin-theme](https://github.com/chouxiaohuai/dsh-uiskin-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/chouxiaohuai/dsh-uiskin-theme/blob/HEAD/package.json)

### [wallpaper-engine-dsh](https://github.com/Weilv-D/wallpaper-engine-dsh)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=wallpaper-engine-dsh&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="wallpaper-engine-dsh preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=wallpaper-engine-dsh&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wallpaper Engine library as the DSH web GUI background — video/web/still wallpapers, rotation lists, search, resource monitor, bilingual UI.

```sh
dsh plugin --profile web add github:Weilv-D/wallpaper-engine-dsh
```

**Repo:** [Weilv-D/wallpaper-engine-dsh](https://github.com/Weilv-D/wallpaper-engine-dsh) · **dsh:** 0.1.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Weilv-D/wallpaper-engine-dsh/blob/HEAD/lib/client.js)

### [wallpaper-plugin](https://github.com/Ayase34/wallpaper-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=wallpaper-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="wallpaper-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=wallpaper-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH 壁纸插件：预设/主题管理 + 壁纸素材库

```sh
dsh plugin --profile web add github:Ayase34/wallpaper-plugin
```

**Repo:** [Ayase34/wallpaper-plugin](https://github.com/Ayase34/wallpaper-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [.dsh-plugin/client.js#--dsw-tokens](https://github.com/Ayase34/wallpaper-plugin/blob/HEAD/.dsh-plugin/client.js)

### [web-background](https://github.com/goatbroai/web-background)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=web-background&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="web-background preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=web-background&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness web background settings plugin with solid color, image, and opacity controls.

```sh
dsh plugin --profile web add github:goatbroai/web-background
```

**Repo:** [goatbroai/web-background](https://github.com/goatbroai/web-background) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/goatbroai/web-background/blob/HEAD/package.json)

### [wishadel-theme](https://github.com/cdxDNRF/dsh-wishadel-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=wishadel-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="wishadel-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=wishadel-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Wishadel demolition-terminal skin + task board, git graph, project panel and settings center for DeepSeek Harness Web GUI

```sh
dsh plugin --profile web add github:cdxDNRF/dsh-wishadel-theme
```

**Repo:** [cdxDNRF/dsh-wishadel-theme](https://github.com/cdxDNRF/dsh-wishadel-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [src/theme.css#--dsw-tokens](https://github.com/cdxDNRF/dsh-wishadel-theme/blob/HEAD/src/theme.css)

### [xiao-theme-dsh-ui-plugin](https://github.com/jinxlux/xiao-theme-dsh-ui-plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=xiao-theme-dsh-ui-plugin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="xiao-theme-dsh-ui-plugin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=xiao-theme-dsh-ui-plugin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

魈主题 TS 版：青玉配色 + 吉祥物 + 魈式语气（中/英模板 + 自定义提示词）+ 磨砂背景（dsh bundle 插件，pnpm 管理，TypeScript 构建；与 xiao-ui-theme 功能一致）

```sh
dsh plugin --profile web add github:jinxlux/xiao-theme-dsh-ui-plugin
```

**Repo:** [jinxlux/xiao-theme-dsh-ui-plugin](https://github.com/jinxlux/xiao-theme-dsh-ui-plugin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/jinxlux/xiao-theme-dsh-ui-plugin/blob/HEAD/package.json)

## Companions

Desktop pets and extras that live beside the UI. Not token skins — still part of the dive.

### [deepseek-harness-aventurine-skin](https://github.com/ZZH0503/deepseek-harness-aventurine-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-aventurine-skin&scheme=dark"><img src="https://raw.githubusercontent.com/ZZH0503/deepseek-harness-aventurine-skin/HEAD/assets/img/pet_face_preview.jpg" width="360" alt="deepseek-harness-aventurine-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-aventurine-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《崩坏：星穹铁道》砂金·戏浪主题皮肤插件：深海洋底配色、多层景深、沉浸式双立绘、砂金桌宠与任务台词气泡、全屏开屏动画、完整设置控制。素材来自官方渠道，非商用同人作品。

```sh
dsh plugin --profile web add github:ZZH0503/deepseek-harness-aventurine-skin
```

**Repo:** [ZZH0503/deepseek-harness-aventurine-skin](https://github.com/ZZH0503/deepseek-harness-aventurine-skin) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ZZH0503/deepseek-harness-aventurine-skin/blob/HEAD/lib/client.js)

### [deepseek-harness-desktop-themes](https://github.com/Zenolzx/deepseek-harness-desktop-themes)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-desktop-themes&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="deepseek-harness-desktop-themes preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=deepseek-harness-desktop-themes&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness Desktop Themes — an installable, configurable, uninstallable desktop appearance plugin: six signature themes, font presets, live particle/glow effects, durable custom wallpaper, glassmorphism, custom color themes, and a draggable desktop pet with a quick-switch menu.

```sh
dsh plugin --profile web add github:Zenolzx/deepseek-harness-desktop-themes
```

**Repo:** [Zenolzx/deepseek-harness-desktop-themes](https://github.com/Zenolzx/deepseek-harness-desktop-themes) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/Zenolzx/deepseek-harness-desktop-themes/blob/HEAD/package.json)

### [dsh-aemeath-pet](https://github.com/culture-flask/dsh-aemeath-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aemeath-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Aemeath desktop pet for the DeepSeek Harness web GUI: a pixel-art companion that idles, works, waits, and reacts alongside the agent.

```sh
dsh plugin --profile web add github:culture-flask/dsh-aemeath-pet
```

**Repo:** [culture-flask/dsh-aemeath-pet](https://github.com/culture-flask/dsh-aemeath-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/culture-flask/dsh-aemeath-pet/blob/HEAD/package.json)

### [dsh-aemeath-theme](https://github.com/duty25/dsh-aemeath-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-aemeath-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-aemeath-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

鸣潮·爱弥斯 像素风全局主题：像素小爱弥斯桌宠、星夜背景、像素按键、频段柱设置页与启明星光刃滑块，手机与电脑都适配。非官方同人作品。

```sh
dsh plugin --profile web add github:duty25/dsh-aemeath-theme
```

**Repo:** [duty25/dsh-aemeath-theme](https://github.com/duty25/dsh-aemeath-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/duty25/dsh-aemeath-theme/blob/HEAD/lib/client.js)

### [dsh-air-theme](https://github.com/Okazaki01/dsh-air-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-air-theme&scheme=dark"><img src="https://raw.githubusercontent.com/Okazaki01/dsh-air-theme/HEAD/preview/dark.png" width="360" alt="dsh-air-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-air-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

《AIR》夏日青空 — 高定制动漫主题皮肤 for the DeepSeek Harness web GUI. Full-viewport 神尾观铃 (Misuzu) sky backdrop, Q版 mascot sidebar, feather-fall / cloud-drift ambience, magic-circle thinking hook, hot-swappable via dsh-skin-switch.

```sh
dsh plugin --profile web add github:Okazaki01/dsh-air-theme
```

**Repo:** [Okazaki01/dsh-air-theme](https://github.com/Okazaki01/dsh-air-theme) · **dsh:** 0.1.7-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/Okazaki01/dsh-air-theme/blob/HEAD/lib/client.js)

### [dsh-anime-theme-huantest](https://github.com/huantest2024/dsh-anime-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-theme-huantest&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-anime-theme-huantest preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-anime-theme-huantest&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

二次元主题插件：深色模式下的全屏动漫壁纸 + 半透明玻璃面板 + ZCode 中性深灰调色 + 右下角随机动图挂件（间谍过家家 / Lycoris Recoil）

```sh
dsh plugin --profile web add github:huantest2024/dsh-anime-theme
```

**Repo:** [huantest2024/dsh-anime-theme](https://github.com/huantest2024/dsh-anime-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [client-src.js#--dsw-tokens](https://github.com/huantest2024/dsh-anime-theme/blob/HEAD/client-src.js)

### [dsh-answer-pet](https://github.com/Nanki-nn/dsh-answer-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-answer-pet&scheme=dark"><img src="https://raw.githubusercontent.com/Nanki-nn/dsh-answer-pet/HEAD/assets/dsh-answer-pet-demo.gif" width="360" alt="dsh-answer-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-answer-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Blue-whale overlay pet that shows per-session answer progress, token rate, tool trace, and elapsed time on live status cards.

```sh
dsh plugin --profile web add github:Nanki-nn/dsh-answer-pet
```

**Repo:** [Nanki-nn/dsh-answer-pet](https://github.com/Nanki-nn/dsh-answer-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Nanki-nn/dsh-answer-pet/blob/HEAD/package.json)

### [dsh-ayaka-theme](https://github.com/l-vM2k/dsh-ayaka-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ayaka-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-ayaka-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ayaka-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kamisato Ayaka ice-bloom theme + desktop pet for DeepSeek Harness Web Client

```sh
dsh plugin --profile web add github:l-vM2k/dsh-ayaka-theme
```

**Repo:** [l-vM2k/dsh-ayaka-theme](https://github.com/l-vM2k/dsh-ayaka-theme) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/l-vM2k/dsh-ayaka-theme/blob/HEAD/package.json)

### [dsh-blue-whale-maid](https://github.com/yuxino/dsh-blue-whale-maid)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blue-whale-maid&scheme=dark"><img src="https://raw.githubusercontent.com/yuxino/dsh-blue-whale-maid/HEAD/assets/spritesheet.webp" width="360" alt="dsh-blue-whale-maid preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-blue-whale-maid&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A desktop pixel pet for the DeepSeek Harness web GUI.

```sh
dsh plugin --profile web add github:yuxino/dsh-blue-whale-maid
```

**Repo:** [yuxino/dsh-blue-whale-maid](https://github.com/yuxino/dsh-blue-whale-maid) · **License:** MIT · **Package:** [`dsh-blue-whale-maid`](https://www.npmjs.com/package/dsh-blue-whale-maid) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/yuxino/dsh-blue-whale-maid/blob/HEAD/package.json)

### [dsh-client-ui-pet](https://github.com/ZhanboHua/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek whale overlay pet: in-place swim, session-state frames, drag, and a click-open API stats panel.

```sh
dsh plugin --profile web add github:ZhanboHua/dsh-pet
```

**Repo:** [ZhanboHua/dsh-pet](https://github.com/ZhanboHua/dsh-pet) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/ZhanboHua/dsh-pet/blob/HEAD/package.json)

### [dsh-client-ui-skin-tianlight](https://github.com/MilkySnowWay123/dsh-client-ui-skin-tianlight)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-tianlight&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-client-ui-skin-tianlight preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-skin-tianlight&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Tianlight skin for the dsh web GUI: Makoto Shinkai daylight skies, a looping video wallpaper, a wallpaper library with upload/rotation, optional WebWallGL scene support, and a draggable Mint chibi-cat desktop companion

```sh
dsh plugin --profile web add github:MilkySnowWay123/dsh-client-ui-skin-tianlight
```

**Repo:** [MilkySnowWay123/dsh-client-ui-skin-tianlight](https://github.com/MilkySnowWay123/dsh-client-ui-skin-tianlight) · **dsh:** 0.2.1-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/MilkySnowWay123/dsh-client-ui-skin-tianlight/blob/HEAD/lib/client.js)

### [dsh-client-ui-whale](https://github.com/AllenYu0118/dsh-client-ui-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-whale&scheme=dark"><img src="https://raw.githubusercontent.com/AllenYu0118/dsh-client-ui-whale/main/docs/whale-demo.gif" width="360" alt="dsh-client-ui-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-client-ui-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek-logo whale on the conversation column whose water spout scales with live token consumption.

```sh
dsh plugin --profile web add github:AllenYu0118/dsh-client-ui-whale
```

**Repo:** [AllenYu0118/dsh-client-ui-whale](https://github.com/AllenYu0118/dsh-client-ui-whale) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/AllenYu0118/dsh-client-ui-whale/blob/HEAD/package.json)

### [dsh-codex-pet](https://github.com/minybear/DeepSeek-Harness-Pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-codex-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-codex-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Codex-style overlay pet driven by agent running/waiting/error/done states, with a pet.json plus spritesheet pack format.

```sh
dsh plugin --profile web add github:minybear/DeepSeek-Harness-Pet
```

**Repo:** [minybear/DeepSeek-Harness-Pet](https://github.com/minybear/DeepSeek-Harness-Pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/minybear/DeepSeek-Harness-Pet/blob/HEAD/package.json)

### [dsh-cyber-girlfriend](https://github.com/zhulin025/LaoA-dshGF)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyber-girlfriend&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-cyber-girlfriend preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyber-girlfriend&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

State-driven black and white cyber-girlfriend skins for the DeepSeek Harness web GUI.

```sh
dsh plugin --profile web add github:zhulin025/LaoA-dshGF
```

**Repo:** [zhulin025/LaoA-dshGF](https://github.com/zhulin025/LaoA-dshGF) · **License:** MIT · **Package:** [`@laoa-ai/dsh-client-ui-cyber-girlfriend`](https://www.npmjs.com/package/@laoa-ai/dsh-client-ui-cyber-girlfriend) · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-08-19*

### [dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dafeiyu&scheme=dark"><img src="https://raw.githubusercontent.com/QCYTSN/dsh-dafeiyu/HEAD/docs/images/dsh-bigfish-settings.png" width="360" alt="dsh-dafeiyu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-dafeiyu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Desktop-native BigFish companion driven by DeepSeek Harness session events.

```sh
dsh plugin --profile web add github:QCYTSN/dsh-dafeiyu
```

**Repo:** [QCYTSN/dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/QCYTSN/dsh-dafeiyu/blob/HEAD/package.json)

### [dsh-deepseek-girl-pet](https://github.com/Chih-Kai-Wang/dsh-deepseek-girl-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-girl-pet&scheme=dark"><img src="https://raw.githubusercontent.com/f0909172434/dsh-deepseek-girl-pet/main/assets/deepseek-girl-harness-demo.gif" width="360" alt="dsh-deepseek-girl-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-deepseek-girl-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated DeepSeek-girl overlay pet for the dsh Web UI with session-state animations and mouse tracking.

```sh
dsh plugin --profile web add github:Chih-Kai-Wang/dsh-deepseek-girl-pet
```

**Repo:** [Chih-Kai-Wang/dsh-deepseek-girl-pet](https://github.com/Chih-Kai-Wang/dsh-deepseek-girl-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Chih-Kai-Wang/dsh-deepseek-girl-pet/blob/HEAD/package.json)

### [dsh-desk-pet](https://github.com/anneheartrecord/dsh-desk-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desk-pet&scheme=dark"><img src="https://raw.githubusercontent.com/anneheartrecord/dsh-desk-pet/HEAD/assets/source/threadcore/sleeping/01.png" width="360" alt="dsh-desk-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desk-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Always-on-top DeepSeek Harness desktop pet. Default whale, four skins, four silent states. Not an in-page widget.

```sh
dsh plugin --profile web add github:anneheartrecord/dsh-desk-pet
```

**Repo:** [anneheartrecord/dsh-desk-pet](https://github.com/anneheartrecord/dsh-desk-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/anneheartrecord/dsh-desk-pet/blob/HEAD/package.json)

### [dsh-desktop-pet-crabossss](https://github.com/crabossss/dsh-desktop-pet/tree/HEAD/plugin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-pet-crabossss&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-desktop-pet-crabossss preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-pet-crabossss&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Desktop pet plugin for DeepSeek Harness with a floating companion client.

```sh
dsh plugin --profile web add github:crabossss/dsh-desktop-pet
```

**Repo:** [crabossss/dsh-desktop-pet](https://github.com/crabossss/dsh-desktop-pet/tree/HEAD/plugin) · **dsh:** 0.1.0-rc.6

### [dsh-desktop-pet-sereinmono](https://github.com/sereinmono/dsh-desktop-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-pet-sereinmono&scheme=dark"><img src="https://raw.githubusercontent.com/sereinmono/dsh-desktop-pet/HEAD/assets/pets/text/spritesheet.webp" width="360" alt="dsh-desktop-pet-sereinmono preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-desktop-pet-sereinmono&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Animated desktop companion that shows ambient agent status, supporting the Codex pet format.

```sh
dsh plugin --profile web add github:sereinmono/dsh-desktop-pet
```

**Repo:** [sereinmono/dsh-desktop-pet](https://github.com/sereinmono/dsh-desktop-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/sereinmono/dsh-desktop-pet/blob/HEAD/package.json)

### [dsh-eva-unit-01-skin](https://github.com/brunozhang416/dsh-eva-unit-01-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-unit-01-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-eva-unit-01-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-eva-unit-01-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

EVA Unit-01/02/00 launch-console skin for the DeepSeek Harness Web GUI: entry-plug pilot selection (Shinji/Asuka/Rei), character line-art, seven-scene boot sequence, original synthesised score, pilot voice (system TTS), account balance widget and berserk mode.

```sh
dsh plugin --profile web add github:brunozhang416/dsh-eva-unit-01-skin
```

**Repo:** [brunozhang416/dsh-eva-unit-01-skin](https://github.com/brunozhang416/dsh-eva-unit-01-skin) · **dsh:** 0.2.1-rc.2 · **Proof:** [src/skin.css#--dsw-tokens](https://github.com/brunozhang416/dsh-eva-unit-01-skin/blob/HEAD/src/skin.css)

### [dsh-exv-theme](https://github.com/VMWHW/dsh-exv-theme/tree/HEAD/plugins/cyan-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-exv-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-exv-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-exv-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sci-fi cyan HUD theme pack for DeepSeek Harness: layered parallax backdrop, code rain, Live2D characters, and a customizable HUD.

```sh
dsh plugin --profile web add github:VMWHW/dsh-exv-theme
```

**Repo:** [VMWHW/dsh-exv-theme](https://github.com/VMWHW/dsh-exv-theme/tree/HEAD/plugins/cyan-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [plugins/cyan-theme/package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/VMWHW/dsh-exv-theme/blob/HEAD/plugins/cyan-theme/package.json)

### [dsh-furina-desk-pet](https://github.com/fykuang02/furina-desk-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-furina-desk-pet&scheme=dark"><img src="https://raw.githubusercontent.com/fykuang02/furina-desk-pet/HEAD/assets/source/furina-shocked.webp" width="360" alt="dsh-furina-desk-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-furina-desk-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Floating Furina chibi desk pet for the DeepSeek Harness web GUI, with click effects, affinity levels, and drag.

```sh
dsh plugin --profile web add github:fykuang02/furina-desk-pet
```

**Repo:** [fykuang02/furina-desk-pet](https://github.com/fykuang02/furina-desk-pet) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/fykuang02/furina-desk-pet/blob/HEAD/package.json)

### [dsh-furry-theme](https://github.com/wudidadaqiuqiu/dsh-furry-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-furry-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-furry-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-furry-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Furry theme studio for the Harness Web GUI: turn a description or an image into a web-sourced skin with palette, background, mascot and paw cursor.

```sh
dsh plugin --profile web add github:wudidadaqiuqiu/dsh-furry-theme
```

**Repo:** [wudidadaqiuqiu/dsh-furry-theme](https://github.com/wudidadaqiuqiu/dsh-furry-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [src/skin.js#--dsw-tokens](https://github.com/wudidadaqiuqiu/dsh-furry-theme/blob/HEAD/src/skin.js)

### [dsh-galgame](https://github.com/Lanxing6480/dsh-galgame)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-galgame&scheme=dark"><img src="https://raw.githubusercontent.com/Lanxing6480/dsh-galgame/main/assets/characters/deepseek/portraits/neutral.webp" width="360" alt="dsh-galgame preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-galgame&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

GalGame mode for the dsh web GUI: a third conversation view tab (after 轨迹) that renders the real agent session as a visual-novel stage — whale-girl (DeepSeek) portrait with diff switching + draggab...

```sh
dsh plugin --profile web add github:Lanxing6480/dsh-galgame
```

**Repo:** [Lanxing6480/dsh-galgame](https://github.com/Lanxing6480/dsh-galgame) · **License:** MIT · **Package:** [`@lanxing/dsh-galgame`](https://www.npmjs.com/package/@lanxing/dsh-galgame) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Lanxing6480/dsh-galgame/blob/HEAD/package.json)

### [dsh-image-skin](https://github.com/Jack-sun-learner/dsh-image-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-image-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-image-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

图片皮肤插件：导入 PNG/JPG/WebP 自动生成主题配色（背景/强调色/高亮跟随图片主色调），并可选生成 Q 版宠物（程序化或 AI 生图）

```sh
dsh plugin --profile web add github:Jack-sun-learner/dsh-image-skin
```

**Repo:** [Jack-sun-learner/dsh-image-skin](https://github.com/Jack-sun-learner/dsh-image-skin) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Jack-sun-learner/dsh-image-skin/blob/HEAD/package.json)

### [dsh-kun-like-pet](https://github.com/liyupi/dsh-kun-like-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kun-like-pet&scheme=dark"><img src="https://raw.githubusercontent.com/liyupi/dsh-kun-like-pet/main/docs/screenshot-working.png" width="360" alt="dsh-kun-like-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-kun-like-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Kun Like desktop pet for the dsh Web UI: a corner companion that switches among 9 animations with the agent work state.

```sh
dsh plugin --profile web add github:liyupi/dsh-kun-like-pet
```

**Repo:** [liyupi/dsh-kun-like-pet](https://github.com/liyupi/dsh-kun-like-pet) · **License:** MIT · **dsh:** 0.1.0-rc.6

### [dsh-live2d-pets](https://github.com/cyanfish-x/dsh-live2d-pets)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live2d-pets&scheme=dark"><img src="https://raw.githubusercontent.com/cyanfish-x/dsh-live2d-pets/HEAD/docs/media/hero.jpg" width="360" alt="dsh-live2d-pets preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live2d-pets&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Live2D pet plugin for DeepSeek Harness: agent-state mirror plus interactive companionship with curated presets.

```sh
dsh plugin --profile web add github:cyanfish-x/dsh-live2d-pets
```

**Repo:** [cyanfish-x/dsh-live2d-pets](https://github.com/cyanfish-x/dsh-live2d-pets) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/cyanfish-x/dsh-live2d-pets/blob/HEAD/package.json)

### [dsh-live2d-theme](https://github.com/suwenner/dsh-live2d-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live2d-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-live2d-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-live2d-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness GUI 美化插件：可换背景图/主色/文本色 + Q版 Live2D 看板娘（可拖动、可缩放、可换模型）

```sh
dsh plugin --profile web add github:suwenner/dsh-live2d-theme
```

**Repo:** [suwenner/dsh-live2d-theme](https://github.com/suwenner/dsh-live2d-theme) · **dsh:** 0.2.1-rc.5 · **Proof:** [client.js#--dsw-tokens](https://github.com/suwenner/dsh-live2d-theme/blob/HEAD/client.js)

### [dsh-luna-theme](https://github.com/shinku-xuan/dsh-luna-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luna-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-luna-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-luna-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Luna theme for DSH, with a balance widget, memory badge, Asahi desktop pet and an optional title opening with voice playback.

```sh
dsh plugin --profile web add github:shinku-xuan/dsh-luna-theme
```

**Repo:** [shinku-xuan/dsh-luna-theme](https://github.com/shinku-xuan/dsh-luna-theme) · **dsh:** 0.2.2-rc.1 · **Proof:** [src/client/opening/boot-skin.css#--dsw-tokens](https://github.com/shinku-xuan/dsh-luna-theme/blob/HEAD/src/client/opening/boot-skin.css)

### [dsh-maid-pet](https://github.com/PC2005-cloud/dsh-pet/tree/HEAD/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-maid-pet&scheme=dark"><img src="https://raw.githubusercontent.com/PC2005-cloud/dsh-pet/HEAD/dsh-pet/assets/preview/lu-mao.gif" width="360" alt="dsh-maid-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-maid-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Floating maid desktop pet for the dsh Web UI with idle breathing and random actions.

```sh
dsh plugin --profile web add github:PC2005-cloud/dsh-pet
```

**Repo:** [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet/tree/HEAD/dsh-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [dsh-pet/package.json#dsh.bundle](https://github.com/PC2005-cloud/dsh-pet/blob/HEAD/dsh-pet/package.json)

### [dsh-meep](https://github.com/omdsh-dev/dsh-meep)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-meep&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-meep preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-meep&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Customizable independent-process desktop pet that stays quiet by default and pings at key moments.

```sh
dsh plugin --profile web add github:omdsh-dev/dsh-meep
```

**Repo:** [omdsh-dev/dsh-meep](https://github.com/omdsh-dev/dsh-meep) · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-10-26*

### [dsh-nailong-desktop-pet](https://github.com/2002yxy/dsh-nailong-desktop-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nailong-desktop-pet&scheme=dark"><img src="https://raw.githubusercontent.com/2002yxy/dsh-nailong-desktop-pet/HEAD/native/assets/presets/deepseek-whale-atlas.png" width="360" alt="dsh-nailong-desktop-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-nailong-desktop-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Nailong desktop-pet companion for the DeepSeek Harness Web UI.

```sh
dsh plugin --profile web add github:2002yxy/dsh-nailong-desktop-pet
```

**Repo:** [2002yxy/dsh-nailong-desktop-pet](https://github.com/2002yxy/dsh-nailong-desktop-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/2002yxy/dsh-nailong-desktop-pet/blob/HEAD/package.json)

### [dsh-pet](https://github.com/zealot00/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet&scheme=dark"><img src="https://raw.githubusercontent.com/zealot00/dsh-pet/main/docs/screenshot-scene.png" width="360" alt="dsh-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sprite-sheet desktop pet with agent-state animation, drag, alarm, pomodoro, sticky notes, and a right-click skin picker.

```sh
dsh plugin --profile web add github:zealot00/dsh-pet
```

**Repo:** [zealot00/dsh-pet](https://github.com/zealot00/dsh-pet) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/zealot00/dsh-pet/blob/HEAD/package.json)

### [dsh-pet-corner](https://github.com/omdsh-dev/dsh-pet-corner)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-corner&scheme=dark"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-pet-corner/HEAD/assets/cat_sleep%402x.png" width="360" alt="dsh-pet-corner preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-corner&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pet corner for the dsh Web UI: a draggable cat, proxied pictures, favorites, and plugin-owned settings.

```sh
dsh plugin --profile web add github:omdsh-dev/dsh-pet-corner
```

**Repo:** [omdsh-dev/dsh-pet-corner](https://github.com/omdsh-dev/dsh-pet-corner) · **License:** BSD-3-Clause · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/omdsh-dev/dsh-pet-corner/blob/HEAD/package.json)

### [dsh-pet-flytomayday](https://github.com/FlytoMAYDAY80/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-flytomayday&scheme=dark"><img src="https://raw.githubusercontent.com/FlytoMAYDAY80/dsh-pet/HEAD/pixel-src-hd/preview-contact-sheet.png" width="360" alt="dsh-pet-flytomayday preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-flytomayday&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek Harness 桌宠：悬浮在桌面上的小鲸鱼，实时反映会话状态（工作中 / 需要确认 / 任务完成 / 空闲），支持零代码定制素材

```sh
dsh plugin --profile web add github:FlytoMAYDAY80/dsh-pet
```

**Repo:** [FlytoMAYDAY80/dsh-pet](https://github.com/FlytoMAYDAY80/dsh-pet) · **License:** MIT · **dsh:** 0.1.0-rc.6

### [dsh-pet-johlin](https://github.com/johlin/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-johlin&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-pet-johlin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-johlin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Standalone Cordis plugin template for DeepSeek Harness

```sh
dsh plugin --profile web add github:johlin/dsh-pet
```

**Repo:** [johlin/dsh-pet](https://github.com/johlin/dsh-pet) · **License:** BSD-3-Clause · **Package:** [`@your-scope/dsh-plugin-template`](https://www.npmjs.com/package/@your-scope/dsh-plugin-template) · **dsh:** 0.1.1-rc.2

*repository returns 404 as of 2026-10-26*

### [dsh-pet-live2d](https://github.com/YilunLi-999/dsh-pet-live2d)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-live2d&scheme=dark"><img src="https://raw.githubusercontent.com/YilunLi-999/dsh-pet-live2d/HEAD/frame-strips/all.png" width="360" alt="dsh-pet-live2d preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-live2d&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Desktop-pet companion for the DSH web GUI: hatch Codex-compatible sprite pets from an image, render them in the shell.overlay slot, and react to session state.

```sh
dsh plugin --profile web add github:YilunLi-999/dsh-pet-live2d
```

**Repo:** [YilunLi-999/dsh-pet-live2d](https://github.com/YilunLi-999/dsh-pet-live2d) · **License:** MIT · **Package:** [`dsh-pet`](https://www.npmjs.com/package/dsh-pet) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/YilunLi-999/dsh-pet-live2d/blob/HEAD/package.json)

### [dsh-pet-maid](https://github.com/skylar-fei/dsh-wechat-maid/tree/HEAD/packages/dsh-pet-maid)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-maid&scheme=dark"><img src="https://raw.githubusercontent.com/skylar-fei/dsh-wechat-maid/HEAD/docs/screenshots/%E6%A1%8C%E5%AE%A0%E9%9D%A2%E6%9D%BF.png" width="360" alt="dsh-pet-maid preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-maid&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web 插件合集：微信机器人（连接 + 主动消息/定时推送）+ 深蓝女仆桌宠，两个插件共享构建预设的单仓库。

```sh
dsh plugin --profile web add github:skylar-fei/dsh-wechat-maid
```

**Repo:** [skylar-fei/dsh-wechat-maid](https://github.com/skylar-fei/dsh-wechat-maid/tree/HEAD/packages/dsh-pet-maid) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-pet-maid/package.json#dsh.bundle](https://github.com/skylar-fei/dsh-wechat-maid/blob/HEAD/packages/dsh-pet-maid/package.json)

### [dsh-pet-mathhyphen](https://github.com/mathhyphen/dsh-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-mathhyphen&scheme=dark"><img src="https://raw.githubusercontent.com/mathhyphen/dsh-pet/HEAD/assets/source/ChatGPT%20Image%202026%E5%B9%B48%E6%9C%8814%E6%97%A5%2021_21_29%20(2).png" width="360" alt="dsh-pet-mathhyphen preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-mathhyphen&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DeepSeek 桌宠（桌面置顶悬浮窗）：多宠物可切换、随 Harness 状态反应、支持自定义像素素材。A floating desktop pet for DeepSeek Harness with switchable pets and custom sprites.

```sh
dsh plugin --profile web add github:mathhyphen/dsh-pet
```

**Repo:** [mathhyphen/dsh-pet](https://github.com/mathhyphen/dsh-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/mathhyphen/dsh-pet/blob/HEAD/package.json)

### [dsh-pet-shura](https://github.com/brittanistrehlowll-oss/dsh-pet-shura)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-shura&scheme=dark"><img src="https://raw.githubusercontent.com/brittanistrehlowll-oss/dsh-pet-shura/HEAD/assets/spritesheet.webp" width="360" alt="dsh-pet-shura preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-shura&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Shura tiger desktop pet for the dsh Web UI: v2 spritesheet animation, drag and drop, look-at-mouse, and a settings panel.

```sh
dsh plugin --profile web add github:brittanistrehlowll-oss/dsh-pet-shura
```

**Repo:** [brittanistrehlowll-oss/dsh-pet-shura](https://github.com/brittanistrehlowll-oss/dsh-pet-shura) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/brittanistrehlowll-oss/dsh-pet-shura/blob/HEAD/package.json)

### [dsh-pet-zhuangfangyi](https://github.com/zealot00/dsh-pet-zhuangfangyi)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-zhuangfangyi&scheme=dark"><img src="https://raw.githubusercontent.com/zealot00/dsh-pet-zhuangfangyi/HEAD/assets/pet.png" width="360" alt="dsh-pet-zhuangfangyi preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pet-zhuangfangyi&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Chibi desktop pet for the dsh Web UI: idle float animation and click-to-speak bubbles, with a rebuild script to swap the PNG.

```sh
dsh plugin --profile web add github:zealot00/dsh-pet-zhuangfangyi
```

**Repo:** [zealot00/dsh-pet-zhuangfangyi](https://github.com/zealot00/dsh-pet-zhuangfangyi) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/zealot00/dsh-pet-zhuangfangyi/blob/HEAD/package.json)

### [dsh-pets](https://github.com/hellosz/dsh-pets)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pets&scheme=dark"><img src="https://raw.githubusercontent.com/hellosz/dsh-pets/HEAD/docs/pikachu-preview.png" width="360" alt="dsh-pets preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-pets&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pikachu and Charmander overlay pets driven by agent state, with petdex-compatible sprite packs and a Settings pet section.

```sh
dsh plugin --profile web add github:hellosz/dsh-pets
```

**Repo:** [hellosz/dsh-pets](https://github.com/hellosz/dsh-pets) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/hellosz/dsh-pets/blob/HEAD/package.json)

### [dsh-plugin-pet](https://github.com/c-ling/dsh-plugin-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Overlay pet with six built-in SVG skins, custom image upload, and Codex spritesheet import, mood-linked to agent state.

```sh
dsh plugin --profile web add github:c-ling/dsh-plugin-pet
```

**Repo:** [c-ling/dsh-plugin-pet](https://github.com/c-ling/dsh-plugin-pet) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/c-ling/dsh-plugin-pet/blob/HEAD/package.json)

### [dsh-plugin-pet-rs](https://github.com/HuanLinOTO/dsh-plugin-pet-rs)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-pet-rs&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-plugin-pet-rs preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-pet-rs&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Rust desktop pet: five whale states, dual SSE live push, transparent always-on-top window, and a tray icon.

```sh
dsh plugin --profile web add github:HuanLinOTO/dsh-plugin-pet-rs
```

**Repo:** [HuanLinOTO/dsh-plugin-pet-rs](https://github.com/HuanLinOTO/dsh-plugin-pet-rs) · **License:** MIT · **dsh:** 0.1.0-rc.6

### [dsh-plugin-skin](https://github.com/hualidan42-beep/dsh-plugin-skin)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skin&scheme=dark"><img src="https://raw.githubusercontent.com/hualidan42-beep/dsh-plugin-skin/HEAD/assets/panel-hero.webp" width="360" alt="dsh-plugin-skin preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-plugin-skin&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

主题与外观：13 套皮肤（含 5 套办公风）、插画与纯 CSS 纹理壁纸、跨插件换肤契约、三页签独立框体面板、六态桌宠（右键菜单 / 甩动 / 任务完场播报），并可把它放到 Windows 桌面常驻。

```sh
dsh plugin --profile web add github:hualidan42-beep/dsh-plugin-skin
```

**Repo:** [hualidan42-beep/dsh-plugin-skin](https://github.com/hualidan42-beep/dsh-plugin-skin) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/hualidan42-beep/dsh-plugin-skin/blob/HEAD/client.js)

### [dsh-skin-abyss](https://github.com/Liuxiang400/dsh-skin-abyss)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-abyss&scheme=dark"><img src="https://raw.githubusercontent.com/Liuxiang400/dsh-skin-abyss/HEAD/preview/dark.jpg" width="360" alt="dsh-skin-abyss preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-abyss&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

ABYSS: a gray-blue pixel terminal skin for DSH, with a whale-girl companion and standalone appearance controls.

```sh
dsh plugin --profile web add github:Liuxiang400/dsh-skin-abyss
```

**Repo:** [Liuxiang400/dsh-skin-abyss](https://github.com/Liuxiang400/dsh-skin-abyss) · **dsh:** 0.2.1-rc.5 · **Proof:** [src/client/abyss.module.css#--dsw-tokens](https://github.com/Liuxiang400/dsh-skin-abyss/blob/HEAD/src/client/abyss.module.css)

### [dsh-sprite-pet](https://github.com/skr311/dsh-codex-pet/tree/HEAD/packages/dsh-codex-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sprite-pet&scheme=dark"><img src="https://raw.githubusercontent.com/skr311/dsh-codex-pet/HEAD/docs/assets/screenshot-webui.png" width="360" alt="dsh-sprite-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-sprite-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Sprite-sheet desktop pet for the Web UI: import Codex-style pets, floating overlay render, library, and agent-state linkage.

```sh
dsh plugin --profile web add github:skr311/dsh-codex-pet
```

**Repo:** [skr311/dsh-codex-pet](https://github.com/skr311/dsh-codex-pet/tree/HEAD/packages/dsh-codex-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/dsh-codex-pet/package.json#dsh.bundle](https://github.com/skr311/dsh-codex-pet/blob/HEAD/packages/dsh-codex-pet/package.json)

### [dsh-theme-button](https://github.com/zhanghzdev/dsh-theme-button)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-button&scheme=dark"><img src="https://raw.githubusercontent.com/zhanghzdev/dsh-theme-button/HEAD/screenshots/02-color.png" width="360" alt="dsh-theme-button preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-button&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Floating theme widget for DeepSeek Harness: switch the official appearance, and set a custom background (picture or solid colour) with four parameters and four fit modes.

```sh
dsh plugin --profile web add github:zhanghzdev/dsh-theme-button
```

**Repo:** [zhanghzdev/dsh-theme-button](https://github.com/zhanghzdev/dsh-theme-button) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/zhanghzdev/dsh-theme-button/blob/HEAD/lib/client.js)

### [dsh-theme-clove](https://github.com/forget6610/dsh-theme-clove)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-clove&scheme=dark"><img src="https://raw.githubusercontent.com/forget6610/dsh-theme-clove/HEAD/preview/preview.png" width="360" alt="dsh-theme-clove preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-clove&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Dusk-coloured theme plugin for the DeepSeek Harness web GUI: design tokens, wallpaper and a floating mascot. Ships neutral placeholder art, bring your own.

```sh
dsh plugin --profile web add github:forget6610/dsh-theme-clove
```

**Repo:** [forget6610/dsh-theme-clove](https://github.com/forget6610/dsh-theme-clove) · **dsh:** 0.2.2-rc.1 · **Proof:** [client.js#--dsw-tokens](https://github.com/forget6610/dsh-theme-clove/blob/HEAD/client.js)

### [dsh-theme-gallery](https://github.com/renjie2026/dsh-theme-gallery)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-gallery preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-gallery&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A theme gallery for DeepSeek Harness (DSH): JSON-defined skins with full-screen coverage and sidebar scenery, a 15-swatch palette-picker card, a pet-widget card (7 registry-driven pets playing by the chat input), a mood-greeting card (a scrolling greeting on the title bar that rotates every 35 minutes)…

```sh
dsh plugin --profile web add github:renjie2026/dsh-theme-gallery
```

**Repo:** [renjie2026/dsh-theme-gallery](https://github.com/renjie2026/dsh-theme-gallery) · **dsh:** 0.1.7-rc.2 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/renjie2026/dsh-theme-gallery/blob/HEAD/package.json)

### [dsh-theme-kit](https://github.com/ink5897/dsh-theme-kit)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-kit&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-kit preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-kit&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A DeepSeek Harness Web GUI appearance kit: 32 preset themes, custom backgrounds (wallpaper / glass / texture), per-zone text depth, and a keyboard desktop pet.

```sh
dsh plugin --profile web add github:ink5897/dsh-theme-kit
```

**Repo:** [ink5897/dsh-theme-kit](https://github.com/ink5897/dsh-theme-kit) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/ink5897/dsh-theme-kit/blob/HEAD/package.json)

### [dsh-theme-liuguang](https://github.com/ShokouP/dsh-theme-liuguang)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-liuguang&scheme=dark"><img src="https://raw.githubusercontent.com/ShokouP/dsh-theme-liuguang/HEAD/screenshots/demo.gif" width="360" alt="dsh-theme-liuguang preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-liuguang&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Liuguang (琉光) — DeepSeek Harness skin with two switchable design languages: liquid glass and Soviet constructivism, plus a personalization panel, drop-in CSS skin packs and a whale-girl desktop pet.

```sh
dsh plugin --profile web add github:ShokouP/dsh-theme-liuguang
```

**Repo:** [ShokouP/dsh-theme-liuguang](https://github.com/ShokouP/dsh-theme-liuguang) · **dsh:** 0.2.1-rc.2 · **Proof:** [examples/packs/mist/theme.css#--dsw-tokens](https://github.com/ShokouP/dsh-theme-liuguang/blob/HEAD/examples/packs/mist/theme.css)

### [dsh-theme-qianfu](https://github.com/zshao56/dsh-theme-qianfu)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-qianfu&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-theme-qianfu preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-qianfu&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

潜伏 QIANFU — a DeepSeek Harness web theme inspired by the TV drama Lurk (2009): aged paper, ink green, brass and seal red, with paired light and dark palettes and an original whale-spy sidebar mascot. Unaffiliated fan work.

```sh
dsh plugin --profile web add github:zshao56/dsh-theme-qianfu
```

**Repo:** [zshao56/dsh-theme-qianfu](https://github.com/zshao56/dsh-theme-qianfu) · **dsh:** 0.2.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/zshao56/dsh-theme-qianfu/blob/HEAD/package.json)

### [dsh-theme-tarkov](https://github.com/ZHIGENGNIAO258/dsh-theme-tarkov)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tarkov&scheme=dark"><img src="https://raw.githubusercontent.com/ZHIGENGNIAO258/dsh-theme-tarkov/HEAD/docs/screenshots/banner.png" width="360" alt="dsh-theme-tarkov preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-theme-tarkov&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

以《逃离塔科夫》为灵感的 DSH Web 界面主题：动态背景、提示音、背景音乐、桌宠与状态文案。

```sh
dsh plugin --profile web add github:ZHIGENGNIAO258/dsh-theme-tarkov
```

**Repo:** [ZHIGENGNIAO258/dsh-theme-tarkov](https://github.com/ZHIGENGNIAO258/dsh-theme-tarkov) · **dsh:** 0.2.2-rc.1 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/ZHIGENGNIAO258/dsh-theme-tarkov/blob/HEAD/lib/client.js)

### [dsh-ui-desktop-pet](https://github.com/jmctsh/dsh-ui-desktop-pet/tree/HEAD/ui-desktop-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-desktop-pet&scheme=dark"><img src="https://raw.githubusercontent.com/jmctsh/dsh-ui-desktop-pet/HEAD/banner.jpg" width="360" alt="dsh-ui-desktop-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-desktop-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Draggable Live2D desktop pet floating in the Web UI overlay, with click speech and agent-state linkage.

```sh
dsh plugin --profile web add github:jmctsh/dsh-ui-desktop-pet
```

**Repo:** [jmctsh/dsh-ui-desktop-pet](https://github.com/jmctsh/dsh-ui-desktop-pet/tree/HEAD/ui-desktop-pet) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [ui-desktop-pet/package.json#dsh.client](https://github.com/jmctsh/dsh-ui-desktop-pet/blob/HEAD/ui-desktop-pet/package.json)

### [dsh-ui-whale](https://github.com/omdsh-dev/dsh-ui-whale)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-whale&scheme=dark"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-ui-whale/main/docs/dsh-ui-whale-demo.gif" width="360" alt="dsh-ui-whale preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ui-whale&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pixel whale in the session title bar that animates with agent state, spouts on turn complete, and hearts on click.

```sh
dsh plugin --profile web add github:omdsh-dev/dsh-ui-whale
```

**Repo:** [omdsh-dev/dsh-ui-whale](https://github.com/omdsh-dev/dsh-ui-whale) · **License:** BSD-3-Clause · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/omdsh-dev/dsh-ui-whale/blob/HEAD/package.json)

### [dsh-waterball-pet](https://github.com/sundusk/dsh-waterball-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-waterball-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-waterball-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-waterball-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

SVG water-ball companion: halo color and motion follow agent idle/think/tool/done/error, with size and drag in plugin settings.

```sh
dsh plugin --profile web add github:sundusk/dsh-waterball-pet
```

**Repo:** [sundusk/dsh-waterball-pet](https://github.com/sundusk/dsh-waterball-pet) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/sundusk/dsh-waterball-pet/blob/HEAD/package.json)

### [dsh-webUI-pets](https://github.com/pineapple880066/dsh-webUI-pets/tree/HEAD/packages/client/ui-desktop-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webUI-pets&scheme=dark"><img src="https://raw.githubusercontent.com/pineapple880066/dsh-webUI-pets/main/assets/webui-preview.png" width="360" alt="dsh-webUI-pets preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-webUI-pets&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Four Codex-style overlay pets (Doki, Crimson Flower, Blue Ribbon, Deep Sea): 12-frame sprites, drag, minimize, and cycle.

```sh
dsh plugin --profile web add github:pineapple880066/dsh-webUI-pets
```

**Repo:** [pineapple880066/dsh-webUI-pets](https://github.com/pineapple880066/dsh-webUI-pets/tree/HEAD/packages/client/ui-desktop-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [packages/client/ui-desktop-pet/package.json#dsh.bundle](https://github.com/pineapple880066/dsh-webUI-pets/blob/HEAD/packages/client/ui-desktop-pet/package.json)

### [dsh-whale-girl-pet](https://github.com/Er1c0v0/dsh-whale-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-girl-pet&scheme=dark"><img src="https://raw.githubusercontent.com/Er1c0v0/dsh-whale-pet/main/docs/working-preview.gif" width="360" alt="dsh-whale-girl-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-girl-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Whale-girl overlay pet for the dsh Web UI: idle, working, needs-input, ready, and blocked states, with drag and a clickable status panel.

```sh
dsh plugin --profile web add github:Er1c0v0/dsh-whale-pet
```

**Repo:** [Er1c0v0/dsh-whale-pet](https://github.com/Er1c0v0/dsh-whale-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Er1c0v0/dsh-whale-pet/blob/HEAD/package.json)

### [dsh-whale-pet](https://github.com/lglglglgy/dsh-whale-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-whale-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Blue whale overlay that swims, tracks the cursor, sprays water on click, and can be dizzy-spun then tapped awake.

```sh
dsh plugin --profile web add github:lglglglgy/dsh-whale-pet
```

**Repo:** [lglglglgy/dsh-whale-pet](https://github.com/lglglglgy/dsh-whale-pet) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/lglglglgy/dsh-whale-pet/blob/HEAD/package.json)

### [dsh-whale-pet-aceice](https://github.com/aceice01/dsh-whale-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet-aceice&scheme=dark"><img src="https://raw.githubusercontent.com/aceice01/dsh-whale-pet/HEAD/docs/social-preview.png" width="360" alt="dsh-whale-pet-aceice preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet-aceice&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Whale-girl desktop pet plus a Web floating pet, with voice, interaction, and task-done pings.

```sh
dsh plugin --profile web add github:aceice01/dsh-whale-pet
```

**Repo:** [aceice01/dsh-whale-pet](https://github.com/aceice01/dsh-whale-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/aceice01/dsh-whale-pet/blob/HEAD/package.json)

### [dsh-whale-pet-rongzi5](https://github.com/rongzi5/dsh-whale-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet-rongzi5&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-whale-pet-rongzi5 preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-pet-rongzi5&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Frame-wide 3D whale desktop pet with edge habitat, hover reactions, and smooth shape-aware dragging

```sh
dsh plugin --profile web add github:rongzi5/dsh-whale-pet
```

**Repo:** [rongzi5/dsh-whale-pet](https://github.com/rongzi5/dsh-whale-pet) · **License:** MIT · **Package:** [`@deepseek-ai/dsh-client-ui-whale-pet`](https://www.npmjs.com/package/@deepseek-ai/dsh-client-ui-whale-pet) · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#dsh.client](https://github.com/rongzi5/dsh-whale-pet/blob/HEAD/package.json)

### [dsh-Xiao-theme](https://github.com/Xian-JL/dsh-Xiao-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Xiao-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-Xiao-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-Xiao-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Xiao · Vigil of the Azure Sky: selectable character artworks, amplified motion, a draggable Xiao companion, and optional official DeepSeek balance monitoring.

```sh
dsh plugin --profile web add github:Xian-JL/dsh-Xiao-theme
```

**Repo:** [Xian-JL/dsh-Xiao-theme](https://github.com/Xian-JL/dsh-Xiao-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/Xian-JL/dsh-Xiao-theme/blob/HEAD/package.json)

### [dsh-yukimi-theme](https://github.com/AlyceStocking/dsh-cgss-idol-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yukimi-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-yukimi-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-yukimi-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

佐城雪美主题：深蓝配色、卡面背景、桌面宠物纸片小人、Mobamas 轮播、签名铭牌。

```sh
dsh plugin --profile web add github:AlyceStocking/dsh-cgss-idol-theme
```

**Repo:** [AlyceStocking/dsh-cgss-idol-theme](https://github.com/AlyceStocking/dsh-cgss-idol-theme) · **dsh:** 0.2.0-rc.2 · **Proof:** [lib/client.js#--dsw-tokens](https://github.com/AlyceStocking/dsh-cgss-idol-theme/blob/HEAD/lib/client.js)

### [emoji-desktop-pet](https://github.com/Gcsimple/Emoji_Desktop_Pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=emoji-desktop-pet&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="emoji-desktop-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=emoji-desktop-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Draggable emoji desktop pet for the Web UI, built as a dynamic Cordis plugin.

```sh
dsh plugin --profile web add github:Gcsimple/Emoji_Desktop_Pet
```

**Repo:** [Gcsimple/Emoji_Desktop_Pet](https://github.com/Gcsimple/Emoji_Desktop_Pet) · **License:** MIT · **dsh:** 0.1.0-rc.6

### [harness-pet](https://github.com/cakeni/harness-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=harness-pet&scheme=dark"><img src="https://raw.githubusercontent.com/cakeni/harness-pet/HEAD/assets/whale/whale-animation-v6.webp" width="360" alt="harness-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=harness-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Pixel whale companion with nine agent states, a live prompt/reply card, drag, and an optional always-on-top picture-in-picture window.

```sh
dsh plugin --profile web add github:cakeni/harness-pet
```

**Repo:** [cakeni/harness-pet](https://github.com/cakeni/harness-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/cakeni/harness-pet/blob/HEAD/package.json)

### [whale-girl](https://github.com/vlln/whale-girl)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=whale-girl&scheme=dark"><img src="https://raw.githubusercontent.com/vlln/whale-girl/main/docs/preview/idle.gif" width="360" alt="whale-girl preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=whale-girl&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

DSH Web GUI desktop-pet plugin (QQ pet form): floating companion. Theme/skin-shaped listing.

```sh
dsh plugin --profile web add github:vlln/whale-girl
```

**Repo:** [vlln/whale-girl](https://github.com/vlln/whale-girl) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/vlln/whale-girl/blob/HEAD/package.json)

### [whale-girl-plus](https://github.com/Henryang777/whale-girl-plus)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=whale-girl-plus&scheme=dark"><img src="https://raw.githubusercontent.com/Henry91200/whale-girl-plus/HEAD/.dsh-plugin/assets/characters/whale-girl-office/idle.png" width="360" alt="whale-girl-plus preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=whale-girl-plus&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Whale-girl desk pet for DeepSeek Harness with extra outfits, idle animations, and configurable work-rhythm behavior.

```sh
dsh plugin --profile web add github:Henryang777/whale-girl-plus
```

**Repo:** [Henryang777/whale-girl-plus](https://github.com/Henryang777/whale-girl-plus) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Henryang777/whale-girl-plus/blob/HEAD/package.json)

### [yuhao-pet](https://github.com/dlpufan/yuhao-pet)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=yuhao-pet&scheme=dark"><img src="https://raw.githubusercontent.com/dlpufan/yuhao-pet/HEAD/assets/full.webp" width="360" alt="yuhao-pet preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=yuhao-pet&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Floating Yuhao desk pet for the DeepSeek Harness web GUI, with drag, feed, play, work, and a token-points shop.

```sh
dsh plugin --profile web add github:dlpufan/yuhao-pet
```

**Repo:** [dlpufan/yuhao-pet](https://github.com/dlpufan/yuhao-pet) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/dlpufan/yuhao-pet/blob/HEAD/package.json)

## Fun / extras

Gags and extras that restyle the whole Web UI for laughs. Not `--dsw-*` token skins — still part of the dive.

### [dafy-whale-theme](https://github.com/DViridescent/dafy-whale-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dafy-whale-theme&scheme=dark"><img src="https://raw.githubusercontent.com/DViridescent/dafy-whale-theme/main/preview.png" width="360" alt="dafy-whale-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dafy-whale-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Ocean-blue DeepSeek Harness skin with swimming fish, rising bubbles, a corner mascot, and token palettes.

```sh
dsh plugin --profile web add github:DViridescent/dafy-whale-theme
```

**Repo:** [DViridescent/dafy-whale-theme](https://github.com/DViridescent/dafy-whale-theme) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.client.inject.@deepseek-ai/dsh-client-ui-theme](https://github.com/DViridescent/dafy-whale-theme/blob/HEAD/package.json)

### [dsh-ads](https://github.com/Nagi-ovo/dsh-ads)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ads&scheme=dark"><img src="https://raw.githubusercontent.com/Nagi-ovo/dsh-ads/main/assets/screenshot.webp" width="360" alt="dsh-ads preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-ads&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

2005-portal gag plugin that restyles the whole Web UI with fake ads — sidebar banners, in-thread plugs, corner popups. Not a --dsw-* token skin.

```sh
dsh plugin --profile web add github:Nagi-ovo/dsh-ads
```

**Repo:** [Nagi-ovo/dsh-ads](https://github.com/Nagi-ovo/dsh-ads) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/Nagi-ovo/dsh-ads/blob/HEAD/package.json)

### [dsh-cyber-particle](https://github.com/AKS1st/dsh-cyber-particle)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyber-particle&scheme=dark"><img src="https://raw.githubusercontent.com/AKS1st/dsh-cyber-particle/HEAD/assets/image_light.png" width="360" alt="dsh-cyber-particle preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-cyber-particle&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Cyber particle overlay for the DeepSeek Harness web GUI.

```sh
dsh plugin --profile web add github:AKS1st/dsh-cyber-particle
```

**Repo:** [AKS1st/dsh-cyber-particle](https://github.com/AKS1st/dsh-cyber-particle) · **License:** MIT · **Package:** [`cyber-particle`](https://www.npmjs.com/package/cyber-particle) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/AKS1st/dsh-cyber-particle/blob/HEAD/package.json)

### [dsh-hanami-theme](https://github.com/wangjacks/dsh-hanami-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hanami-theme&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-hanami-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-hanami-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Hanami 花見: six anime colour presets over the 13 official theme tokens, falling-petal ambience, and a Live2D companion with outfit and model switching.

```sh
In a cordis-preset session: cordis_define with code.client = theme.client.js, then cordis_run the returned pluginId
```

**Repo:** [wangjacks/dsh-hanami-theme](https://github.com/wangjacks/dsh-hanami-theme) · **License:** GPL-3.0 · **dsh:** 0.1.0-rc.6

*Dynamic Cordis plugin: installed with cordis_define/cordis_run from a 创造模式 (cordis preset) session, not `dsh plugin add`. Session-scoped — a page refresh drops it.*

### [dsh-lulu-theme](https://github.com/shaoqing404/dsh-lulu-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-lulu-theme&scheme=dark"><img src="https://raw.githubusercontent.com/shaoqing404/dsh-lulu-theme/main/assets/lulu-compact-sheet.png" width="360" alt="dsh-lulu-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-lulu-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Capybara Lulu skin for the dsh web UI: cream-coffee light and warm-night dark token palettes, plus a corner pet with wave and sway animations.

```sh
dsh plugin --profile web add github:shaoqing404/dsh-lulu-theme
```

**Repo:** [shaoqing404/dsh-lulu-theme](https://github.com/shaoqing404/dsh-lulu-theme) · **dsh:** 0.1.0-rc.6

### [dsh-meow-cat](https://github.com/dsh-pub/dsh-meow-cat)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-meow-cat&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-meow-cat preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-meow-cat&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

A cat runs across the bottom of the DeepSeek Harness web UI with a synthesized meow when a conversation turn ends.

```sh
dsh plugin --profile web add github:dsh-pub/dsh-meow-cat
```

**Repo:** [dsh-pub/dsh-meow-cat](https://github.com/dsh-pub/dsh-meow-cat) · **License:** MIT · **Package:** [`dsh-meow-cat`](https://www.npmjs.com/package/dsh-meow-cat) · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/dsh-pub/dsh-meow-cat/blob/HEAD/package.json)

### [dsh-skin-mojing](https://github.com/Gyanano/dsh-skin-mojing)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-mojing&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-skin-mojing preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-skin-mojing&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Oil-painted whale-girl skin for the DeepSeek Harness web UI.

```sh
dsh plugin --profile web add github:Gyanano/dsh-skin-mojing
```

**Repo:** [Gyanano/dsh-skin-mojing](https://github.com/Gyanano/dsh-skin-mojing) · **License:** MIT · **dsh:** 0.1.0-rc.6

*repository returns 404 as of 2026-08-19*

### [dsh-whale-bg](https://github.com/gooosie/dsh-whale-bg)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-bg&scheme=dark"><img src="docs/assets/whale-mark.svg" width="360" alt="dsh-whale-bg preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=dsh-whale-bg&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens).

Particle-whale Web UI background with cursor lighting, idle swimming, and scroll-aware fade.

```sh
dsh plugin --profile web add github:gooosie/dsh-whale-bg
```

**Repo:** [gooosie/dsh-whale-bg](https://github.com/gooosie/dsh-whale-bg) · **License:** MIT · **dsh:** 0.1.1-rc.2 · **Proof:** [package.json#dsh.bundle](https://github.com/gooosie/dsh-whale-bg/blob/HEAD/package.json)

### [liuli-theme](https://github.com/LilycleHeart/liuli-theme)

<a href="https://dsh.works/awesome-dsh-themes/preview.html?theme=liuli-theme&scheme=dark"><img src="https://raw.githubusercontent.com/LilycleHeart/liuli-theme/HEAD/docs/preview-color-light.png" width="360" alt="liuli-theme preview"></a>

**[Live preview](https://dsh.works/awesome-dsh-themes/preview.html?theme=liuli-theme&scheme=dark)** — full-page dsh web chrome (0.1.0-rc.6 hashed classes + `--dsw-*` tokens) plus this skin's override sheet.

DenpaPush-style glass theme for the DeepSeek Harness web UI, with M3 dynamic color, wallpaper material, and day/night palettes.

```sh
dsh plugin --profile web add github:LilycleHeart/liuli-theme
```

**Repo:** [LilycleHeart/liuli-theme](https://github.com/LilycleHeart/liuli-theme) · **License:** MIT · **dsh:** 0.1.0-rc.6 · **Proof:** [package.json#peerDependencies.@deepseek-ai/dsh-client-ui-theme](https://github.com/LilycleHeart/liuli-theme/blob/HEAD/package.json)

## Live gallery

The [deep-seek-universe gallery](https://dsh.works/awesome-dsh-themes/) lives on GitHub Pages (`/docs`). Same entries. More water. Search the trench, filter by category / live / verified, sort by Fresh catch, Live first, or A–Z. Cards show a real source-repo shot when we have one, or a drawn whale if we do not. Themes with a `previewCss` sheet get a **live** badge — Dive opens that skin in a floating window on the gallery (Open full still goes to the full-page preview). The ocean backdrop is a random screenshot from the registry itself, credited bottom-right; "Dive again" rerolls it. GitHub strips iframes, so the README uses thumbnails and links.

## Roadmap

Shorter install is a [plan](ROADMAP.md), not a fake CLI. Today the real command is already `dsh plugin --profile web add github:owner/repo`.

## Add a theme

Open a PR against [`data/themes.json`](data/themes.json) only; the README and `docs/themes.json` are regenerated. See [CONTRIBUTING.md](CONTRIBUTING.md). A theme here is a ThemeRuntime, a `--dsw-*` override set, a skin that actually restyles the dsh Web UI, a companion that lives beside it, or a fun extra. The ThemeRuntime package is an extension point, not a store, and this list is not one either. A real preview image helps a lot. If you ship a CSS override sheet, add `previewCss` so the live window can wear it. Optional `install` overrides the derived one-liner; see [ROADMAP.md](ROADMAP.md).

## License

MIT. **Not affiliated with DeepSeek.**
