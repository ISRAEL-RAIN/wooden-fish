# 电子木鱼 - 部署指南

## 项目简介
一款禅意古风风格的电子木鱼应用，帮助用户积攒功德，修身养性。

## 功能特性
- ✨ 点击木鱼增加功德值
- 🔊 音效控制（开关/音量调节）
- 💾 自动保存功德数据
- 📱 响应式设计，完美适配移动端
- 🎨 禅意古风 UI 设计

## 技术栈
- React 19.2.0
- Vite 7.2.4
- 原生 CSS3

## 本地运行
```bash
npm install
npm run dev
```

## 构建生产版本
```bash
npm run build
```
构建完成后，生产文件在 `dist` 目录。

## 部署到静态托管平台

### 方法一：Vercel（推荐）
1. 访问 [vercel.com](https://vercel.com)
2. 注册/登录账号
3. 点击 "New Project"
4. 选择项目目录或拖拽文件夹
5. Vercel 会自动识别 Vite 项目配置
6. 点击 "Deploy" 完成部署
7. 部署完成后会获得一个 `.vercel.app` 域名

### 方法二：Netlify
1. 访问 [netlify.com](https://netlify.com)
2. 注册/登录账号
3. 将构建后的 `dist` 文件夹拖入 Netlify 界面
4. 输入站点名称
5. 点击 "Deploy Site"

### 方法三：GitHub Pages
1. 将代码推送到 GitHub 仓库
2. 在仓库设置中找到 "Pages"
3. 选择 `gh-pages` 分支或从 `dist` 目录部署
4. 保存后访问生成的 URL

### 方法四：Cloudflare Pages
1. 访问 [pages.cloudflare.com](https://pages.cloudflare.com)
2. 连接 GitHub 仓库
3. 配置构建设置：
   - 构建命令：`npm run build`
   - 输出目录：`dist`
4. 点击 "Save and Deploy"

## 部署检查清单
- [ ] 生产版本构建成功
- [ ] 选择部署平台
- [ ] 完成部署流程
- [ ] 测试在线访问
- [ ] 验证移动端适配
- [ ] 检查音效功能

## 在线访问
部署完成后，您将获得一个可访问的 URL，例如：
- Vercel: `https://your-project.vercel.app`
- Netlify: `https://your-project.netlify.app`

## 项目结构
```
├── dist/              # 构建输出目录
├── public/            # 静态资源
├── src/
│   ├── App.jsx        # 主应用组件
│   ├── App.css        # 主样式
│   ├── main.jsx       # 入口文件
│   └── components/
│       └── WoodenFish.jsx  # 木鱼组件（未使用）
├── index.html        # HTML 模板
├── vite.config.js    # Vite 配置
└── package.json      # 依赖配置
```

## 注意事项
1. 首次访问可能需要等待几秒加载
2. 音效功能需要用户交互后才能播放（浏览器策略）
3. 功德数据保存在浏览器本地存储中
4. 不同浏览器/设备之间数据不互通

## 支持
如有问题，请检查：
- 浏览器控制台是否有错误
- 网络连接是否正常
- 是否使用了最新版浏览器
