<script setup lang="ts">
import { reactive, ref } from "vue";
import { ArrowLeft, Save, CircleExclamationPoint } from "@lucide/vue";

const formData = reactive({
  contractTitle: "",
  contractType: "sales",
  totalAmount: "",
  billingCycle: "monthly",
  autoRenew: false,
});

type FormField = keyof typeof formData;

const isDirty = ref(false);
const errors = reactive<Partial<Record<FormField, string>>>({});

const contractTypes = [
  { id: "sales", title: "标准产品销售", desc: "标准化软硬件产品买卖" },
  { id: "service", title: "年度技术服务", desc: "SLA保障与运维驻场支持" },
  { id: "custom", title: "专项定制研发", desc: "特定场景定制工程交付" },
];

function handleFieldChange<Key extends FormField>(key: Key, value: (typeof formData)[Key]) {
  formData[key] = value;
  isDirty.value = true;
  delete errors[key];
}

function handleBlurValidate(key: "contractTitle" | "totalAmount") {
  if (key === "contractTitle" && !formData.contractTitle.trim()) {
    errors.contractTitle = "合同名称不能为空";
  }
  if (key === "totalAmount" && (!formData.totalAmount || Number(formData.totalAmount) <= 0)) {
    errors.totalAmount = "请输入大于 0 的有效合同金额";
  }
}

function handleSubmit() {
  if (!formData.contractTitle.trim() || !formData.totalAmount) {
    handleBlurValidate("contractTitle");
    handleBlurValidate("totalAmount");
    return;
  }
  window.alert("合同协议已成功提交并进入法务初审流！");
  isDirty.value = false;
}

function goBack(confirmation?: string) {
  if (isDirty.value && confirmation && !window.confirm(confirmation)) return;
  window.history.back();
}
</script>

<template>
  <div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
    <form @submit.prevent="handleSubmit" class="max-w-4xl mx-auto space-y-6">
      <!-- 一、表单页头 (FormHeader) -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <button
              type="button"
              @click="goBack('当前表单已有编辑内容，确定放弃保存离开吗？')"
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
            @click="goBack('确定放弃修改？')"
            class="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition shadow-sm"
          >
            取消
          </button>
          <button
            type="submit"
            class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-sm"
          >
            <Save class="w-3.5 h-3.5" />
            提交审核
          </button>
        </div>
      </div>

      <!-- 二、第一分组：基础条款 (Basic Information) -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm space-y-5">
        <div class="border-b border-slate-100 pb-3">
          <h2 class="text-sm font-semibold text-slate-900">主体与基础条款</h2>
          <p class="text-xs text-slate-400 mt-0.5">请确保合同名称与企业公章主体保持法律一致性</p>
        </div>

        <div class="space-y-4">
          <!-- Top-aligned 标签置顶 -->
          <div>
            <label class="block text-xs font-medium text-slate-700 mb-1">
              合同标题与编号说明 <span class="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="如：2026年度智能工业设备云边协同定制研发框架协议"
              :value="formData.contractTitle"
              @input="handleFieldChange('contractTitle', ($event.target as HTMLInputElement).value)"
              @blur="handleBlurValidate('contractTitle')"
              class="w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition"
              :class="errors.contractTitle
                ? 'border-rose-400 focus:ring-rose-200'
                : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'"
            />
            <p v-if="errors.contractTitle" class="mt-1 text-xs text-rose-500 flex items-center gap-1">
              <CircleExclamationPoint class="w-3.5 h-3.5" />
              {{ errors.contractTitle }}
            </p>
          </div>

          <!-- 2-3个选项，使用 Radio 单选平铺，不用下拉框 -->
          <div>
            <label class="block text-xs font-medium text-slate-700 mb-2">
              合同业务类型 <span class="text-rose-500">*</span>
            </label>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label
                v-for="type in contractTypes"
                :key="type.id"
                @click="handleFieldChange('contractType', type.id)"
                class="cursor-pointer p-3.5 rounded-xl border transition flex flex-col gap-1"
                :class="formData.contractType === type.id
                  ? 'border-blue-500 bg-blue-50/20 ring-1 ring-blue-500'
                  : 'border-slate-200/80 hover:bg-slate-50/60'"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-slate-900">{{ type.title }}</span>
                  <input
                    type="radio"
                    name="contractType"
                    :checked="formData.contractType === type.id"
                    @change="handleFieldChange('contractType', type.id)"
                    class="text-blue-600 focus:ring-blue-500"
                  />
                </div>
                <span class="text-[11px] text-slate-500">{{ type.desc }}</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- 三、第二分组：款项与账期 (Billing & Revenue) -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm space-y-5">
        <div class="border-b border-slate-100 pb-3">
          <h2 class="text-sm font-semibold text-slate-900">金额与结算约定</h2>
          <p class="text-xs text-slate-400 mt-0.5">请与对公银行开票与打款账户信息核对一致</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-700 mb-1">
              含税合同总金额 (人民币) <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                ¥
              </span>
              <input
                type="number"
                placeholder="0.00"
                :value="formData.totalAmount"
                @input="handleFieldChange('totalAmount', ($event.target as HTMLInputElement).value)"
                @blur="handleBlurValidate('totalAmount')"
                class="w-full pl-7 pr-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition"
                :class="errors.totalAmount
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'"
              />
            </div>
            <p v-if="errors.totalAmount" class="mt-1 text-xs text-rose-500 flex items-center gap-1">
              <CircleExclamationPoint class="w-3.5 h-3.5" />
              {{ errors.totalAmount }}
            </p>
          </div>

          <!-- 下拉选择器 (Select) -->
          <div>
            <label class="block text-xs font-medium text-slate-700 mb-1">结算账期方式</label>
            <select
              :value="formData.billingCycle"
              @change="handleFieldChange('billingCycle', ($event.target as HTMLSelectElement).value)"
              class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="monthly">按月出账结算 (次月15日前汇款)</option>
              <option value="quarterly">按季度预付结算</option>
              <option value="milestone">按项目里程碑节点验收比例付款</option>
              <option value="annual">年度一次性结清</option>
            </select>
          </div>
        </div>

        <!-- 随表单提交生效的复选框，禁止使用 Switch 开关 -->
        <div class="pt-2">
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              :checked="formData.autoRenew"
              @change="handleFieldChange('autoRenew', ($event.target as HTMLInputElement).checked)"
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
      <div class="py-4 px-6 bg-white border border-slate-200/70 rounded-2xl shadow-sm flex items-center justify-between">
        <div class="text-xs text-slate-500">
          <span v-if="isDirty" class="text-amber-600 font-medium flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500" />
            有尚未保存的变更
          </span>
          <span v-else class="text-slate-400">所有字段已就绪</span>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            @click="goBack()"
            class="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            取消
          </button>
          <button
            type="submit"
            class="px-5 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-sm"
          >
            确认并提交审核
          </button>
        </div>
      </div>
    </form>
  </div>
</template>
