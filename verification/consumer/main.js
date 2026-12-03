import './styles.css';

const entries = new Map([
  ['react', () => import('./react.js')],
  ['vue', () => import('./vue.js')],
  ['angular', () => import('./angular.js')],
  ['svelte', () => import('./svelte.js')],
]);
const pages = new Set(['list', 'detail', 'form', 'dashboard']);

async function showPage() {
  const [framework, page, ...rest] = (location.hash.slice(1) || 'react/list').split('/');
  const root = document.getElementById('app');
  const load = entries.get(framework);
  if (!load || !pages.has(page) || rest.length) {
    root.textContent = '无效的模板路径';
    return;
  }
  const {show} = await load();
  await show(page, root);
}

showPage();

window.addEventListener('hashchange', () => location.reload());
