<script lang="ts">
  import {
    Download,
    Plus,
    RefreshCw,
    Search,
    SlidersHorizontal,
    TriangleExclamationPoint,
    X,
  } from "@lucide/svelte";

  /**
   * 工业级 B 端标准列表页代码模板 (List Page Template)
   * 严格遵循 Jielv（界律）规范：
   * - 0.5px 精细微边框体系
   * - 80% 浅底深字状态 Badge
   * - 表格三向对齐（文本居左、金额居右、操作/状态居左中）
   * - 批量操作浮动条 (BulkActionBar) 联动 ConfirmDialog
   * - 侧边抽屉 (Drawer) 轻编辑与查看详情
   * - 有数据、空结果与加载中状态
   */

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

  const statusConfig = {
    active: { text: "运行中", bg: "bg-emerald-50", color: "text-emerald-700", border: "border-emerald-200/60" },
    pending: { text: "待审核", bg: "bg-amber-50", color: "text-amber-700", border: "border-amber-200/60" },
    suspended: { text: "已停用", bg: "bg-rose-50", color: "text-rose-700", border: "border-rose-200/60" },
  };

  const pageId = $props.id();

  let data = $state<CustomerItem[]>(INITIAL_DATA);
  let searchQuery = $state("");
  let selectedIds = $state<string[]>([]);
  let isLoading = $state(false);
  let drawerOpen = $state(false);
  let activeItem = $state<CustomerItem | null>(null);
  let deleteConfirmOpen = $state(false);

  let filteredData = $derived.by(() => {
    const query = searchQuery.toLowerCase();
    return data.filter((item) => item.name.toLowerCase().includes(query) || item.code.toLowerCase().includes(query));
  });
  let isAllSelected = $derived(
    filteredData.length > 0 && filteredData.every((item) => selectedIds.includes(item.id))
  );

  function toggleSelectAll(event: Event & { currentTarget: HTMLInputElement }) {
    selectedIds = isAllSelected ? [] : filteredData.map((item) => item.id);
    // 空结果时派生值不变，也要恢复原生复选框的状态。
    event.currentTarget.checked = isAllSelected;
  }

  function toggleSelectOne(id: string) {
    selectedIds = selectedIds.includes(id) ? selectedIds.filter((itemId) => itemId !== id) : [...selectedIds, id];
  }

  function confirmSingleDelete(id: string) {
    selectedIds = [id];
    deleteConfirmOpen = true;
  }

  function handleBatchDelete() {
    data = data.filter((item) => !selectedIds.includes(item.id));
    selectedIds = [];
    deleteConfirmOpen = false;
  }

  function refresh() {
    isLoading = true;
    setTimeout(() => (isLoading = false), 600);
  }

  function openDrawer(item: CustomerItem | null) {
    activeItem = item;
    drawerOpen = true;
  }
</script>

