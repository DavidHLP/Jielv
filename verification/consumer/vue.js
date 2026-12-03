import {createApp} from 'vue';
import list from './src/vue/list-page-template.vue';
import detail from './src/vue/detail-page-template.vue';
import form from './src/vue/form-page-template.vue';
import dashboard from './src/vue/dashboard-page-template.vue';

const pages = {list, detail, form, dashboard};

export function show(page, root) {
  createApp(pages[page]).mount(root);
}
