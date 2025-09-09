# 🌺 莲花北幼儿园小三班 - 教师节礼物网站

## 项目介绍
这是一个专门为莲花北幼儿园小三班三位老师（李老师、袁袁老师、钟钟老师）制作的教师节礼物网站，包含照片视频展示功能。

## ✨ 功能特点

### 展示功能
- 🎨 美观的响应式界面设计
- 👩‍🏫 三位老师专属介绍页面
- 📸 照片展示画廊
- 💌 家长感谢信展示

## 🚀 快速开始

### 环境要求
- Node.js 14.0+
- npm 或 yarn

### 安装步骤

1. 安装依赖包
```bash
npm install
```

2. 启动开发服务器
```bash
npm start
```

3. 访问网站
打开浏览器访问: http://localhost:3000

## 📁 项目结构
```
TeachersDay/
├── index.html          # 主页面文件
├── server.js           # 后端服务器
├── package.json        # 项目配置
└── README.md           # 说明文档
```

## 🎨 自定义修改

### 修改展示内容
编辑 `index.html` 文件中的JavaScript部分，修改galleryData数组：

```javascript
const galleryData = [
    {
        src: '你的图片数据',
        title: '照片标题',
        desc: '照片描述'
    }
    // 添加更多照片...
];
```

### 修改老师信息
编辑 `index.html` 文件中的老师卡片部分：

```html
<div class="teacher-card">
    <div class="teacher-avatar">李</div>
    <h3 class="teacher-name">李老师</h3>
    <p class="teacher-desc">细心呵护，温暖如春</p>
</div>
```

## 🌟 特色信息

网站特别传达了以下信息：
- 感谢老师的辛勤付出
- 家长会全力配合老师工作
- 家园共育的重要性
- 对老师工作的认可和支持

## 📞 技术支持

如有任何技术问题，请联系小三班家长代表。

## 🎉 教师节快乐！

谨以此网站表达我们对老师们最诚挚的感谢和祝福！

---
*Made with ❤️ by 莲花北幼儿园小三班家长*