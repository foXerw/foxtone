import { useState } from 'react';
import { useTheme } from 'foxtone-react';
import { ArrowRight } from 'lucide-react';
import { exportTheme, themes, ink, type Colors } from '../system';
import { Code } from './Shared';

function examples(colors: Colors) {
  const state = (token: keyof Colors) => `background: var(--fox-${token});
  color: ${ink(colors[token])};`;
  return [
    {
      title: '按钮',
      description: '按钮随指针悬停和按压切换品牌色。根据每个背景的亮度选用黑字或白字。',
      markup: `<button type="button" class="fox-action">确认选择</button>
<button type="button" class="fox-action" disabled>不可用</button>`,
      css: `.fox-action {
  ${state('color-brand-bg')}
  font: 600 var(--fox-font-size-2) var(--fox-font-family-sans);
  border: none;
  border-radius: var(--fox-radius-md);
  padding: var(--fox-space-3) var(--fox-space-5);
  cursor: pointer;
}
.fox-action:enabled:hover {
  ${state('color-brand-hover')}
}
.fox-action:enabled:active {
  ${state('color-brand-active')}
}
.fox-action:disabled {
  background: var(--fox-color-bg-raised);
  color: var(--fox-color-fg-muted);
  cursor: not-allowed;
}`,
    },
    {
      title: '输入框',
      description: '使用原生输入框与可见标签。按 Tab 或点击输入框检查焦点样式。',
      markup: `<label class="fox-field">主题名称
  <input type="text" placeholder="输入主题名称" />
</label>`,
      css: `.fox-field {
  display: grid;
  gap: var(--fox-space-2);
  font: 500 var(--fox-font-size-2) var(--fox-font-family-sans);
  color: var(--fox-color-fg-default);
}
.fox-field input {
  font: inherit;
  color: inherit;
  background: var(--fox-color-bg-surface);
  padding: var(--fox-space-3);
  border: 1px solid var(--fox-color-fg-muted);
  border-radius: var(--fox-radius-md);
}
.fox-field input:focus {
  outline: 2px solid var(--fox-color-fg-default);
  outline-offset: 2px;
  border-color: var(--fox-color-brand-bg);
}`,
    },
    {
      title: '状态提示',
      description: '用文字与色彩共同说明状态。',
      markup: `<div class="fox-alert" role="status">主题已应用</div>`,
      css: `.fox-alert {
  font: 500 var(--fox-font-size-2) var(--fox-font-family-sans);
  color: var(--fox-color-state-success-fg);
  background: var(--fox-color-state-success-bg);
  border: 1px solid var(--fox-color-state-success-border);
  border-radius: var(--fox-radius-md);
  padding: var(--fox-space-3) var(--fox-space-6);
}`,
    },
    {
      title: '折叠面板',
      description: '原生 details 元素支持键盘展开与收起，无需额外脚本。',
      markup: `<details class="fox-panel">
  <summary>什么是语义令牌？</summary>
  用用途命名的值，如正文色。切换主题后名称不变，取值随主题变化。
</details>`,
      css: `.fox-panel {
  font: var(--fox-font-size-2)/1.7 var(--fox-font-family-sans);
  color: var(--fox-color-fg-default);
  background: var(--fox-color-bg-surface);
  border: 1px solid var(--fox-color-border-default);
  padding: var(--fox-space-4);
  border-radius: var(--fox-radius-lg);
  box-shadow: var(--fox-shadow-sm);
}
.fox-panel summary { cursor: pointer; font-weight: bold; }
.fox-panel[open] summary { margin-bottom: var(--fox-space-2); }`,
    },
  ];
}

export function Preview() {
  const { themeName, mode } = useTheme();
  const [index, select] = useState(0);
  const colors = themes[themeName];
  const items = examples(colors);
  const { title, description, markup, css } = items[index];
  const doc = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>
 ${exportTheme(themeName, colors, 'css')}
 body{margin:0;color-scheme:${mode};min-height:100vh;background:var(--fox-color-bg-canvas);display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap}
 details{max-width:min(400px,75%)}
 ${css}</style><body>${markup}</body></html>`;
  return (
    <div className="docs">
      <aside>
        {items.map((example, i) => (
          <button key={example.title} onClick={() => select(i)} aria-pressed={i === index}>
            {example.title}
          </button>
        ))}
        <a href="#start">
          接入指南 <ArrowRight size={16} />
        </a>
      </aside>
      <section>
        <div className="spread">
          <h2>{title}</h2>
          <code>{themeName}</code>
        </div>
        <p>{description}</p>
        <iframe title={title + '预览'} sandbox="" srcDoc={doc} />
        <h3>在项目中使用</h3>
        <p>
          以下为原生 HTML 和 CSS 示例，请先<a href="#start">引入主题</a>。
          {index === 0 && '按钮的文字色按当前配色生成。'}
        </p>
        <Code label="HTML" text={markup} />
        <Code label="CSS" text={css} />
      </section>
    </div>
  );
}
