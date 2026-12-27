'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';

const demoTabs = [
  {
    id: 'hello',
    label: '初见',
    file: '初见.yx',
    glyph: '法',
    glyphNote: '法 · 定义函数，全半角标点皆可输入',
    lines: [
      [['kw', '法'], ['txt', ' 问候（名：'], ['ty', '文'], ['txt', '）：'], ['ty', '文'], ['txt', ' '], ['kw', '则']],
      [['txt', '    '], ['kw', '归'], ['txt', ' （'], ['str', '「你好，」'], ['txt', ' '], ['kw', '加'], ['txt', ' 名）；']],
      [['kw', '终']],
      [['txt', '']],
      [['kw', '言'], ['txt', ' 问候（'], ['str', '「言序」'], ['txt', '）；']],
    ],
    output: '你好，言序',
    timing: '0.4 ms · VM',
  },
  {
    id: 'facade',
    label: '多文件门面',
    file: '主.yx',
    glyph: '取',
    glyphNote: '公 引…取… · 跨文件扁平导入并重导出门面',
    lines: [
      [['kw', '公 引'], ['str', '「模型/订单.yx」'], ['kw', '取'], ['txt', ' '], ['ty', '订单'], ['txt', '，税率；']],
      [['txt', '']],
      [['kw', '定'], ['txt', ' 单据 '], ['kw', '为'], ['txt', ' '], ['ty', '订单'], ['txt', '（'], ['str', '「YX-2026」'], ['txt', '，'], ['num', '250'], ['txt', '）；']],
      [['kw', '言'], ['txt', ' （单据.编号 '], ['kw', '加'], ['txt', ' '], ['str', '「 应付 ¥270.0」'], ['txt', '）；']],
    ],
    output: 'YX-2026 应付 ¥270.0',
    timing: '0.8 ms · VM',
  },
  {
    id: 'narrow',
    label: '错误收窄',
    file: '配置.yx',
    glyph: '试',
    glyphNote: '试 / 救 / 抛 · 早退收窄可空类型并保留踪迹',
    lines: [
      [['kw', '法'], ['txt', ' 端口（值：'], ['ty', '数'], ['txt', '|'], ['ty', '空'], ['txt', '）：'], ['ty', '数'], ['txt', ' '], ['kw', '则']],
      [['txt', '    '], ['kw', '若'], ['txt', ' （值 '], ['kw', '等于 空'], ['txt', '） '], ['kw', '则 抛'], ['txt', ' '], ['str', '「缺少端口」'], ['txt', '；'], ['kw', '终']],
      [['txt', '    '], ['kw', '归'], ['txt', ' 值；']],
      [['kw', '终']],
      [['kw', '试 则 言'], ['txt', ' 端口（'], ['num', '8080'], ['txt', '）；'], ['kw', '救'], ['txt', ' 错 '], ['kw', '则 言'], ['txt', ' 错.消息；'], ['kw', '终']],
    ],
    output: '8080',
    timing: '0.6 ms · VM',
  },
] as const;

