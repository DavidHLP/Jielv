<script lang="ts">
  import { ArrowLeft, CircleExclamationPoint, Save } from "@lucide/svelte";

  /**
   * 工业级 B 端标准表单页代码模板 (Form Page Template)
   * 严格遵循 Jielv（界律）规范：
   * - 0.5px 精细微边框体系
   * - 中文 B 端首选 Top-aligned 标签置顶排布
   * - 区域内语义分组 (Sectioned Card)
   * - 单选平铺 vs 下拉选择否定判据落地
   * - 即时生效 (Switch) 与 表单提交生效 (Checkbox) 严格区分
   * - 离开防丢失脏检查提示 (isDirty)
   */

  const contractTypes = [
    { id: "sales", title: "标准产品销售", desc: "标准化软硬件产品买卖" },
    { id: "service", title: "年度技术服务", desc: "SLA保障与运维驻场支持" },
    { id: "custom", title: "专项定制研发", desc: "特定场景定制工程交付" },
  ];

  const formId = $props.id();

  let formData = $state({
    contractTitle: "",
    contractType: "sales",
    totalAmount: "",
    billingCycle: "monthly",
    autoRenew: false,
  });
  let isDirty = $state(false);
  let errors = $state<Partial<Record<keyof typeof formData, string>>>({});

  const billingCycles = [
    { id: "monthly", label: "按月出账结算 (次月15日前汇款)" },
    { id: "quarterly", label: "按季度预付结算" },
    { id: "milestone", label: "按项目里程碑节点验收比例付款" },
    { id: "annual", label: "年度一次性结清" },
  ];

  function handleFieldChange<Key extends keyof typeof formData>(key: Key, value: (typeof formData)[Key]) {
    formData[key] = value;
    isDirty = true;
    delete errors[key];
  }

  function validateField(key: "contractTitle" | "totalAmount") {
    if (key === "contractTitle" && !formData.contractTitle.trim()) {
      errors.contractTitle = "合同名称不能为空";
      return false;
    }
    const amount = Number(formData.totalAmount);
    if (key === "totalAmount" && (!Number.isFinite(amount) || amount <= 0)) {
      errors.totalAmount = "请输入大于 0 的有效合同金额";
      return false;
    }
    return true;
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const titleValid = validateField("contractTitle");
    const amountValid = validateField("totalAmount");
    if (!titleValid || !amountValid) return;
    window.alert("合同协议已成功提交并进入法务初审流！");
    isDirty = false;
  }

  function leave(message = "确定放弃修改？") {
    if (isDirty && !window.confirm(message)) return;
    window.history.back();
  }
</script>

