// The app templates are compiled by ngc. This enables unlinked library partials.
import '@angular/compiler';
import {bootstrapApplication} from '@angular/platform-browser';
import {ListPageTemplate as list} from './aot/list-page-template.component.js';
import {DetailPageTemplate as detail} from './aot/detail-page-template.component.js';
import {FormPageTemplate as form} from './aot/form-page-template.component.js';
import {DashboardPageTemplate as dashboard} from './aot/dashboard-page-template.component.js';

const pages = {list, detail, form, dashboard};

export function show(page, root) {
  root.append(document.createElement(`app-${page}-page`));
  return bootstrapApplication(pages[page]);
}
