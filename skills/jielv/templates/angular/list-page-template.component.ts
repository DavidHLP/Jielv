import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  Injector,
  signal,
} from "@angular/core";
import {
  LucideDownload,
  LucidePlus,
  LucideRefreshCw,
  LucideSearch,
  LucideSlidersHorizontal,
  LucideTriangleExclamationPoint,
  LucideX,
} from "@lucide/angular";

interface CustomerItem {
  id: string;
  code: string;
  name: string;
  level: "enterprise" | "standard" | "vip";
  status: "active" | "pending" | "suspended";
  annualRevenue: number;
  contactPerson: string;
  updatedAt: string;
}

const INITIAL_DATA: CustomerItem[] = [
  {
    id: "cust-01",
    code: "CUST-8021",
    name: "未来智造科技有限公司",
    level: "enterprise",
    status: "active",
    annualRevenue: 1280000,
    contactPerson: "张建国",
    updatedAt: "2026-10-24 14:32",
  },
  {
    id: "cust-02",
    code: "CUST-8022",
    name: "量子跃迁网络科技",
    level: "vip",
    status: "pending",
    annualRevenue: 450000,
    contactPerson: "林晓雪",
    updatedAt: "2026-10-23 11:20",
  },
  {
    id: "cust-03",
    code: "CUST-8023",
    name: "云海大数据计算中心",
    level: "standard",
    status: "suspended",
    annualRevenue: 89000,
    contactPerson: "陈宏伟",
    updatedAt: "2026-10-20 09:15",
  },
];

