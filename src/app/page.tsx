import React from 'react';

function FeatureCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="feature-card">
      <div className="icon" aria-label={title}>{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="home-hero container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <section className="hero">
        <span className="demo-badge">Demo</span>
        <h1 className="hero-title">Next Framework Demo</h1>
        <p className="hero-lead">
          这是一个简洁的 Next.js 应用开发框架骨架，演示 App Router、TypeScript 与快速上手的开发流程。
        </p>
        <div className="cta-wrap">
          <a href="#learn-more" className="cta">开始探索</a>
          <a href="/docs" className="secondary-cta">文档</a>
        </div>
      </section>

      <section id="learn-more" className="features" aria-label="框架特性">
        <FeatureCard
          title="App Router 结构"
          text="基于 Next.js App Router 的分层路由与服务端交互示例。"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h7a5 5 0 0 0 0 10h-7"/><path d="M21 12h-7a5 5 0 0 1 0-10h7"/></svg>
          }
        />
        <FeatureCard
          title="TypeScript 支持"
          text="端到端的 TS 类型检查，提升代码可靠性。"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h7a4 4 0 0 1 0 8H4z"/><path d="M20 4h-7a4 4 0 0 0 0 8h7z"/><path d="M4 16h7a4 4 0 0 1 0 8H4z"/></svg>
          }
        />
        <FeatureCard
          title=" ESLint + Prettier"
          text="代码风格与质量的统一，减少风格分歧。"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></svg>
          }
        />
        <FeatureCard
          title="全局样式与组件"
          text="集中管理的全局样式与可复用组件。"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/></svg>
          }
        />
        <FeatureCard
          title="简单 API 示例"
          text="快速上手的 API 路由演示，帮助理解服务端与前端的协作。"
          icon={
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18"/><path d="M12 3v18"/></svg>
          }
        />
      </section>
    </main>
  );
}
