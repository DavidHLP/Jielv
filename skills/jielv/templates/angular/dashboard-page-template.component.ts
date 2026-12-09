import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideActivity,
  LucideArrowUpRight,
  LucideChevronRight,
  LucideClock,
  LucideCreditCard,
  LucideDynamicIcon,
  LucideSparkles,
  LucideTrendingDown,
  LucideTrendingUp,
  LucideUsers,
} from "@lucide/angular";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  imports: [
    LucideArrowUpRight,
    LucideChevronRight,
    LucideDynamicIcon,
    LucideSparkles,
    LucideTrendingDown,
    LucideTrendingUp,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [":host { display: block; }"],
  template: `
    <div class="min-h-screen bg-slate-50/60 text-slate-900 p-6">
      <div class="max-w-7xl mx-auto space-y-6">
        <!-- 一、问候与今日概览 -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/70 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <h1 class="text-xl font-bold tracking-tight text-slate-900">早安，Jielv</h1>
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200/60">
                <svg lucideSparkles class="w-3 h-3 text-blue-500"></svg>
                业务系统已运行 99.98%
              </span>
            </div>
            <p class="text-xs text-slate-500">
              今日共有 <strong class="text-slate-800">4 项</strong> 待审核合同与 <strong class="text-slate-800">2 项</strong> 预警工单需要您处理。
            </p>
          </div>
          <div class="flex items-center gap-2.5">
            <button class="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition">
              查看待办列表
            </button>
            <button class="px-4 py-2 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
              创建业务工单
            </button>
          </div>
        </div>

        <!-- 二、核心 KPI 指标卡 -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (metric of metrics; track metric.title) {
            @let isImprovement = metric.lowerIsBetter ? metric.trend < 0 : metric.trend > 0;
            <div class="bg-white p-5 rounded-2xl border border-slate-200/70">
              <div class="flex items-center justify-between">
                <span class="text-xs font-medium text-slate-500">{{ metric.title }}</span>
                <div class="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600">
                  <svg [lucideIcon]="metric.icon" class="w-4 h-4"></svg>
                </div>
              </div>
              <div class="mt-3 flex flex-wrap items-baseline justify-between gap-x-2">
                <h3 class="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">{{ metric.value }}</h3>
                <span
                  class="inline-flex items-center text-xs font-semibold tabular-nums"
                  [class]="metric.trend === 0 ? 'text-slate-600' : isImprovement ? 'text-emerald-700' : 'text-rose-700'"
                >
                  @if (metric.trend > 0) {
                    <svg lucideTrendingUp aria-hidden="true" class="w-3.5 h-3.5 mr-0.5"></svg>
                  } @else if (metric.trend < 0) {
                    <svg lucideTrendingDown aria-hidden="true" class="w-3.5 h-3.5 mr-0.5"></svg>
                  }
                  {{ metric.trend > 0 ? '+' : '' }}{{ metric.trend }}%
                  <span class="ml-1">{{ metric.trend === 0 ? '持平' : isImprovement ? '改善' : '恶化' }}</span>
                </span>
              </div>
              <p class="text-[11px] text-slate-400 mt-1 tabular-nums">{{ metric.timeRange }}</p>
            </div>
          }
        </div>

        <!-- 三、趋势图表与快捷入口 -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-sm font-semibold text-slate-900">近 6 个月业务流转与营收趋势</h2>
                <p class="text-xs text-slate-400 mt-0.5">单位：万元人民币 (以开票结算入账为准)</p>
              </div>
              <select class="text-xs border border-slate-200 rounded-md px-2 py-1 text-slate-600 bg-white">
                <option>2026 年度</option>
                <option>2025 年度</option>
              </select>
            </div>
            <div class="pt-6 pb-6">
              <div class="h-48 flex justify-between gap-3 px-2 border-b border-slate-100">
                @for (item of revenue; track item.month) {
                  <div class="relative flex h-full flex-1 items-end justify-center group">
                    <div
                      class="relative w-full max-w-[42px] bg-blue-500 rounded-t-lg group-hover:bg-blue-600 transition-colors"
                      [style.height.%]="item.value"
                    >
                      <span class="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 text-[10px] font-semibold text-slate-600 tabular-nums opacity-0 group-hover:opacity-100 transition-opacity">
                        {{ item.value }}w
                      </span>
                    </div>
                    <span class="absolute top-full mt-1 whitespace-nowrap text-xs text-slate-500">{{ item.month }}</span>
                  </div>
                }
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
            <h2 class="text-sm font-semibold text-slate-900">高频业务直通</h2>
            <div class="grid grid-cols-2 gap-3 pt-1">
              @for (action of shortcuts; track action.title) {
                <button class="p-3 rounded-xl border border-slate-200/80 hover:border-blue-400 hover:bg-blue-50/20 text-left transition group">
                  <p class="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition">{{ action.title }}</p>
                  <span class="text-[10px] text-slate-400 mt-0.5 block">{{ action.description }}</span>
                </button>
              }
            </div>
            <div class="pt-3 border-t border-slate-100">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                <div>
                  <span class="text-xs font-medium text-slate-800">服务集群监控</span>
                  <p class="text-[11px] text-emerald-600 mt-0.5">● 5 个节点全量健康响应</p>
                </div>
                <svg lucideArrowUpRight class="w-4 h-4 text-slate-400"></svg>
              </div>
            </div>
          </div>
        </div>

        <!-- 四、底部动态列表 -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-semibold text-slate-900">最新系统审计流水</h2>
            <button class="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-0.5">
              查看全部流水
              <svg lucideChevronRight class="w-3.5 h-3.5"></svg>
            </button>
          </div>
          <div class="divide-y divide-slate-100 text-xs">
            @for (row of activity; track row.entity) {
              <div class="py-3 flex items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span class="font-semibold text-slate-800">{{ row.entity }}</span>
                  <span class="text-slate-500 tabular-nums">{{ row.action }}</span>
                </div>
                <span class="text-slate-400 whitespace-nowrap tabular-nums">{{ row.time }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class DashboardPageTemplate {
  protected readonly metrics = [
    { title: "本月累计营收", value: "¥ 1,428,900", trend: 14.8, lowerIsBetter: false, timeRange: "较上月同一周期 (+¥18.2w)", icon: LucideCreditCard },
    { title: "活跃企业客户", value: "1,248 家", trend: 8.2, lowerIsBetter: false, timeRange: "近30天内有登录协同", icon: LucideUsers },
    { title: "待交付履约单", value: "38 笔", trend: -4.5, lowerIsBetter: true, timeRange: "交付准时率 98.2%（待交付越少越好）", icon: LucideActivity },
    { title: "平均流转耗时", value: "4.2 小时", trend: -12, lowerIsBetter: true, timeRange: "流程提效明显 (越低越好)", icon: LucideClock },
  ];

  protected readonly revenue = [
    { month: "5月", value: 65 },
    { month: "6月", value: 82 },
    { month: "7月", value: 54 },
    { month: "8月", value: 95 },
    { month: "9月", value: 78 },
    { month: "10月", value: 88 },
  ];

  protected readonly shortcuts = [
    { title: "新建客户合同", description: "电子签章流转" },
    { title: "开具对公发票", description: "税务自动开具" },
    { title: "企业准入认证", description: "资质三要素核验" },
    { title: "数据对账报表", description: "财务月结导出" },
  ];

  protected readonly activity = [
    {
      entity: "未来智造科技有限公司",
      action: "由 王立峰 发起了 2026 年度续约商务协议，等待法务审核",
      time: "10 分钟前",
    },
    {
      entity: "云海大数据计算中心",
      action: "完成发票开具申请，金额 ¥89,000.00，税务系统已同步回传",
      time: "32 分钟前",
    },
    {
      entity: "量子跃迁网络科技",
      action: "新增管理员账号「张琳」，已自动完成企业微信权限绑定",
      time: "1 小时前",
    },
  ];
}
