import { useEffect, useRef, useState } from 'react';
import { Search, Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from 'foxtone-react';
import { repo, release, findTokens } from '../system';
import { CopyButton } from './Shared';
export const pages = {
  home: '概览',
  tokens: '设计令牌',
  preview: '组件示例',
  lab: '主题工坊',
  start: '接入指南',
};
export type Page = keyof typeof pages;

function Finder({ close }: { close: () => void }) {
  const { themeName } = useTheme();
  const [query, search] = useState('');
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = modal.current!;
    dialog.showModal();
    dialog.querySelector('input')?.focus();
    return () => dialog.close();
  }, []);
  const groups = findTokens(themeName, query);
  function keyboard(e: React.KeyboardEvent) {
    if (e.nativeEvent.isComposing || !modal.current) return;
    const links = Array.from(modal.current.querySelectorAll('a'));
    const fromInput = e.target instanceof HTMLInputElement;
    if (fromInput && e.key === 'Enter') links[0]?.click();
    if (!links.length || (!fromInput && !(e.target instanceof HTMLAnchorElement))) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const i = links.indexOf(e.target as HTMLAnchorElement);
      if (i === 0 && e.key === 'ArrowUp') modal.current.querySelector('input')?.focus();
      else
        links[
          i < 0
            ? e.key === 'ArrowDown'
              ? 0
              : links.length - 1
            : (i + (e.key === 'ArrowDown' ? 1 : -1)) % links.length
        ].focus();
    }
  }
  return (
    <dialog
      onKeyDown={keyboard}
      aria-label="搜索令牌"
      ref={modal}
      onCancel={close}
      onClick={(e) => {
        if (e.target === modal.current) close();
      }}
    >
      <section className="finder">
        <div className="inline">
          <Search size={20} />
          <input
            autoFocus
            type="search"
            aria-label="搜索令牌"
            placeholder="输入名称、分类或色值"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <button aria-label="关闭" className="icon" onClick={close}>
            <X size={18} />
          </button>
        </div>
        <div className="results" key={query}>
          {!groups.length && <p className="empty">没有找到令牌，请试试 brand 或间距。</p>}
          {groups.map(({ title, items, prefix }) => (
            <div key={prefix}>
              <h3>{title}</h3>
              {items.map(([name, value]) => (
                <div key={name} className="result">
                  <a href={'#tokens/' + name} onClick={close}>
                    {name.startsWith('color-') && (
                      <i className="dot" style={{ background: value }} />
                    )}
                    <code>{name}</code>
                    <small>{value}</small>
                  </a>
                  <CopyButton value={'var(--fox-' + name + ')'} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="finder-foot">↑ ↓ 选择 · Enter 定位令牌 · 右侧按钮复制 CSS 变量</div>
      </section>
    </dialog>
  );
}

export function Toolbar({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [menu]);
  const { mode, setMode, setFollowSystem } = useTheme();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenu(false);
        setOpen(true);
      }
      if (e.key === 'Escape') {
        if (header.current?.querySelector('nav.open'))
          header.current.querySelector<HTMLButtonElement>('.mobile-menu')?.focus();
        setMenu(false);
      }
    };
    const onHash = () => {
      setOpen(false);
      setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);
  const switchLabel = mode === 'dark' ? '切换到浅色' : '切换到深色';
  return (
    <header ref={header}>
      <div className="wrap bar">
        <a className="logo" href="#home">
          <img src={import.meta.env.BASE_URL + 'fox.svg'} width="34" height="34" alt="" />
          Foxtone
        </a>
        <nav id="navigation" className={menu ? 'open' : ''}>
          {(Object.keys(pages) as Page[]).map((id) => (
            <a
              key={id}
              onClick={() => {
                setMenu(false);
                if (location.hash === '#' + id) window.scrollTo(0, 0);
              }}
              aria-current={page === id ? 'page' : undefined}
              href={'#' + id}
            >
              {pages[id]}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="lookup"
            aria-label="搜索令牌"
            aria-haspopup="dialog"
            onClick={() => {
              setMenu(false);
              setOpen(true);
            }}
          >
            <Search size={17} />
            <span>搜索令牌</span>
            <kbd>{/Mac|iPhone/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button
            className="icon"
            onClick={() => {
              setFollowSystem(false);
              setMode(mode === 'dark' ? 'light' : 'dark');
            }}
            title={switchLabel}
            aria-label={switchLabel}
          >
            {mode === 'dark' ? <Sun /> : <Moon />}
          </button>
          <a className="icon" href={repo} aria-label="GitHub" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a11.8 11.8 0 0 0-3.73 23c.6.1.81-.26.81-.57v-2.2c-3.3.7-4-1.39-4-1.39-.53-1.37-1.31-1.74-1.31-1.74-1.08-.74.08-.73.08-.73 1.19.09 1.82 1.23 1.82 1.23 1.06 1.82 2.79 1.3 3.46.99.11-.77.42-1.3.76-1.6-2.64-.3-5.4-1.31-5.4-5.86 0-1.29.46-2.35 1.22-3.17-.12-.31-.53-1.51.12-3.13 0 0 1-.32 3.26 1.21a11.35 11.35 0 0 1 5.94 0c2.26-1.53 3.26-1.21 3.26-1.21.65 1.62.24 2.82.12 3.13.76.82 1.22 1.88 1.22 3.17 0 4.56-2.77 5.55-5.41 5.85.43.37.81 1.09.81 2.2v3.25c0 .31.21.68.82.57A11.8 11.8 0 0 0 12 .5Z" />
            </svg>
          </a>
          <button
            className="icon mobile-menu"
            aria-label="导航菜单"
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => {
              setMenu(!menu);
              if (!menu)
                requestAnimationFrame(() =>
                  header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus(),
                );
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <Finder close={() => setOpen(false)} />}
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap spread">
        <strong>Foxtone</strong>
        <span>© foXerw</span>
        <a href={repo + '/blob/main/LICENSE'}>MIT License</a>
        <a href={repo + '/releases/tag/v' + release}>
          v{release}
          <ArrowUpRight size={14} />
        </a>
        <a href={import.meta.env.BASE_URL + 'licenses.txt'}>开源声明</a>
      </div>
    </footer>
  );
}
