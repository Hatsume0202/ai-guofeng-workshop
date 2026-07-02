# 🎨 AI国风绘画创意工坊

**AI Chinese-style Painting Creative Workshop**

> 当千年笔墨遇见AI算法 | When Millennia of Ink Meets AI Algorithms

---

## 📖 项目简介 | Introduction

**AI国风绘画创意工坊** 是一个探索人工智能与中国传统绘画艺术融合的创意展示项目。本项目通过精美的前端页面，展示了中国六大传统绘画风格（山水画、花鸟画、人物画、水墨画、工笔画、写意画），并提供了一个互动式"创意工坊"区域，让用户选择风格、输入关键词，模拟AI生成国风画作的过程。

**AI Chinese-style Painting Creative Workshop** is a creative showcase project exploring the fusion of AI and traditional Chinese painting arts. It presents six major traditional Chinese painting styles through an elegant front-end interface, and provides an interactive "Creative Workshop" area where users can select styles, input keywords, and experience the simulated process of AI-generated Chinese-style paintings.

### 项目理念 | Philosophy

我们相信，技术不应与传统对立。AI可以成为传承与创新的桥梁——通过学习千年国画的精髓，理解水墨的浓淡、线条的韵律、意境的深远，AI能够帮助更多人了解和创作中国传统绘画，让国粹在数字时代焕发新的生命力。

---

## ✨ 功能特性 | Features

### 1️⃣ 画风鉴赏 Gallery
展示六大中国传统绘画风格，每种风格包含：
- 风格名称（中英文双语）
- 详细风格介绍
- 示例图片（占位图，可替换为真实AI生成图片）
- 风格特点标签

### 2️⃣ AI创意工坊 Workshop
互动体验区域，用户可：
- 从6种风格中选择心仪的画风
- 输入创作关键词（如"青山"、"明月"、"竹林"等）
- 点击"生成画作"按钮，模拟AI创作过程
- 查看生成的画作名称和展示图

### 3️⃣ 典雅国风设计 Design
- **配色**：朱砂红、墨黑、宣纸米白、青花蓝、古铜金
- **元素**：水墨山效果、印章装饰、云纹、传统纹样边框
- **字体**：楷体+系统字体优雅搭配
- **动画**：水墨Loading动画、滚动淡入、卡片悬浮效果

### 4️⃣ 响应式布局 Responsive
完美适配桌面端、平板端和手机端。

---

## 🛠 技术栈 | Tech Stack

| 技术 | 用途 |
|------|------|
| **HTML5** | 语义化页面结构 |
| **CSS3** | 样式、Flexbox/Grid布局、动画、渐变、响应式 |
| **JavaScript (ES6+)** | 交互逻辑、DOM操作、Intersection Observer动画 |
| **Picsum Photos** | 占位图服务（可替换为真实AI图片） |

**无任何外部依赖**，只需浏览器即可运行。

---

## 📁 项目结构 | Project Structure

```
ai-guofeng-workshop/
├── index.html              # 主页面（单页应用，完整页面结构）
├── css/
│   └── style.css           # 样式文件（变量、布局、动画、响应式）
├── js/
│   └── main.js             # 交互脚本（渲染、生成、导航、动画）
├── images/
│   └── .gitkeep            # 图片目录（放置替换用的图片）
└── README.md               # 项目说明文档（就是本文件）
```

---

## 🚀 如何运行 | How to Run

### 方式一：直接打开（最简单）
直接双击 `index.html` 文件，在浏览器中打开即可。

### 方式二：本地服务器（推荐）
使用任何静态文件服务器：

```bash
# 使用 Python
python3 -m http.server 8000
# 访问 http://localhost:8000

# 使用 Node.js (需要安装 http-server)
npx http-server
# 访问 http://localhost:8080
```

### 方式三：VS Code Live Server
安装 Live Server 插件，右键 `index.html` → Open with Live Server。

---

## 🎨 如何自定义 | Customization

### 替换图片
1. 将真实AI生成图片放入 `images/` 目录
2. 修改 `js/main.js` 中 `paintingStyles` 数组的 `image` 路径

### 修改绘画风格
在 `js/main.js` 的 `paintingStyles` 数组中增删改风格数据。

### 调整配色
在 `css/style.css` 的 `:root` 中修改CSS变量值。

### 扩展画作名称词库
在 `js/main.js` 的 `paintingNameParts` 对象中添加更多词汇。

---

## 🔮 后续扩展方向 | Future Roadmap

- [ ] 接入真实AI绘画API（如Stable Diffusion、DALL-E）
- [ ] 用户上传参考图进行风格迁移
- [ ] 画作评论区与社区分享功能
- [ ] 更多传统风格（壁画、年画、剪纸等）
- [ ] 移动端App版本
- [ ] 国风绘画创作挑战赛
- [ ] 画作历史记录与收藏功能

---

## 📄 许可证 | License

本项目采用 **MIT License** 开源。

```
MIT License

Copyright (c) 2024 AI国风绘画创意工坊

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 💌 致谢 | Acknowledgements

- 感谢中国传统绘画艺术的千年传承，给予我们无尽的灵感
- 感谢Picsum Photos提供的占位图服务
- 感谢所有为AI艺术创作做出贡献的研究者和开发者

---

**Made with ❤️ 与对传统文化的深深敬意**
