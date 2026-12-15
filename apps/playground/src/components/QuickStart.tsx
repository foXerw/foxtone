import { useState } from 'react';
import { useTheme } from 'foxtone-react';
import { ArrowUpRight, Check } from 'lucide-react';
import { release, repo, themes, exportTheme, buttonContrast } from '../system';
import { Code, DownloadFile } from './Shared';

const example = `.surface {
  background: var(--fox-color-bg-surface);
  color: var(--fox-color-fg-default);
  padding: var(--fox-space-6);
  border: 1px solid var(--fox-color-border-default);
  border-radius: var(--fox-radius-lg);
}`;
export function QuickStart() {
  const { brand, mode, themeName } = useTheme();
  const [stack, pick] = useState('CSS');
  const [client, choose] = useState('npm');
  const react = stack === 'React';
  const css = stack === 'CSS';
  const issues = buttonContrast(themes[themeName]).filter((state) => !state.pass);
  const install = (pkg: string) =>
    repo + '/releases/download/v' + release + '/' + pkg + '-' + release + '.tgz';
  const command =
    client +
    (client === 'npm' ? ' install ' : ' add ') +
    install('foxtone') +
    (react ? ' ' + install('foxtone-react') : '');
  const imports = `import 'foxtone/css/core.css';
import 'foxtone/css/themes/${themeName}.css';`;
  const usage = react
    ? `${imports}
import { FoxThemeProvider, useTheme } from 'foxtone-react';

function Surface() {
  const { themeName } = useTheme();
  return <div className="surface">{themeName}</div>;
}

export default function App() {
  return (
    <FoxThemeProvider defaultBrand="${brand}" defaultMode="${mode}">
      <Surface />
    </FoxThemeProvider>
  );
}`
    : `${imports}
import { setTheme } from 'foxtone';

setTheme('${brand}', '${mode}');`;
  return (
    <div className="docs">
      <aside>
        {['CSS', 'TypeScript', 'React'].map((s) => (
          <button key={s} aria-pressed={stack === s} onClick={() => pick(s)}>
            {s}
            {stack === s && <Check size={16} />}
          </button>
        ))}
        <a href={repo + '/releases/tag/v' + release}>
          查看发布包 <ArrowUpRight size={16} />
        </a>
      </aside>
      <section className="guide">
        <h2>1. {css ? '下载独立样式表' : '安装依赖'}</h2>
        {css ? (
          <>
            <p>将 {themeName}.css 放在 HTML 同级目录。文件包含当前主题和基础刻度，无需安装依赖。</p>
            <DownloadFile
              name={themeName + '.css'}
              text={exportTheme(themeName, themes[themeName], 'css')}
            >
              下载 CSS
            </DownloadFile>
          </>
        ) : (
          <>
            <p>
              使用 GitHub Release 安装，项目需支持 ESM 和 CSS 导入。
              {react && 'React 绑定需 React 19.1+（19.x），并启用自动 JSX 转换。'}
            </p>
            <div className="segments">
              {['npm', 'pnpm', 'yarn'].map((c) => (
                <button key={c} onClick={() => choose(c)} aria-pressed={client === c}>
                  {c}
                </button>
              ))}
            </div>
            <Code label="Terminal" text={command} />
          </>
        )}
        {issues.length > 0 && (
          <p className="contrast-note">
            <strong>品牌按钮文字对比度</strong>
            原版主题的{issues.map(({ label, display }) => label + ' ' + display).join('、')}
            ，低于普通文字的 AA 要求（4.5:1）。
            <a href="#lab">
              在主题工坊优化并导出 <ArrowUpRight size={15} />
            </a>
          </p>
        )}
        <h2>2. 引入主题</h2>
        <p>
          {css
            ? '将 link 放入页面的 head，在需要的区域添加 surface 类名。'
            : '下面的代码跟随当前主题切换。若需运行时切换，请一并导入所有目标主题的 CSS。'}
        </p>
        <Code
          label={css ? 'index.html' : react ? 'App.tsx' : 'main.ts'}
          text={css ? `<link rel="stylesheet" href="./${themeName}.css" />` : usage}
        />
        <h2>3. 使用令牌</h2>
        <p>
          将样式加入项目的全局样式表，给任意容器添加 <code>class="surface"</code>。
        </p>
        <Code label="styles.css" text={example} />
        <div className="surface">Foxtone · {themeName}</div>
        <p>Foxtone 使用 MIT 许可。分发代码或其重要部分时，请保留版权和许可声明。</p>
        <a className="link" href={repo + '#readme'}>
          完整 API 文档 <ArrowUpRight size={15} />
        </a>
      </section>
    </div>
  );
}
