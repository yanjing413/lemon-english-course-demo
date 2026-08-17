# Lemon English Course Demo

面向儿童的横屏英语课程产品原型。当前版本展示了 Level 6 的课程闯关流程，以及 Unit 1 · Lesson 1《The Big Meeting》的完整互动故事体验。

## 在线体验

- GitHub Pages：<https://yanjing413.github.io/lemon-english-course-demo/>
- 当前公开版本：<https://lemon-english-course-demo.zyan8049.chatgpt.site/>

## 已实现内容

- 12 个 Unit 的横向课程地图
- 每个 Unit 下的 5 节 Lesson
- Interactive Story、Vocabulary、Sentence Patterns、Grammar 与 Final Challenge 模块
- 场景对话、语音播放、Sight Words 收集与词包
- 长按开门、长按举手、拖放配对、图片选择及人物计划配对
- 练习回放、课程退出、返回导航与最终星级结算
- 面向平板横屏的响应式布局

## 本地运行

```bash
npm install
npm run dev
```

构建正式版本：

```bash
npm run build
```

推送到 `main` 分支后，GitHub Actions 会自动构建并更新 GitHub Pages。

