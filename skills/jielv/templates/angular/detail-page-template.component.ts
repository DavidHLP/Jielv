import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import {
  LucideArrowLeft,
  LucideBuildingComplex,
  LucideClock,
  LucideFileText,
  LucidePenLine,
  LucideSend,
} from "@lucide/angular";

@Component({
  selector: "app-detail-page",
  standalone: true,
  imports: [LucideArrowLeft, LucideBuildingComplex, LucideClock, LucideFileText, LucidePenLine, LucideSend],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [":host { display: block; }"],
  template: `
    <div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
      <div class="max-w-6xl mx-auto space-y-6">
        <!-- 一、详情页头部 (DetailHeader) -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
          <div class="flex items-center gap-2 text-xs text-slate-500">
            <button class="inline-flex items-center gap-1 hover:text-slate-800 transition">
              <svg lucideArrowLeft class="w-3.5 h-3.5"></svg>
              返回客户列表
            </button>
            <span>/</span>
            <span>客户详情</span>
            <span>/</span>
            <span class="font-mono text-slate-700">CUST-8021</span>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <svg lucideBuildingComplex class="w-6 h-6"></svg>
              </div>
              <div>
                <div class="flex items-center gap-2.5">
                  <h1 class="text-xl font-bold tracking-tight text-slate-900">未来智造科技有限公司</h1>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                    正常合作中
                  </span>
                </div>
                <p class="text-xs text-slate-500 mt-1">
                  企业社会统一信用代码：91330100MA28XXXXXX · 战略大客户
                </p>
              </div>
            </div>

            <!-- 操作栏：主操作唯一 -->
            <div class="flex items-center gap-2.5">
              <button class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition">
                <svg lucidePenLine class="w-3.5 h-3.5 text-slate-500"></svg>
                编辑资料
              </button>
              <button class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
                <svg lucideSend class="w-3.5 h-3.5"></svg>
                发起新合同
              </button>
            </div>
          </div>
        </div>

        <!-- 二、核心关键指标快照 (Key Metrics Snapshot) -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          @for (metric of metrics; track metric.label) {
            <div class="bg-white p-4 rounded-xl border border-slate-200/70 space-y-1">
              <span class="text-xs text-slate-500">{{ metric.label }}</span>
              <p class="text-lg font-semibold tabular-nums text-slate-900">{{ metric.value }}</p>
              <span class="text-xs text-slate-400 tabular-nums">{{ metric.sub }}</span>
            </div>
          }
        </div>

        <!-- 三、标签页辅助导航 (Tabs) -->
        <div class="border-b border-slate-200 flex gap-6 text-sm">
          @for (tab of tabs; track tab.id) {
            <button
              (click)="activeTab.set(tab.id)"
              class="pb-3 font-medium transition border-b-2 -mb-px"
              [class]="activeTab() === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'"
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <!-- 四、标签页内容区 -->
        @if (activeTab() === 'overview') {
          <div class="space-y-6">
            <!-- 描述列表 (DescriptionGrid) -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
              <h2 class="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <svg lucideFileText class="w-4 h-4 text-blue-600"></svg>
                企业登记信息
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 text-xs pt-2">
                <div>
                  <span class="text-slate-500 block mb-1">法定代表人</span>
                  <span class="font-medium text-slate-900">张建国</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">注册资本</span>
                  <span class="font-medium text-slate-900 tabular-nums">5000 万人民币</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">成立日期</span>
                  <span class="font-medium text-slate-900 tabular-nums">2018年04月12日</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">所属行业</span>
                  <span class="font-medium text-slate-900">智能装备与工业互联网</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">办公地址</span>
                  <span class="font-medium text-slate-900">杭州市滨江区科技大道 88 号未来大厦 16 层</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">发票开票抬头</span>
                  <span class="font-medium text-slate-900">未来智造科技有限公司</span>
                </div>
              </div>
            </div>

            <!-- 结算与银行信息卡片 -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
              <h2 class="text-sm font-semibold text-slate-900">结算与开户银行</h2>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-y-4 gap-x-6 text-xs pt-2">
                <div>
                  <span class="text-slate-500 block mb-1">开户银行</span>
                  <span class="font-medium text-slate-900">中国工商银行杭州高新支行</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">银行账号</span>
                  <span class="font-mono font-medium text-slate-900">1202 0262 1920 **** 821</span>
                </div>
                <div>
                  <span class="text-slate-500 block mb-1">账期结算方式</span>
                  <span class="font-medium text-slate-900 tabular-nums">月结 45 天 (按实出账)</span>
                </div>
              </div>
            </div>
          </div>
        }

        <!-- 审计日志时间线 Tab -->
        @if (activeTab() === 'logs') {
          <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-6">
            <h2 class="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <svg lucideClock class="w-4 h-4 text-blue-600"></svg>
              流转与审批时间线
            </h2>
            <div class="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              @for (log of logs; track log.time) {
                <div class="relative">
                  <div class="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-600 border-2 border-white ring-2 ring-blue-100"></div>
                  <p class="text-xs font-medium text-slate-900">{{ log.title }}</p>
                  <div class="text-[11px] text-slate-400 mt-0.5 flex gap-2">
                    <span class="tabular-nums">{{ log.time }}</span>
                    <span>·</span>
                    <span>操作人：{{ log.user }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        @if (activeTab() === 'contracts') {
          <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
            <h2 class="text-sm font-semibold text-slate-900">关联签约合同</h2>
            <ul class="list-disc space-y-2 pl-5 text-xs text-slate-700">
              @for (contract of contracts; track contract) {
                <li>{{ contract }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
})
export class DetailPageTemplate {
  protected readonly activeTab = signal<"overview" | "logs" | "contracts">("overview");
  protected readonly contracts = [
    "2026 年度服务续约框架协议",
    "智能装备采购合同",
    "工业互联网平台运维合同",
  ];
  protected readonly tabs = [
    { id: "overview", label: "基础信息与档案" },
    { id: "logs", label: "流转记录与审计日志" },
    { id: "contracts", label: `关联签约合同 (${this.contracts.length})` },
  ] as const;

  protected readonly metrics = [
    { label: "累计签约金额", value: "¥ 4,820,000", sub: "同比增长 18.2%" },
    { label: "有效执行中合同", value: "3 份", sub: "1份即将到期" },
    { label: "企业信用评分", value: "98.5 分", sub: "极高信用级别" },
    { label: "专属客户经理", value: "王立峰", sub: "华东大区大客户部" },
  ];

  protected readonly logs = [
    { title: "客户评级上调为「战略大客户」", time: "2026-10-24 10:12", user: "李明 (风控总监)" },
    { title: "完成 2026 年度服务续约框架协议签署", time: "2026-09-18 16:45", user: "王立峰 (客户经理)" },
    { title: "开票信息及银行账号变更审批通过", time: "2026-06-02 09:30", user: "财务审核组" },
    { title: "企业主体通过首次资质准入认证", time: "2024-05-10 14:00", user: "系统自动" },
  ];
}
