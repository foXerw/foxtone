import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const base = '/foxtone/';
function notices() {
  const entries = ['@fontsource-variable/manrope', 'lucide-react', 'react', 'react-dom'].map(
    (name) => [name, join('node_modules', name)],
  );
  for (const [parent, child] of [
    ['react-dom', 'scheduler'],
    ['foxtone', 'culori'],
  ]) {
    const requireFromParent = createRequire(
      realpathSync('node_modules/' + parent + '/package.json'),
    );
    const pkg = requireFromParent.resolve(child + '/package.json');
    entries.push([child, join(pkg, '..')]);
  }
  entries.push(['foxtone & foxtone-react', '../..']);
  return entries
    .map(([name, dir]) => name + '\n' + readFileSync(join(dir, 'LICENSE'), 'utf8'))
    .join('\n\n');
}
export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'foxtone-notices',
      configureServer(server) {
        server.middlewares.use(base + 'licenses.txt', (_, res) => {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(notices());
        });
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices() });
      },
    },
  ],
});
