'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';

export function DocHero() {
  return (
    <section className="yx-doc-hero not-prose" aria-label="言序文档总览">
      <p className="yx-doc-hero-eyebrow">Yanxu Documentation · 现代中文编程语言</p>
      <h1>
        从第一行中文程序，
        <span>到清晰可靠的工程。</span>
      </h1>
      <p className="yx-doc-hero-lede">
        言序由 Rust 实现，将现代中文表达、多文件面向对象门面、渐进静态类型、字节码虚拟机与默认零权限沙箱融为一体。本站区分语言核心、25 个标准库模块、官方工具链与 24 个独立生态库，所见即已验收现状。
      </p>
      <div className="yx-doc-hero-actions">
        <Link className="yx-btn-primary" href="/getting-started/">
          5 分钟开始使用 <span aria-hidden="true">→</span>
        </Link>
        <a className="yx-btn-secondary" href="https://get.yanxu.dev/packages/">
          浏览 24 库官方注册表 <span aria-hidden="true">↗</span>
        </a>
        <Link className="yx-btn-secondary" href="/reference/">
          文法与 CLI 快速参考
        </Link>
      </div>
      <div className="yx-version-bar">
        <span>
          言序核心 <strong>1.2.1</strong>
        </span>
        <span>
          言包 CLI <strong>0.8.0</strong>
        </span>
        <span>
          VS Code 扩展 <strong>1.6.0</strong>
        </span>
        <span>
          言据 <strong>1.2.0</strong>
        </span>
        <span>
          官方生态 <strong>24 库已上架</strong>
        </span>
      </div>
    </section>
  );
}

export function BaselineStrip() {
  const items = [
    { value: '2.13×–3.63×', title: '字节码 VM 加速', note: '相对树解释器七轮实测中位数，语义双向一致' },
    { value: '0.118 s', title: '256 模块增量检查', note: '跨进程类型摘要缓存，单文件改动提速 18.8×' },
    { value: '25 模块', title: '版本化标准库', note: '文字、字节、网络、套接字、进程、测试与零权限边界' },
    { value: '24 库', title: 'get.yanxu.dev 索引', note: '确定性归档与 SHA-256 校验，yanbao --official 直装' },
  ];

  return (
    <div className="yx-baseline-grid not-prose" aria-label="核心实测基线">
      {items.map((item) => (
        <div className="yx-baseline-item" key={item.title}>
          <strong>{item.value}</strong>
          <span>{item.title}</span>
          <small>{item.note}</small>
        </div>
      ))}
    </div>
  );
}

export function TrackGrid({ children }: { children: ReactNode }) {
  return <div className="yx-track-grid not-prose">{children}</div>;
}

export function TrackCard({
  index,
  title,
  tag,
  description,
  href,
}: {
  index: string;
  title: string;
  tag: string;
  description: string;
  href: string;
}) {
  return (
    <Link className="yx-track-card" href={href}>
      <div className="yx-track-head">
        <span className="yx-track-num">{index}</span>
        <span className="yx-track-tag">{tag}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Link>
  );
}

const installSnippets = {
  unix: `# 1. 安装言序 1.2.1 与言包 0.8.0（自动校验 SHA-256）
curl -fsSL https://get.yanxu.dev | sh
curl -fsSL https://get.yanxu.dev/yanbao | sh

# 2. 创建项目并从官方只读注册表直装依赖
yanbao init 我的项目 --name 示例
cd 我的项目 && yanbao add 言验 --official --version "^1.1"
yanbao check && yanbao run`,
  windows: `# 1. 安装言序 1.2.1 与言包 0.8.0（PowerShell）
irm https://get.yanxu.dev/windows | iex
irm https://get.yanxu.dev/yanbao/windows | iex

# 2. 创建项目并从官方只读注册表直装依赖
yanbao init 我的项目 --name 示例
Set-Location 我的项目; yanbao add 言验 --official --version "^1.1"
yanbao check; yanbao run`,
} as const;

export function InstallDeck() {
  const [os, setOs] = useState<'unix' | 'windows'>('unix');
  const [copied, setCopied] = useState(false);

  const code = installSnippets[os];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable in non-secure contexts
    }
  }

  return (
    <div className="yx-install-deck not-prose" aria-label="快速安装与项目初始化命令">
      <div className="yx-install-bar">
        <div className="yx-install-tabs" role="tablist" aria-label="系统平台切换">
          <button
            type="button"
            role="tab"
            aria-selected={os === 'unix'}
            className={os === 'unix' ? 'is-active' : ''}
            onClick={() => setOs('unix')}
          >
            macOS / Linux
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={os === 'windows'}
            className={os === 'windows' ? 'is-active' : ''}
            onClick={() => setOs('windows')}
          >
            Windows PowerShell
          </button>
        </div>
        <button type="button" className="yx-install-copy" onClick={handleCopy}>
          {copied ? '已复制' : '复制命令'}
        </button>
      </div>
      <pre className="yx-install-code">
        <code>{code}</code>
      </pre>
    </div>
  );
}