@Component({
  selector: "app-list-page",
  standalone: true,
  imports: [
    LucideDownload,
    LucidePlus,
    LucideRefreshCw,
    LucideSearch,
    LucideSlidersHorizontal,
    LucideTriangleExclamationPoint,
    LucideX,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [":host { display: block; }"],
  template: `
    <div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
      <div class="max-w-7xl mx-auto space-y-5">
        <!-- 一、页面标题区 (PageHeader) -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 class="text-xl font-semibold tracking-tight text-slate-900">企业客户管理</h1>
            <p class="text-sm text-slate-500 mt-1">
              管理核心企业与签约客户，支持多维度过滤、快速开通与批量流转。
            </p>
          </div>
          <div class="flex items-center gap-3">
            <button
              (click)="refresh()"
              class="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200/80 rounded-md hover:bg-slate-50 transition"
            >
              <svg lucideRefreshCw class="w-4 h-4" [class.animate-spin]="isLoading()"></svg>
              刷新
            </button>
            <button class="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200/80 rounded-md hover:bg-slate-50 transition">
              <svg lucideDownload class="w-4 h-4 text-slate-500"></svg>
              导出
            </button>
            <!-- 唯一的主操作按钮 (Primary Action) -->
            <button
              (click)="openDrawer($event, drawer, null)"
              class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <svg lucidePlus class="w-4 h-4"></svg>
              新增客户
            </button>
          </div>
        </div>

        <!-- 二、筛选栏 (FilterPanel) -->
        <div class="bg-white p-4 rounded-xl border border-slate-200/70 flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <div class="relative flex-1 max-w-md">
            <svg lucideSearch class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></svg>
            <input
              type="text"
              aria-label="搜索客户编号或企业全称"
              placeholder="搜索客户编号或企业全称..."
              #searchInput
              [value]="searchQuery()"
              (input)="searchQuery.set(searchInput.value)"
              class="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
            >
          </div>
          <div class="flex items-center gap-2">
            <button class="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
              <svg lucideSlidersHorizontal class="w-4 h-4"></svg>
              高级筛选
            </button>
            @if (searchQuery()) {
              <button
                (click)="searchQuery.set('')"
                class="text-xs text-blue-600 hover:text-blue-700 px-2 py-1"
              >
                清空过滤
              </button>
            }
          </div>
        </div>

        <!-- 三、数据表格主容器 (DataSection & DataGrid) -->
        <div class="bg-white rounded-xl border border-slate-200/70 overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full min-w-[58rem] text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-100 bg-slate-50/60 text-xs font-medium text-slate-500">
                  <th class="py-3.5 px-4 w-12 text-center">
                    <input
                      type="checkbox"
                      #selectAll
                      aria-label="选择全部筛选结果"
                      [checked]="isAllSelected()"
                      [indeterminate]="isSomeSelected()"
                      (change)="toggleSelectAll(selectAll)"
                      class="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    >
                  </th>
                  <th class="py-3.5 px-4">客户编码</th>
                  <th class="py-3.5 px-4">企业全称</th>
                  <th class="py-3.5 px-4">状态</th>
                  <th class="py-3.5 px-4">联系人</th>
                  <th class="py-3.5 px-4 text-right">年签约额</th>
                  <th class="py-3.5 px-4 text-right">更新时间</th>
                  <th class="py-3.5 px-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-sm">
                @if (isLoading()) {
                  <tr>
                    <td colspan="8" class="py-12 text-center text-slate-400">
                      <svg lucideRefreshCw class="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600"></svg>
                      数据加载中...
                    </td>
                  </tr>
                } @else if (filteredData().length === 0) {
                  <tr>
                    <td colspan="8" class="py-16 text-center">
                      <div class="max-w-sm mx-auto space-y-2">
                        <p class="text-sm font-medium text-slate-700">未找到符合条件的数据</p>
                        <p class="text-xs text-slate-400">可以尝试清除筛选关键字或重新录入首条数据</p>
                        <button
                          (click)="searchQuery.set('')"
                          class="mt-2 text-xs font-medium text-blue-600 hover:underline"
                        >
                          清除筛选条件
                        </button>
                      </div>
                    </td>
                  </tr>
                } @else {
                  @for (item of filteredData(); track item.id) {
                    <tr
                      class="hover:bg-slate-50/80 transition"
                      [class]="selectedIds().includes(item.id) ? 'bg-blue-50/30' : ''"
                    >
                      <td class="py-3.5 px-4 text-center">
                        <input
                          type="checkbox"
                          [attr.aria-label]="'选择 ' + item.name"
                          [checked]="selectedIds().includes(item.id)"
                          (change)="toggleSelectOne(item.id)"
                          class="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        >
                      </td>
                      <td class="py-3.5 px-4 font-mono text-xs text-slate-500">{{ item.code }}</td>
                      <td class="py-3.5 px-4 font-medium text-slate-900">
                        <button
                          (click)="openDrawer($event, drawer, item)"
                          class="hover:text-blue-600 text-left transition"
                        >
                          {{ item.name }}
                        </button>
                      </td>
                      <td class="py-3.5 px-4">
                        @if (statusBadges[item.status]; as status) {
                          <span
                            class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border"
                            [class]="status.classes"
                          >
                            <span class="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80"></span>
                            {{ status.text }}
                          </span>
                        }
                      </td>
                      <td class="py-3.5 px-4 text-slate-600">{{ item.contactPerson }}</td>
                      <!-- 金额数值绝对右对齐 -->
                      <td class="py-3.5 px-4 text-right tabular-nums font-medium text-slate-900">
                        ¥{{ item.annualRevenue.toLocaleString() }}
                      </td>
                      <td class="py-3.5 px-4 text-right tabular-nums text-xs text-slate-500">{{ item.updatedAt }}</td>
                      <!-- 操作列采用轻量 ghost 文本按钮 -->
                      <td class="py-3.5 px-4 text-right space-x-2">
                        <button
                          (click)="openDrawer($event, drawer, item)"
                          class="text-xs font-medium text-blue-600 hover:text-blue-800 transition"
                        >
                          查看
                        </button>
                        <button
                          (click)="openDelete($event, deleteDialog, [item.id])"
                          class="text-xs font-medium text-rose-600 hover:text-rose-800 transition"
                        >
                          删除
                        </button>
                      </td>
                    </tr>
                  }
                }
              </tbody>
            </table>
          </div>

          <!-- 表格底部与分页 -->
          <div class="py-3 px-4 border-t border-slate-100 flex items-center justify-between text-xs tabular-nums text-slate-500 bg-slate-50/30">
            <span>共 {{ filteredData().length }} 条记录</span>
            <div class="flex items-center gap-1">
              <button disabled class="px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-300">
                上一页
              </button>
              <span class="px-2 tabular-nums font-medium text-slate-700">1 / 1</span>
              <button disabled class="px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-300">
                下一页
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 四、批量操作浮动条 (BulkActionBar) -->
      @if (selectedIds().length > 0) {
        <div class="fixed bottom-6 left-1/2 -translate-x-1/2 w-max max-w-[calc(100vw-2rem)] bg-slate-900 text-white px-4 sm:px-5 py-3 rounded-xl shadow-[0_20px_25px_-5px_rgba(15,23,42,0.10),0_8px_10px_-6px_rgba(15,23,42,0.06)] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 z-40 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200 whitespace-nowrap">
          <span class="text-xs font-medium text-slate-300">
            已选中 <strong class="text-white tabular-nums font-semibold">{{ selectedIds().length }}</strong> 项
          </span>
          <div class="h-4 w-px bg-slate-700"></div>
          <button
            (click)="exportSelected()"
            class="text-xs font-medium hover:text-blue-400 transition"
          >
            批量导出
          </button>
          <button
            (click)="openDelete($event, deleteDialog, selectedIds())"
            class="text-xs font-medium text-rose-400 hover:text-rose-300 transition"
          >
            批量删除
          </button>
          <button
            aria-label="清除选择"
            (click)="selectedIds.set([])"
            class="inline-grid min-h-[28px] min-w-[28px] place-items-center hover:bg-slate-800 rounded-md text-slate-400 hover:text-white transition ml-2"
          >
            <svg lucideX class="w-3.5 h-3.5"></svg>
          </button>
        </div>
      }

      <!-- 五、侧边抽屉 (Drawer: 详情与轻编辑) -->
      <dialog
        #drawer
        [attr.aria-label]="activeItem() ? '客户详情' : '录入新客户'"
        (cancel)="$event.preventDefault(); cancelDrawer(drawer)"
        class="fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-[0_20px_25px_-5px_rgba(15,23,42,0.10),0_8px_10px_-6px_rgba(15,23,42,0.06)] open:flex backdrop:bg-slate-900/40 backdrop:backdrop-blur-[4px]"
      >
        <!-- 抽屉头部 -->
        <div class="py-4 px-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 class="text-base font-semibold text-slate-900">
              {{ activeItem() ? "客户详情" : "录入新客户" }}
            </h2>
            <p class="text-xs text-slate-500 mt-0.5">
              {{ activeItem()?.code ?? "请完善下方企业核心档案" }}
            </p>
          </div>
          <button
            type="button"
            aria-label="关闭抽屉"
            (click)="cancelDrawer(drawer)"
            class="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <svg lucideX class="w-5 h-5"></svg>
          </button>
        </div>

        <!-- 抽屉内容区 -->
        @if (drawerOpen()) {
          <div class="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
            <label class="block">
              <span class="block text-xs font-medium text-slate-700 mb-1">企业全称</span>
              <input
                type="text"
                [attr.value]="activeItem()?.name ?? ''"
                placeholder="如：杭州智联矩阵信息技术有限公司"
                class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </label>
            <label class="block">
              <span class="block text-xs font-medium text-slate-700 mb-1">联系人姓名</span>
              <input
                type="text"
                [attr.value]="activeItem()?.contactPerson ?? ''"
                placeholder="业务负责人"
                class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </label>
            <label class="block">
              <span class="block text-xs font-medium text-slate-700 mb-1">预估签约金额 (元)</span>
              <input
                type="number"
                [attr.value]="activeItem()?.annualRevenue ?? ''"
                step="any"
                placeholder="0.00"
                class="w-full text-right tabular-nums px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </label>
          </div>
        }

        <!-- 抽屉底部操作栏 -->
        <div class="py-3 px-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3">
          <button
            type="button"
            (click)="cancelDrawer(drawer)"
            class="px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            取消
          </button>
          <button
            type="button"
            (click)="saveDrawer(drawer)"
            class="px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            保存信息
          </button>
        </div>
      </dialog>

      <!-- 六、高危删除确认弹窗 (ConfirmDialog) -->
      <dialog
        #deleteDialog
        [attr.aria-label]="'确认删除 ' + deleteIds().length + ' 个客户？'"
        (cancel)="$event.preventDefault(); closeDelete(deleteDialog)"
        class="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-sm space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_20px_25px_-5px_rgba(15,23,42,0.10),0_8px_10px_-6px_rgba(15,23,42,0.06)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-[4px]"
      >
        <div class="flex items-start gap-3">
          <div class="p-2 rounded-full bg-rose-50 text-rose-600">
            <svg lucideTriangleExclamationPoint class="w-5 h-5"></svg>
          </div>
          <div>
            <h2 class="text-base font-semibold text-slate-900">
              确认删除 {{ deleteIds().length }} 个客户？
            </h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">
              确认后，这些客户将从本页的示例列表中移除。
            </p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            (click)="closeDelete(deleteDialog)"
            class="px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            取消
          </button>
          <button
            type="button"
            (click)="confirmDelete(deleteDialog, searchInput)"
            class="px-4 py-2 text-xs font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            删除 {{ deleteIds().length }} 个客户
          </button>
        </div>
      </dialog>
    </div>
  `,
})
export class ListPageTemplate {
  private readonly injector = inject(Injector);
  private readonly data = signal(INITIAL_DATA);
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;

  protected readonly searchQuery = signal("");
  protected readonly selectedIds = signal<string[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly drawerOpen = signal(false);
  protected readonly activeItem = signal<CustomerItem | null>(null);
  protected readonly deleteIds = signal<string[]>([]);

  protected readonly statusBadges = {
    active: { text: "运行中", classes: "bg-emerald-50 text-emerald-700 border-emerald-200/60" },
    pending: { text: "待审核", classes: "bg-amber-50 text-amber-700 border-amber-200/60" },
    suspended: { text: "已停用", classes: "bg-rose-50 text-rose-700 border-rose-200/60" },
  };

  protected readonly filteredData = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.data().filter(item => item.name.toLowerCase().includes(query) || item.code.toLowerCase().includes(query));
  });
  protected readonly isAllSelected = computed(() => {
    const filteredData = this.filteredData();
    const selectedIds = this.selectedIds();
    return filteredData.length > 0 && filteredData.every(item => selectedIds.includes(item.id));
  });

  protected readonly isSomeSelected = computed(
    () => !this.isAllSelected() && this.filteredData().some(item => this.selectedIds().includes(item.id))
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.refreshTimer));
  }

  protected refresh(): void {
    if (this.isLoading()) return;
    this.isLoading.set(true);
    this.refreshTimer = setTimeout(() => this.isLoading.set(false), 600);
  }

  protected toggleSelectAll(checkbox: HTMLInputElement): void {
    this.selectedIds.set(this.isAllSelected() ? [] : this.filteredData().map(item => item.id));
    checkbox.checked = this.isAllSelected();
  }

  protected toggleSelectOne(id: string): void {
    this.selectedIds.update(ids => ids.includes(id) ? ids.filter(candidate => candidate !== id) : [...ids, id]);
  }

  protected openDelete(event: MouseEvent, dialog: HTMLDialogElement, ids: string[]): void {
    (event.currentTarget as HTMLButtonElement).focus();
    this.deleteIds.set([...ids]);
    afterNextRender({ write: () => dialog.showModal() }, { injector: this.injector });
  }

  protected closeDelete(dialog: HTMLDialogElement): void {
    dialog.close();
    this.deleteIds.set([]);
  }

  protected confirmDelete(dialog: HTMLDialogElement, searchInput: HTMLInputElement): void {
    const ids = this.deleteIds();
    this.data.update(items => items.filter(item => !ids.includes(item.id)));
    this.selectedIds.update(selectedIds => selectedIds.filter(id => !ids.includes(id)));
    this.closeDelete(dialog);
    searchInput.focus();
  }

  protected exportSelected(): void {
    window.alert(`已批量导出 ${this.selectedIds().length} 条数据`);
  }

  protected openDrawer(event: MouseEvent, drawer: HTMLDialogElement, item: CustomerItem | null): void {
    (event.currentTarget as HTMLButtonElement).focus();
    this.activeItem.set(item);
    this.drawerOpen.set(true);
    afterNextRender({ write: () => drawer.showModal() }, { injector: this.injector });
  }

  private closeDrawer(drawer: HTMLDialogElement): void {
    drawer.close();
    this.drawerOpen.set(false);
  }

  protected cancelDrawer(drawer: HTMLDialogElement): void {
    const fields = drawer.querySelectorAll("input");
    const isDirty = Array.from(fields).some(field => field.value !== field.defaultValue || field.validity.badInput);
    if (!isDirty || window.confirm("放弃未保存的修改？")) this.closeDrawer(drawer);
  }

  protected saveDrawer(drawer: HTMLDialogElement): void {
    window.alert("保存成功");
    this.closeDrawer(drawer);
  }
}
