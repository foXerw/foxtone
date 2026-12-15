import { useEffect, useState } from 'react';
import { useTheme } from 'foxtone-react';
import { paletteFromColor } from 'foxtone';
import { RotateCcw, Check, AlertTriangle } from 'lucide-react';
import { themes, customColors, exportTheme, validHex, buttonContrast, foxes } from '../system';
import { Code, DownloadFile } from './Shared';
import { PaletteRow } from './ColorGallery';

const storage = 'foxtone-studio-hex';
function restore() {
  try {
    const saved = localStorage.getItem(storage);
    return saved && validHex(saved) ? saved : null;
  } catch {
    return null;
  }
}
export function ThemeLab() {
  const { themeName, brand } = useTheme();
  const base = themes[themeName];
  const [seed, set] = useState<string | null>(restore);
  const [format, choose] = useState<'css' | 'json'>('css');
  const raw = seed ?? base['color-brand-bg'];
  const invalid = !validHex(raw);
  const custom = seed !== null && !invalid;
  const colors = custom ? customColors(base, raw) : base;
  const fg = colors['color-brand-fg'];
  const states = buttonContrast(colors);
  const pass = states.every((state) => state.pass);
  const output = exportTheme(themeName, colors, format);
  useEffect(() => {
    if (invalid) return;
    try {
      if (seed) localStorage.setItem(storage, seed);
      else localStorage.removeItem(storage);
    } catch {
      /* Private browsing can disable local storage. */
    }
  }, [seed, invalid]);
  return (
    <>
      <div className="columns studio">
        <article className="sheet">
          <div className="spread">
            <h2>品牌色</h2>
            <button className="link" onClick={() => set(null)}>
              <RotateCcw size={15} />
              恢复主题
            </button>
          </div>
          <p>
            保留{foxes[brand].name}
            的基础令牌，用自选色替换品牌色并推导交互状态。有效输入保存在当前浏览器。
          </p>
          <div className="color-input">
            <input
              aria-label="选择品牌色"
              type="color"
              value={colors['color-brand-bg']}
              onChange={(e) => set(e.target.value)}
            />
            <input
              aria-label="品牌色 HEX"
              type="text"
              value={raw}
              spellCheck={false}
              aria-invalid={invalid}
              aria-describedby="hex-tip"
              onChange={(e) => set(e.target.value)}
            />
            <span>HEX</span>
          </div>
          <small id="hex-tip" className={invalid ? 'error' : ''}>
            {invalid
              ? '请输入 # 和六位十六进制数字，如 #F97316。'
              : '选择颜色或输入完整的 #RRGGBB。'}
          </small>
          <h3>OKLCH 衍生色阶</h3>
          <PaletteRow steps={paletteFromColor(colors['color-brand-bg'])} />
          <small>色阶用于选色参考，导出时保留输入的精确色值。</small>
        </article>
        <article className="sheet">
          <div className="spread">
            <h2>按钮对比度</h2>
            <small>
              文字色 <code>{fg}</code>
            </small>
          </div>
          <div className="checks">
            {states.map(({ key, label, bg, pass, display }) => (
              <div key={key}>
                <strong>{label}</strong>
                <div className="specimen" style={{ background: bg, color: fg }}>
                  <svg width="44" height="38" viewBox="0 0 40 34" aria-hidden="true">
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="M1 1 15 9h10L39 1 35 18 39 21 20 34 1 21 5 18ZM9 15 17 19 16 22ZM31 15 23 19 24 22ZM16 29H24L20 32Z"
                    />
                  </svg>
                </div>
                <code>{bg}</code>
                <strong className="inline">
                  {pass ? (
                    <Check aria-label="通过" size={15} />
                  ) : (
                    <AlertTriangle aria-label="不足" size={15} />
                  )}
                  {display}
                </strong>
              </div>
            ))}
          </div>
          <p role="status">
            {invalid
              ? '输入有效色值后可预览对比度。'
              : pass
                ? '三个状态均符合 WCAG AA 普通文字的对比度要求。'
                : '部分状态低于 WCAG AA 普通文字的 4.5:1 门槛。'}
          </p>
          {!pass && !invalid && (
            <button className="btn" onClick={() => set(raw)}>
              优化文字与交互色
            </button>
          )}
        </article>
      </div>
      <section className="output">
        <div className="spread">
          <h2>导出主题</h2>
          <div className="segments">
            {(['css', 'json'] as const).map((f) => (
              <button key={f} aria-pressed={f === format} onClick={() => choose(f)}>
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        {invalid ? (
          <p>请先更正品牌色。</p>
        ) : (
          <>
            <p>
              {format === 'css'
                ? '包含完整的基础刻度和当前模式的语义变量。单独引入即可生效，不依赖运行时。'
                : '导出当前模式的已解析值。values 的键对应去掉 --fox- 前缀的 CSS 变量名。'}
            </p>
            <DownloadFile name={themeName + (custom ? '-custom' : '') + '.' + format} text={output}>
              下载 {format.toUpperCase()}
            </DownloadFile>
            <Code text={output} label={themeName + (custom ? ' · 自定义' : '')} />
          </>
        )}
      </section>
    </>
  );
}
