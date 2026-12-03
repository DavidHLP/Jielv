import {bootstrapApplication} from '@angular/platform-browser';
import {
  ListHost as list,
  DetailHost as detail,
  FormHost as form,
  DashboardHost as dashboard,
} from './aot/angular-hosts.js';

const pages = {list, detail, form, dashboard};

export function show(page, root) {
  root.append(document.createElement('app-angular-fixture'));
  return bootstrapApplication(pages[page]);
}
