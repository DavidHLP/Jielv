import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowLeft, LucideCircleExclamationPoint, LucideSave } from "@lucide/angular";

type ValidatedField = "contractTitle" | "totalAmount";

interface ContractForm {
  contractTitle: string;
  contractType: string;
  totalAmount: string;
  billingCycle: string;
  autoRenew: boolean;
}

@Component({
  selector: "app-form-page",
  standalone: true,
  imports: [LucideArrowLeft, LucideCircleExclamationPoint, LucideSave],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [":host { display: block; }"],
  template: `
    <div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
      <form (submit)="submit($event)" class="max-w-4xl mx-auto space-y-6">
        <!-- 一、表单页头 (FormHeader) -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <button
                type="button"
                (click)="leave('当前表单已有编辑内容，确定放弃保存离开吗？')"
                class="inline-flex items-center gap-1 hover:text-slate-800 transition"
              >
                <svg lucideArrowLeft class="w-3.5 h-3.5"></svg>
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
              (click)="leave()"
              class="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
            >
              取消
            </button>
            <button
              type="submit"
              class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              <svg lucideSave class="w-3.5 h-3.5"></svg>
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
              <label class="block">
                <span class="block text-xs font-medium text-slate-700 mb-1">
                  合同标题与编号说明 <span class="text-rose-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="如：2026年度智能工业设备云边协同定制研发框架协议"
                  #contractTitle
                  [value]="formData().contractTitle"
                  (input)="changeField('contractTitle', contractTitle.value)"
                  (blur)="validateField('contractTitle')"
                  class="w-full px-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition"
                  [class]="errors().contractTitle ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'"
                >
              </label>
              @if (errors().contractTitle; as error) {
                <p class="mt-1 text-xs text-rose-500 flex items-center gap-1">
                  <svg lucideCircleExclamationPoint class="w-3.5 h-3.5"></svg>
                  {{ error }}
                </p>
              }
            </div>

            <!-- 2-3个选项，使用 Radio 单选平铺，不用下拉框 -->
            <fieldset class="min-w-0">
              <legend class="block text-xs font-medium text-slate-700 mb-2">
                合同业务类型 <span class="text-rose-500">*</span>
              </legend>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                @for (type of contractTypes; track type.id) {
                  <label
                    class="cursor-pointer p-3.5 rounded-xl border transition flex flex-col gap-1"
                    [class]="formData().contractType === type.id
                      ? 'border-blue-500 bg-blue-50/20 ring-1 ring-blue-500'
                      : 'border-slate-200/80 hover:bg-slate-50/60'"
                  >
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-semibold text-slate-900">{{ type.title }}</span>
                      <input
                        type="radio"
                        name="contractType"
                        [checked]="formData().contractType === type.id"
                        (change)="changeField('contractType', type.id)"
                        class="text-blue-600 focus:ring-blue-500"
                      >
                    </div>
                    <span class="text-[11px] text-slate-500">{{ type.desc }}</span>
                  </label>
                }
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
              <label class="block">
                <span class="block text-xs font-medium text-slate-700 mb-1">
                  含税合同总金额 (人民币) <span class="text-rose-500">*</span>
                </span>
                <span class="relative block">
                  <span aria-hidden="true" class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                    ¥
                  </span>
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    #totalAmount
                    [value]="formData().totalAmount"
                    (input)="changeField('totalAmount', totalAmount.value)"
                    (blur)="validateField('totalAmount')"
                    class="w-full pl-7 pr-3 py-2 text-sm tabular-nums bg-white border rounded-lg focus:outline-none focus:ring-2 transition"
                    [class]="errors().totalAmount ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'"
                  >
                </span>
              </label>
              @if (errors().totalAmount; as error) {
                <p class="mt-1 text-xs text-rose-500 flex items-center gap-1">
                  <svg lucideCircleExclamationPoint class="w-3.5 h-3.5"></svg>
                  {{ error }}
                </p>
              }
            </div>

            <fieldset class="min-w-0">
              <legend class="block text-xs font-medium text-slate-700 mb-1">结算账期方式</legend>
              <div class="flex flex-wrap gap-x-4 gap-y-2">
                @for (cycle of billingCycles; track cycle.id) {
                  <label class="inline-flex cursor-pointer items-start gap-2 text-sm text-slate-700">
                    <input
                      type="radio"
                      name="billingCycle"
                      [value]="cycle.id"
                      [checked]="formData().billingCycle === cycle.id"
                      (change)="changeField('billingCycle', cycle.id)"
                      class="mt-1 shrink-0 accent-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                    <span>{{ cycle.label }}</span>
                  </label>
                }
              </div>
            </fieldset>
          </div>

          <!-- 随表单提交生效的复选框，禁止使用 Switch 开关 -->
          <div class="pt-2">
            <label class="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                #autoRenew
                [checked]="formData().autoRenew"
                (change)="changeField('autoRenew', autoRenew.checked)"
                class="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              >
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
            @if (isDirty()) {
              <span class="text-amber-600 font-medium flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                有尚未保存的变更
              </span>
            } @else {
              <span class="text-slate-400">所有字段已就绪</span>
            }
          </div>
          <div class="flex items-center gap-3">
            <button
              type="button"
              (click)="leave()"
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
  `,
})
export class FormPageTemplate {
  protected readonly formData = signal<ContractForm>({
    contractTitle: "",
    contractType: "sales",
    totalAmount: "",
    billingCycle: "monthly",
    autoRenew: false,
  });
  protected readonly isDirty = signal(false);
  protected readonly errors = signal<Partial<Record<ValidatedField, string>>>({});
  protected readonly contractTypes = [
    { id: "sales", title: "标准产品销售", desc: "标准化软硬件产品买卖" },
    { id: "service", title: "年度技术服务", desc: "SLA保障与运维驻场支持" },
    { id: "custom", title: "专项定制研发", desc: "特定场景定制工程交付" },
  ];
  protected readonly billingCycles = [
    { id: "monthly", label: "按月出账结算 (次月15日前汇款)" },
    { id: "quarterly", label: "按季度预付结算" },
    { id: "milestone", label: "按项目里程碑节点验收比例付款" },
    { id: "annual", label: "年度一次性结清" },
  ];

  protected changeField<Field extends keyof ContractForm>(field: Field, value: ContractForm[Field]): void {
    this.formData.update(data => ({ ...data, [field]: value }));
    this.isDirty.set(true);
    if (field === "contractTitle" || field === "totalAmount") {
      this.errors.update(errors => ({ ...errors, [field]: undefined }));
    }
  }

  protected validateField(field: ValidatedField): boolean {
    const { contractTitle, totalAmount } = this.formData();
    if (field === "contractTitle" && !contractTitle.trim()) {
      this.errors.update(errors => ({ ...errors, contractTitle: "合同名称不能为空" }));
      return false;
    }
    const amount = Number(totalAmount);
    if (field === "totalAmount" && (!Number.isFinite(amount) || amount <= 0)) {
      this.errors.update(errors => ({ ...errors, totalAmount: "请输入大于 0 的有效合同金额" }));
      return false;
    }
    return true;
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const titleValid = this.validateField("contractTitle");
    const amountValid = this.validateField("totalAmount");
    if (!titleValid || !amountValid) return;
    window.alert("合同协议已成功提交并进入法务初审流！");
    this.isDirty.set(false);
  }

  protected leave(confirmation = "确定放弃修改？"): void {
    if (this.isDirty() && !window.confirm(confirmation)) return;
    window.history.back();
  }
}
