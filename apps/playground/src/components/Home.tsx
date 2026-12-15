import { ArrowRight, ArrowUpRight, Check, Layers3, SlidersHorizontal } from 'lucide-react';
import { useTheme, type BrandName } from 'foxtone-react';
import { artwork, brands, foxes, palettes, release, repo, themes, ink } from '../system';
import { Modes, Portrait, CopyButton } from './Shared';

function ThemeCard({ id }: { id: BrandName }) {
  const { brand, setBrand } = useTheme();
  const { name, en, palette } = foxes[id];
  const colors = palettes[palette];
  return (
    <button aria-pressed={brand === id} className="theme-card" onClick={() => setBrand(id)}>
      {brand === id && (
        <span className="selected">
          <Check size={13} strokeWidth={3} />
        </span>
      )}
      <Portrait brand={id} />
      <strong>{name}</strong>
      <span lang="en">{en}</span>
      <span className="mini-scale" aria-hidden="true">
        {[100, 300, 500, 700, 900].map((step) => (
          <i key={step} style={{ backgroundColor: colors[step] }} />
        ))}
      </span>
    </button>
  );
}

function Highlights() {
  const { brand, themeName } = useTheme();
  const color = themes[themeName]['color-brand-bg'];
  return (
    <section className="highlights">
      <div className="spread">
        <h2>令牌速览</h2>
        <a href="#tokens">
          全部令牌 <ArrowRight size={16} />
        </a>
      </div>
      <div className="high-grid">
        <article>
          <div className="spread">
            <h3>品牌色</h3>
            <CopyButton value="var(--fox-color-brand-bg)" />
          </div>
          <div className="brand-example" style={{ color: ink(color) }}>
            {color.toUpperCase()}
          </div>
          <code>color-brand-bg</code>
        </article>
        <article>
          <div className="spread">
            <h3>排版</h3>
            <CopyButton value="var(--fox-font-size-9)" />
          </div>
          <div className="type-example">
            Aa <span>{foxes[brand].en}</span>
          </div>
          <code>font-size-9 · 48px</code>
        </article>
        <article>
          <div className="spread">
            <h3>间距</h3>
            <CopyButton value="var(--fox-space-4)" />
          </div>
          <div className="spacing-example">
            {[1, 2, 3, 4, 6, 8, 10, 12].map((i) => (
              <i key={i} style={{ height: 'var(--fox-space-' + i + ')' }} />
            ))}
          </div>
          <code>space-4 · 16px</code>
        </article>
      </div>
      <a className="workshop-link" href="#lab">
        <SlidersHorizontal size={22} />
        <div>
          <h3>创建自己的主题</h3>
          <p>设置品牌色，检查文字对比度，导出 CSS 或 JSON。</p>
        </div>
        <ArrowUpRight />
      </a>
    </section>
  );
}

export function Home() {
  const { brand } = useTheme();
  return (
    <>
      <section className="hero">
        <img className="landscape" src={artwork(brand)} alt="" fetchPriority="high" />
        <div className="wrap intro">
          <div className="eyebrow">
            <span /> DESIGN TOKENS <a href={repo + '/releases/tag/v' + release}>v{release}</a>
          </div>
          <h1>
            Foxtone<span>.</span>
          </h1>
          <p>
            灵感源自六种狐狸的开源设计令牌系统。
            <br />在 CSS、TypeScript 和 React 中共享颜色、排版与动效。
          </p>
          <div className="row">
            <a className="btn solid" href="#start">
              快速接入 <ArrowRight size={18} />
            </a>
            <a className="btn" href="#tokens">
              <Layers3 size={17} />
              浏览令牌
            </a>
          </div>
        </div>
      </section>
      <div className="wrap">
        <section className="collection">
          <div className="spread">
            <h2>主题图鉴</h2>
            <Modes />
          </div>
          <div className="cards">
            {brands.map((id) => (
              <ThemeCard key={id} id={id} />
            ))}
          </div>
        </section>
        <Highlights />
      </div>
    </>
  );
}
