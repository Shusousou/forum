# Next.js Web App 框架

本项目提供一个可扩展的 Next.js 应用框架骨架，便于快速启动、统一约定并逐步扩展能力。使用 App Router、TypeScript、基本配置和样式结构，便于团队协作与迭代开发。

结构要点
- src/app/layout.tsx：全局布局，包含全局 Header 与全局样式引用
- src/app/page.tsx：示例首页
- src/app/components/Header.tsx：全局导航头部组件
- src/styles/globals.css：全局样式
- next.config.js、tsconfig.json、package.json：基础配置
- ESLint + Prettier 的基础配置

快速开始
- 安装依赖: npm install
- 启动开发服务器: npm run dev
- 构建: npm run build
- 访问: http://localhost:3000

设计与约定
- 使用 Next.js App Router 与 TypeScript
- 将全局组件放置在 src/app/components
- 全局样式放在 src/styles/globals.css
- 将配置与文档放在根级，以便新成员快速落地

贡献
- 请遵循项目的代码风格与提交规范，优先新增测试用例与文档说明。
