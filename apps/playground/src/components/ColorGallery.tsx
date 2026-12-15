import { useState, useEffect } from 'react';
import { useTheme } from 'foxtone-react';
import {
  Search,
  Palette,
  Type,
  MoveHorizontal,
  Box,
  Zap,
  Layers,
  Blend,
  SquareRoundCorner,
  ArrowRight,
} from 'lucide-react';
import { catalog, findTokens, variable, palettes, ink, type Values } from '../system';
import { CopyButton } from './Shared';
import { Scale } from './ScalesGallery';

export function PaletteRow({ name, steps }: { name?: string; steps: Values }) {
  return (
    <div className="palette-row">
      {name && <h3>{name}</h3>}
      <div>
        {Object.entries(steps).map(([step, value]) => (
          <div key={step} style={{ background: value, color: ink(value) }}>
            <CopyButton value={value} title={'复制 ' + step + ' · ' + value}>
              {step}
            </CopyButton>
          </div>
        ))}
      </div>
    </div>
  );
}

const tabs = [
  ['语义色彩', Palette, 'color-'],
  ['原始色板', Layers, 'palette'],
  ['排版', Type, 'font-'],
  ['间距', MoveHorizontal, 'space-'],
  ['圆角', SquareRoundCorner, 'radius-'],
  ['阴影', Box, 'shadow-'],
  ['动效', Zap, 'motion-'],
] as const;

export function ColorGallery({ target }: { target?: string }) {
  const { themeName } = useTheme();
  const active = tabs.find(([, , prefix]) => target?.startsWith(prefix)) ?? tabs[0];
  const [search, setSearch] = useState('');
  const [format, setFormat] = useState('css');
  const [label, , prefix] = active;
  const palette = prefix === 'palette';
  const groups = search
    ? findTokens(themeName, search)
    : catalog(themeName).filter((group) => group.prefix.startsWith(prefix));
  const list = Object.entries(palettes).filter(([key]) =>
    key.includes(search.trim().toLowerCase()),
  );
  const count = palette ? list.length : groups.reduce((n, g) => n + g.items.length, 0);
  useEffect(() => {
    if (target)
      requestAnimationFrame(() =>
        document.getElementById('token-' + target)?.scrollIntoView({ block: 'center' }),
      );
  }, [target]);
  return (
    <div className="docs">
      <aside aria-label="令牌分类">
        {tabs.map(([name, Icon, id]) => (
          <a
            key={id}
            href={'#tokens/' + id}
            aria-current={prefix === id ? 'page' : undefined}
            onClick={() => setSearch('')}
          >
            <Icon size={17} />
            {name}
          </a>
        ))}
        <a href="#lab">
          <Blend size={17} />
          定制主题
          <ArrowRight size={14} />
        </a>
      </aside>
      <section>
        <div className="filters spread">
          <label className="search-field">
            <Search size={16} />
            <input
              type="search"
              aria-label="筛选"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={palette ? '搜索色板名称' : '搜索全部令牌、分类或色值'}
            />
          </label>
          {palette ? (
            <span>点击色阶复制 HEX</span>
          ) : (
            <label>
              点击复制
              <select value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="css">CSS 变量</option>
                <option value="raw">实际值</option>
                <option value="name">变量名</option>
              </select>
            </label>
          )}
        </div>
        <div className="spread subhead">
          <h2>
            {search ? '搜索结果' : label} <small>{count}</small>
          </h2>
          <code>{themeName}</code>
        </div>
        {!count && (
          <div className="empty">
            没有匹配的结果。<button onClick={() => setSearch('')}>清空搜索</button>
          </div>
        )}
        {palette
          ? list.map(([name, steps]) => <PaletteRow key={name} name={name} steps={steps} />)
          : groups.map((g) => (
              <div key={g.prefix} className="group">
                {g.title !== label && <h3>{g.title}</h3>}
                <div className={g.prefix.startsWith('color-') ? 'swatches' : 'scales'}>
                  {g.items.map(([name, value]) => {
                    const copy =
                      format === 'css'
                        ? variable(name)
                        : format === 'raw'
                          ? value
                          : '--fox-' + name;
                    return (
                      <div
                        key={name}
                        id={'token-' + name}
                        className={name === target ? 'located' : ''}
                      >
                        {name.startsWith('color-') ? (
                          <CopyButton
                            className="swatch"
                            value={copy}
                            title={'复制 ' + name + ' · ' + copy}
                          >
                            <span className="chip" style={{ background: value }} />
                            <code>{name}</code>
                            <small>{value.toUpperCase()}</small>
                          </CopyButton>
                        ) : (
                          <Scale name={name} value={value} copy={copy} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
      </section>
    </div>
  );
}
