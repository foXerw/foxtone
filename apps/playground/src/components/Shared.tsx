import { useState, useEffect, type ReactNode } from 'react';
import { Copy, Check, Download, Monitor, Sun, Moon, ChevronDown } from 'lucide-react';
import { useTheme, type BrandName } from 'foxtone-react';
import { brands, foxes } from '../system';

export function CopyButton({
  value,
  children,
  className = '',
  title,
}: {
  value: string;
  children?: ReactNode;
  className?: string;
  title?: string;
}) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (done) {
      const timer = setTimeout(() => setDone(false), 1700);
      return () => clearTimeout(timer);
    }
  }, [done]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
    } catch {
      window.prompt('请手动复制', value);
    }
  }
  const label = title ?? '复制 ' + value;
  return (
    <button
      type="button"
      className={'copy ' + className}
      title={label}
      aria-label={label}
      onClick={copy}
    >
      {children}
      {done ? <Check size={16} /> : <Copy size={16} />}
      <span className="copied" role="status">
        {done ? '已复制' : ''}
      </span>
    </button>
  );
}

export function Code({ text, label }: { text: string; label: string }) {
  return (
    <div className="code">
      <div>
        <span>{label}</span>
        <CopyButton title={'复制 ' + label} value={text}>
          复制
        </CopyButton>
      </div>
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    </div>
  );
}

export function DownloadFile({
  name,
  text,
  children,
}: {
  name: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <a
      className="btn"
      download={name}
      href={
        'data:' +
        (name.endsWith('.css') ? 'text/css' : 'application/json') +
        ';charset=utf-8,' +
        encodeURIComponent(text)
      }
    >
      <Download size={16} />
      {children}
    </a>
  );
}

export function Modes() {
  const { followSystem, mode, setMode, setFollowSystem } = useTheme();
  return (
    <div className="segments modes" role="group" aria-label="外观">
      {(
        [
          ['light', '浅色', Sun],
          ['dark', '深色', Moon],
          ['system', '跟随系统', Monitor],
        ] as const
      ).map(([id, text, Icon]) => (
        <button
          key={id}
          aria-label={text}
          title={text}
          aria-pressed={(followSystem ? 'system' : mode) === id}
          onClick={() => {
            setFollowSystem(id === 'system');
            if (id !== 'system') setMode(id);
          }}
        >
          <Icon size={16} />
          <span>{text}</span>
        </button>
      ))}
    </div>
  );
}

export function Portrait({ brand }: { brand: BrandName }) {
  const i = brands.indexOf(brand);
  return (
    <span
      aria-hidden="true"
      className="portrait"
      style={{ backgroundPosition: (i % 3) * 50 + '% ' + Math.floor(i / 3) * 100 + '%' }}
    />
  );
}

export function ThemeControls() {
  const { brand, setBrand } = useTheme();
  return (
    <div className="theme-controls">
      <label className="brand-select">
        <Portrait brand={brand} />
        {foxes[brand].name}
        <ChevronDown size={15} />
        <select
          aria-label="主题"
          value={brand}
          onChange={(e) => setBrand(e.target.value as BrandName)}
        >
          {brands.map((id) => (
            <option key={id} value={id}>
              {foxes[id].name} · {foxes[id].en}
            </option>
          ))}
        </select>
      </label>
      <Modes />
    </div>
  );
}
