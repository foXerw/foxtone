import { useEffect, useState, type CSSProperties } from 'react';
import { useTheme } from 'foxtone-react';
import { Toolbar, Footer, pages, type Page } from './components/Toolbar';
import { ThemeControls } from './components/Shared';
import { Home } from './components/Home';
import { ColorGallery } from './components/ColorGallery';
import { ThemeLab } from './components/ThemeLab';
import { QuickStart } from './components/QuickStart';
import { Preview } from './components/Preview';
import { foxes, ink, themes } from './system';

function route() {
  const [name, param] = location.hash.slice(1).split('/');
  return { page: Object.hasOwn(pages, name) ? (name as Page) : 'home', param };
}

export default function App() {
  const [{ page, param }, setRoute] = useState(route);
  const { brand, themeName } = useTheme();
  useEffect(() => {
    const update = () => setRoute(route());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    document.title = page === 'home' ? 'Foxtone · 设计令牌系统' : pages[page] + ' · Foxtone';
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [page, param]);
  return (
    <div
      className="site"
      style={
        {
          '--paper': foxes[brand].paper,
          '--tick': ink(themes[themeName]['color-brand-bg']),
        } as CSSProperties
      }
    >
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        跳至正文
      </a>
      <Toolbar page={page} />
      <main id="main" tabIndex={-1}>
        {page === 'home' ? (
          <Home />
        ) : (
          <div className="wrap workspace">
            <div className="spread page-heading">
              <h1>{pages[page]}</h1>
              <ThemeControls />
            </div>
            {page === 'tokens' && <ColorGallery key={param} target={param} />}
            {page === 'preview' && <Preview />}
            {page === 'lab' && <ThemeLab />}
            {page === 'start' && <QuickStart />}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
