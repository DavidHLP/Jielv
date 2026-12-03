import {mount} from 'svelte';
import list from './src/svelte/list-page-template.svelte';
import detail from './src/svelte/detail-page-template.svelte';
import form from './src/svelte/form-page-template.svelte';
import dashboard from './src/svelte/dashboard-page-template.svelte';

const pages = {list, detail, form, dashboard};

export function show(page, root) {
  mount(pages[page], {target: root});
}