<div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
  <form onsubmit={handleSubmit} class="max-w-4xl mx-auto space-y-6">
    <!-- 一、表单页头 (FormHeader) -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
          <button
            type="button"
            onclick={() => leave("当前表单已有编辑内容，确定放弃保存离开吗？")}
            class="inline-flex items-center gap-1 hover:text-slate-800 transition"
          >
            <ArrowLeft class="w-3.5 h-3.5" />
            返回
          </button>
          <span>/</span>
          <span>合同管理</span>
        </div>
        <h1 class="text-xl font-bold tracking-tight text-slate-900">拟定商务框架合同</h1>
        <p class="text-xs text-slate-500 mt-0.5">
          填写合同基础条款与结算约定。提交后将自动触发法务与风控协同审批流程。
        </p>
      </div>

      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick={() => leave()}
          class="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
        >
          取消
        </button>
        <button
          type="submit"
          class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          <Save class="w-3.5 h-3.5" />
          提交审核
        </button>
      </div>
    </div>

    <!-- 二、第一分组：基础条款 (Basic Information) -->
    <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-5">
      <div class="border-b border-slate-100 pb-3">
        <h2 class="text-sm font-semibold text-slate-900">主体与基础条款</h2>
        <p class="text-xs text-slate-400 mt-0.5">请确保合同名称与企业公章主体保持法律一致性</p>
      </div>

      <div class="space-y-4">
        <!-- Top-aligned 标签置顶 -->
        <div>
          <label for={formId + "-title"} class="block text-xs font-medium text-slate-700 mb-1">
            合同标题与编号说明 <span class="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="如：2026年度智能工业设备云边协同定制研发框架协议"
            id={formId + "-title"}
            value={formData.contractTitle}
            oninput={(event) => handleFieldChange("contractTitle", event.currentTarget.value)}
            onblur={() => validateField("contractTitle")}
            aria-invalid={Boolean(errors.contractTitle)}
            aria-describedby={errors.contractTitle ? formId + "-title-error" : undefined}
            class={`w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
              errors.contractTitle
                ? "border-rose-400 focus:ring-rose-200"
                : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"
            }`}
          />
          {#if errors.contractTitle}
            <p id={formId + "-title-error"} class="mt-1 text-xs text-rose-500 flex items-center gap-1">
              <CircleExclamationPoint class="w-3.5 h-3.5" />
              {errors.contractTitle}
            </p>
          {/if}
        </div>

        <!-- 2-3个选项，使用 Radio 单选平铺，不用下拉框 -->
        <fieldset class="min-w-0">
          <legend class="block text-xs font-medium text-slate-700 mb-2">
            合同业务类型 <span class="text-rose-500">*</span>
          </legend>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {#each contractTypes as type (type.id)}
              {@const isChecked = formData.contractType === type.id}
              <label
                class={`cursor-pointer p-3.5 rounded-xl border transition flex flex-col gap-1 ${
                  isChecked
                    ? "border-blue-500 bg-blue-50/20 ring-1 ring-blue-500"
                    : "border-slate-200/80 hover:bg-slate-50/60"
                }`}
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-slate-900">{type.title}</span>
                  <input
                    type="radio"
                    name="contractType"
                    checked={isChecked}
                    onchange={() => handleFieldChange("contractType", type.id)}
                    class="text-blue-600 focus:ring-blue-500"
                  />
                </div>
                <span class="text-[11px] text-slate-500">{type.desc}</span>
              </label>
            {/each}
          </div>
        </fieldset>
      </div>
    </div>

    <!-- 三、第二分组：款项与账期 (Billing & Revenue) -->
    <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-5">
      <div class="border-b border-slate-100 pb-3">
        <h2 class="text-sm font-semibold text-slate-900">金额与结算约定</h2>
        <p class="text-xs text-slate-400 mt-0.5">请与对公银行开票与打款账户信息核对一致</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label for={formId + "-amount"} class="block text-xs font-medium text-slate-700 mb-1">
            含税合同总金额 (人民币) <span class="text-rose-500">*</span>
          </label>
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              ¥
            </span>
            <input
              type="number"
              step="any"
              placeholder="0.00"
              id={formId + "-amount"}
              value={formData.totalAmount}
              oninput={(event) => handleFieldChange("totalAmount", event.currentTarget.value)}
              onblur={() => validateField("totalAmount")}
              aria-invalid={Boolean(errors.totalAmount)}
              aria-describedby={errors.totalAmount ? formId + "-amount-error" : undefined}
              class={`w-full pl-7 pr-3 py-2 text-sm tabular-nums bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
                errors.totalAmount
                  ? "border-rose-400 focus:ring-rose-200"
                  : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500"
              }`}
            />
          </div>
          {#if errors.totalAmount}
            <p id={formId + "-amount-error"} class="mt-1 text-xs text-rose-500 flex items-center gap-1">
              <CircleExclamationPoint class="w-3.5 h-3.5" />
              {errors.totalAmount}
            </p>
          {/if}
        </div>

        <fieldset class="min-w-0">
          <legend class="block text-xs font-medium text-slate-700 mb-1">结算账期方式</legend>
          <div class="flex flex-wrap gap-x-4 gap-y-2">
            {#each billingCycles as cycle (cycle.id)}
              <label class="inline-flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="billingCycle"
                  value={cycle.id}
                  checked={formData.billingCycle === cycle.id}
                  onchange={() => handleFieldChange("billingCycle", cycle.id)}
                  class="mt-1 shrink-0 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                />
                <span>{cycle.label}</span>
              </label>
            {/each}
          </div>
        </fieldset>
      </div>

      <!-- 随表单提交生效的复选框，禁止使用 Switch 开关 -->
      <div class="pt-2">
        <label class="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.autoRenew}
            onchange={(event) => handleFieldChange("autoRenew", event.currentTarget.checked)}
            class="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <div class="text-xs">
            <span class="font-medium text-slate-800">合同到期后自动进入为期 1 年的同等条款顺延期</span>
            <p class="text-slate-400 mt-0.5">
              若任一方未在到期前 30 自然日内书面通知解约，则本条款将在整份合同生效时正式确立法律效力。
            </p>
          </div>
        </label>
      </div>
    </div>

    <!-- 底部吸底操作栏 (Sticky Action Bar) -->
    <div class="py-4 px-6 bg-white border border-slate-200/70 rounded-2xl flex items-center justify-between">
      <div class="text-xs text-slate-500">
        {#if isDirty}
          <span class="text-amber-600 font-medium flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            有尚未保存的变更
          </span>
        {:else}
          <span class="text-slate-400">所有字段已就绪</span>
        {/if}
      </div>
      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick={() => leave()}
          class="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
        >
          取消
        </button>
        <button
          type="submit"
          class="px-5 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          确认并提交审核
        </button>
      </div>
    </div>
  </form>
</div>
