import {createElement} from 'react';
import {createRoot} from 'react-dom/client';
import {ListPageTemplate as list} from './src/list-page-template.tsx';
import {DetailPageTemplate as detail} from './src/detail-page-template.tsx';
import {FormPageTemplate as form} from './src/form-page-template.tsx';
import {DashboardPageTemplate as dashboard} from './src/dashboard-page-template.tsx';

const pages = {list, detail, form, dashboard};

export function show(page, root) {
  createRoot(root).render(createElement(pages[page]));
}