{#snippet statusBadge(status: CustomerItem["status"])}
  {@const config = statusConfig[status]}
  <span
    class={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${config.bg} ${config.color} ${config.border}`}
  >
    <span class="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80"></span>
    {config.text}
  </span>
{/snippet}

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
          onclick={refresh}
          class="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200/80 rounded-md hover:bg-slate-50 transition shadow-sm"
        >
          <RefreshCw class={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          刷新
        </button>
        <button class="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200/80 rounded-md hover:bg-slate-50 transition shadow-sm">
          <Download class="w-4 h-4 text-slate-500" />
          导出
        </button>
        <!-- 唯一的主操作按钮 (Primary Action) -->
        <button
          onclick={() => openDrawer(null)}
          class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus class="w-4 h-4" />
          新增客户
        </button>
      </div>
    </div>

    <!-- 二、筛选栏 (FilterPanel) -->
    <div class="bg-white p-4 rounded-xl border border-slate-200/70 shadow-sm flex flex-col md:flex-row md:items-center gap-3 justify-between">
      <div class="relative flex-1 max-w-md">
        <Search class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="搜索客户编号或企业全称..."
          bind:value={searchQuery}
          class="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
        />
      </div>
      <div class="flex items-center gap-2">
        <button class="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
          <SlidersHorizontal class="w-4 h-4" />
          高级筛选
        </button>
        {#if searchQuery}
          <button
            onclick={() => (searchQuery = "")}
            class="text-xs text-blue-600 hover:text-blue-700 px-2 py-1"
          >
            清空过滤
          </button>
        {/if}
      </div>
    </div>

    <!-- 三、数据表格主容器 (DataSection & DataGrid) -->
    <div class="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[58rem] text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-100 bg-slate-50/60 text-xs font-medium text-slate-500">
              <th class="py-3.5 px-4 w-12 text-center">
                <input
                  type="checkbox"
                  aria-label="选择全部筛选结果"
                  checked={isAllSelected}
                  onchange={toggleSelectAll}
                  class="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th class="py-3.5 px-4">客户编码</th>
              <th class="py-3.5 px-4">企业全称</th>
              <th class="py-3.5 px-4">状态</th>
              <th class="py-3.5 px-4">联系人</th>
              <th class="py-3.5 px-4 text-right">年签约额</th>
              <th class="py-3.5 px-4">更新时间</th>
              <th class="py-3.5 px-4 text-right">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm">
            {#if isLoading}
              <tr>
                <td colspan="8" class="py-12 text-center text-slate-400">
                  <RefreshCw class="w-6 h-6 animate-spin mx-auto mb-2 text-blue-600" />
                  数据加载中...
                </td>
              </tr>
            {:else if filteredData.length === 0}
              <tr>
                <td colspan="8" class="py-16 text-center">
                  <div class="max-w-sm mx-auto space-y-2">
                    <p class="text-sm font-medium text-slate-700">未找到符合条件的数据</p>
                    <p class="text-xs text-slate-400">可以尝试清除筛选关键字或重新录入首条数据</p>
                    <button
                      onclick={() => (searchQuery = "")}
                      class="mt-2 text-xs font-medium text-blue-600 hover:underline"
                    >
                      清除筛选条件
                    </button>
                  </div>
                </td>
              </tr>
            {:else}
              {#each filteredData as item (item.id)}
                {@const isSelected = selectedIds.includes(item.id)}
                <tr
                  class={`hover:bg-slate-50/80 transition ${isSelected ? "bg-blue-50/30" : ""}`}
                >
                  <td class="py-3.5 px-4 text-center">
                    <input
                      type="checkbox"
                      aria-label={"选择 " + item.name}
                      checked={isSelected}
                      onchange={() => toggleSelectOne(item.id)}
                      class="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td class="py-3.5 px-4 font-mono text-xs text-slate-500">{item.code}</td>
                  <td class="py-3.5 px-4 font-medium text-slate-900">
                    <button
                      onclick={() => openDrawer(item)}
                      class="hover:text-blue-600 text-left transition"
                    >
                      {item.name}
                    </button>
                  </td>
                  <td class="py-3.5 px-4">
                    {@render statusBadge(item.status)}
                  </td>
                  <td class="py-3.5 px-4 text-slate-600">{item.contactPerson}</td>
                  <!-- 金额数值绝对右对齐 -->
                  <td class="py-3.5 px-4 text-right font-medium text-slate-900">
                    ¥{item.annualRevenue.toLocaleString()}
                  </td>
                  <td class="py-3.5 px-4 text-xs text-slate-500">{item.updatedAt}</td>
                  <!-- 操作列采用轻量 ghost 文本按钮 -->
                  <td class="py-3.5 px-4 text-right space-x-2">
                    <button
                      onclick={() => openDrawer(item)}
                      class="text-xs font-medium text-blue-600 hover:text-blue-800 transition"
                    >
                      查看
                    </button>
                    <button
                      onclick={() => confirmSingleDelete(item.id)}
                      class="text-xs font-medium text-rose-600 hover:text-rose-800 transition"
                    >
                      删除
                    </button>
                  </td>
                </tr>
              {/each}
            {/if}
          </tbody>
        </table>
      </div>

      <!-- 表格底部与分页 -->
      <div class="py-3 px-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 bg-slate-50/30">
        <span>共 {filteredData.length} 条记录</span>
        <div class="flex items-center gap-1">
          <button disabled class="px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-300">
            上一页
          </button>
          <span class="px-2 font-medium text-slate-700">1 / 1</span>
          <button disabled class="px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-300">
            下一页
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- 四、批量操作浮动条 (BulkActionBar) -->
  {#if selectedIds.length > 0}
    <div class="fixed bottom-6 left-1/2 -translate-x-1/2 w-max max-w-[calc(100vw-2rem)] bg-slate-900 text-white px-4 sm:px-5 py-3 rounded-xl shadow-2xl flex flex-wrap items-center justify-center gap-x-4 gap-y-2 z-40 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200 whitespace-nowrap">
      <span class="text-xs font-medium text-slate-300">
        已选中 <strong class="text-white font-semibold">{selectedIds.length}</strong> 项
      </span>
      <div class="h-4 w-px bg-slate-700"></div>
      <button
        onclick={() => window.alert(`已批量导出 ${selectedIds.length} 条数据`)}
        class="text-xs font-medium hover:text-blue-400 transition"
      >
        批量导出
      </button>
      <button
        onclick={() => (deleteConfirmOpen = true)}
        class="text-xs font-medium text-rose-400 hover:text-rose-300 transition"
      >
        批量删除
      </button>
      <button
        aria-label="清除选择"
        onclick={() => (selectedIds = [])}
        class="p-1 hover:bg-slate-800 rounded-md text-slate-400 hover:text-white transition ml-2"
      >
        <X class="w-3.5 h-3.5" />
      </button>
    </div>
  {/if}

  <!-- 五、侧边抽屉 (Drawer: 详情与轻编辑) -->
  {#if drawerOpen}
    <div class="fixed inset-0 z-50 overflow-hidden">
      <!-- 遮罩背景 -->
      <div
        role="presentation"
        class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onclick={() => (drawerOpen = false)}
      ></div>
      <div class="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div role="dialog" aria-labelledby={pageId + "-drawer-title"} class="w-screen max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col">
          <!-- 抽屉头部 -->
          <div class="py-4 px-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 id={pageId + "-drawer-title"} class="text-base font-semibold text-slate-900">
                {activeItem ? "客户详情" : "录入新客户"}
              </h2>
              <p class="text-xs text-slate-500 mt-0.5">
                {activeItem ? activeItem.code : "请完善下方企业核心档案"}
              </p>
            </div>
            <button
              aria-label="关闭抽屉"
              onclick={() => (drawerOpen = false)}
              class="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- 抽屉内容区 -->
          <div class="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
            <div>
              <label for={pageId + "-name"} class="block text-xs font-medium text-slate-700 mb-1">企业全称</label>
              <input
                type="text"
                id={pageId + "-name"}
                value={activeItem?.name || ""}
                placeholder="如：杭州智联矩阵信息技术有限公司"
                class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label for={pageId + "-contactPerson"} class="block text-xs font-medium text-slate-700 mb-1">联系人姓名</label>
              <input
                type="text"
                id={pageId + "-contactPerson"}
                value={activeItem?.contactPerson || ""}
                placeholder="业务负责人"
                class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label for={pageId + "-annualRevenue"} class="block text-xs font-medium text-slate-700 mb-1">预估签约金额 (元)</label>
              <input
                type="number"
                id={pageId + "-annualRevenue"}
                value={activeItem?.annualRevenue || ""}
                placeholder="0.00"
                class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- 抽屉底部操作栏 -->
          <div class="py-3 px-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-end gap-3">
            <button
              onclick={() => (drawerOpen = false)}
              class="px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-white transition"
            >
              取消
            </button>
            <button
              onclick={() => {
                window.alert("保存成功");
                drawerOpen = false;
              }}
              class="px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              保存信息
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}

  <!-- 六、高危删除确认弹窗 (ConfirmDialog) -->
  {#if deleteConfirmOpen}
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"></div>
      <div role="dialog" aria-labelledby={pageId + "-delete-title"} class="relative bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 space-y-4">
        <div class="flex items-start gap-3">
          <div class="p-2 rounded-full bg-rose-50 text-rose-600">
            <TriangleExclamationPoint class="w-5 h-5" />
          </div>
          <div>
            <h3 id={pageId + "-delete-title"} class="text-base font-semibold text-slate-900">
              确认删除选中的 {selectedIds.length} 个客户？
            </h3>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">
              该操作将彻底解除与这些企业的系统绑定关系并归档历史流水。此操作不可逆，请谨慎核对。
            </p>
          </div>
        </div>

        <div class="flex items-center justify-end gap-2.5 pt-2">
          <button
            onclick={() => (deleteConfirmOpen = false)}
            class="px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            取消
          </button>
          <button
            onclick={handleBatchDelete}
            class="px-4 py-2 text-xs font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition shadow-sm"
          >
            彻底删除
          </button>
        </div>
      </div>
    </div>
  {/if}
</div>
