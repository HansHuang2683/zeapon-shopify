# ZEAPON SHOPIFY

## 项目概述

基于 Shopify Halo 主题的深度定制项目，为品牌 ZEAPON 开发独立站功能。

### 当前状态

- **已完成**: About Us 页面 9 个自定义 section（hero、purpose-swiper、stats、timeline、vision、ecosystem-grid 等）
- **当前目标**: 开发 Mega Menu（巨型下拉导航菜单），对标 ulanzi.com 的桌面端导航体验

## Tech Stack

- **模板**: Shopify Liquid (Sections & Blocks)
- **样式**: 自定义 CSS（`ulanzi-mega-` 命名空间隔离）
- **交互**: 原生 Vanilla JavaScript（无 jQuery）
- **动画库**: GSAP (ScrollTrigger), Swiper.js
- **工具**: Puppeteer, Cheerio（用于参考页面抓取分析）

## 严格规则

1. **绝对隔离**: 严禁修改或破坏主题原有核心功能（购物车抽屉、用户登录、全局搜索栏、header 导航原始逻辑）
2. **向后兼容**: 保留原有导航数据源逻辑（linklists），让商家依然能在 Shopify 后台用相同习惯配置新菜单
3. **Schema 规范**: Liquid `{% schema %}` 必须提供清晰的注释，合理设置 `max_blocks` 和默认值
4. **命名空间**: 所有自定义 CSS class 必须带 `ulanzi-mega-` 前缀，避免污染全局
5. **响应式**: 桌面端为主，但必须考虑移动端降级兼容或隐藏逻辑

## 项目结构

```
├── layout/theme.liquid        # 主模板 (勿改核心结构)
├── sections/
│   ├── about-*.liquid         # About 页面现有 section
│   ├── about-ecosystem-grid.liquid
│   ├── about-hero-gsap.liquid
│   ├── about-purpose-swiper.liquid
│   ├── about-stats-banner.liquid
│   ├── about-stats-gsap.liquid
│   ├── about-timeline.liquid
│   ├── about-timeline-pinned.liquid
│   ├── about-vision.liquid
│   └── Insta-shop-video.liquid
├── config/                    # 主题设置 (settings_data.json / settings_schema.json)
├── snippets/                  # 可复用代码片段
├── assets/                    # 静态资源
├── templates/                 # 页面模板
└── locales/                   # 多语言文件
```

## 协作方式

直接修改文件，无需提前汇报计划。