export function DocHero() {
  const [tabIdx, setTabIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [runs, setRuns] = useState(0);
  const demo = demoTabs[tabIdx];

  function playDemo(nextIdx = tabIdx) {
    setTabIdx(nextIdx);
    setRunning(true);
    setRuns((n) => n + 1);
    window.setTimeout(() => setRunning(false), 260);
  }

  return (
    <section className="yx-cover not-prose" aria-label="言序文档总览">
      <div className="yx-cover-copy">
        <div className="yx-cover-kicker">
          <span className="yx-seal-stamp">典 · 1.5.0 LTS</span>
          <span className="yx-cover-meta">YANXU 1.5.0 LTS / YANBAO 1.1.0</span>
        </div>
        <h1>
          写中文，
          <span>
            读懂每一行。
            <svg className="yx-brush" viewBox="0 0 260 16" fill="none" aria-hidden="true">
              <path
                d="M4 11.5C68 4.2 178 2.6 256 9.6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="yx-cover-lede">
          语法、标准库、言包工具链与 24 个官方包的权威手册。
        </p>
        <div className="yx-cover-actions">
          <Link className="yx-btn-primary" href="/getting-started/">
            5 分钟上手 <span aria-hidden="true">→</span>
          </Link>
          <a className="yx-btn-secondary" href="https://get.yanxu.dev/packages/">
            24 库注册表 <span aria-hidden="true">↗</span>
          </a>
          <Link className="yx-btn-link" href="/reference/">
            语法与 CLI 速查
          </Link>
        </div>
      </div>

      <div className={`yx-mini-stage ${running ? 'is-running' : ''}`} aria-label="文档封面互动代码演示">
        <div className="yx-mini-tabs" role="tablist" aria-label="代码片段切换">
          {demoTabs.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tabIdx === idx}
              className={tabIdx === idx ? 'is-active' : ''}
              onClick={() => playDemo(idx)}
            >
              <span>{String(idx + 1).padStart(2, '0')}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div className="yx-mini-chrome">
          <span>{demo.file}</span>
          <button type="button" className="yx-mini-run" onClick={() => playDemo(tabIdx)}>
            ▶ 运行
          </button>
        </div>
        <pre className="yx-mini-code">
          <code>
            {demo.lines.map((line, i) => (
              <span className="yx-mini-line" key={i}>
                {line.map(([kind, text], j) => (
                  <span key={j} className={`yx-tok-${kind}`}>
                    {text}
                  </span>
                ))}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
        <div className="yx-mini-lens">
          <span className="yx-mini-glyph">{demo.glyph}</span>
          <p>{demo.glyphNote}</p>
        </div>
        <div className="yx-mini-out">
          <span className={`yx-mini-dot ${running ? 'is-busy' : ''}`} aria-hidden="true" />
          <code key={`${demo.id}-${runs}`}>{demo.output}</code>
          <small>{demo.timing}</small>
        </div>
      </div>
    </section>
  );
}

export function BaselineStrip() {
  const items = [
    { value: '3.63×', title: '字节码 VM 加速', note: '树解释器同源语义' },
    { value: '0.118 s', title: '增量静态检查', note: '256 模块跨进程缓存' },
    { value: '28', title: '标准库模块', note: '默认零权限沙箱' },
    { value: '24', title: '官方只读包', note: 'get.yanxu.dev 直装' },
  ];

  return (
    <div className="yx-numbers not-prose" aria-label="核心实测基线">
      {items.map((item) => (
        <div className="yx-number-cell" key={item.title}>
          <strong>{item.value}</strong>
          <span>{item.title}</span>
          <small>{item.note}</small>
        </div>
      ))}
    </div>
  );
}

export function TrackGrid({ children }: { children: ReactNode }) {
  return <div className="yx-ledger not-prose">{children}</div>;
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
    <Link className="yx-ledger-row" href={href}>
      <span className="yx-ledger-num">{index}</span>
      <div className="yx-ledger-body">
        <div className="yx-ledger-top">
          <h3>{title}</h3>
          <span className="yx-ledger-tag">{tag}</span>
        </div>
        <p>{description}</p>
      </div>
      <span className="yx-ledger-arrow" aria-hidden="true">→</span>
    </Link>
  );
}

const installSnippets = {
  unix: `curl -fsSL https://get.yanxu.dev | sh
curl -fsSL https://get.yanxu.dev/yanbao | sh
yanbao init 墨坊 --name 墨坊 && cd 墨坊
yanbao add 言验 --official --version "^1.1" && yanbao run`,
  windows: `irm https://get.yanxu.dev/windows | iex
irm https://get.yanxu.dev/yanbao/windows | iex
yanbao init 墨坊 --name 墨坊; Set-Location 墨坊
yanbao add 言验 --official --version "^1.1"; yanbao run`,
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
            Windows
          </button>
        </div>
        <button type="button" className="yx-install-copy" onClick={handleCopy}>
          {copied ? '已复制 ✓' : '复制命令'}
        </button>
      </div>
      <pre className="yx-install-code">
        <code>{code}</code>
      </pre>
    </div>
  );
}
