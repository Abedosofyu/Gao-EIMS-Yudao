<template>
  <div class="overview-page">
    <el-card shadow="never" class="hero-card">
      <div class="hero-content">
        <div>
          <div class="hero-eyebrow">高氏集团运营中枢</div>
          <h1>子系统信息概览</h1>
          <p>
            汇总生产制造、仓储物流、经营管理、客户服务与智能能力运行状态，帮助管理团队快速掌握关键业务健康度。
          </p>
          <div class="hero-actions">
            <el-button type="primary" @click="handleShortcutClick('/mes/home')">查看生产系统</el-button>
            <el-button @click="handleShortcutClick('/wms/home')">查看仓储系统</el-button>
          </div>
        </div>
        <div class="hero-panel">
          <div class="panel-title">今日运行状态</div>
          <div class="panel-score">98.6%</div>
          <div class="panel-desc">核心子系统在线率</div>
          <el-progress :percentage="98.6" :stroke-width="10" :show-text="false" />
        </div>
      </div>
    </el-card>

    <el-row :gutter="16" class="mt-16px">
      <el-col v-for="item in metrics" :key="item.label" :xl="6" :lg="6" :md="12" :sm="12" :xs="24" class="mb-16px">
        <el-card shadow="never" class="metric-card">
          <div class="metric-icon" :style="{ background: item.bg, color: item.color }">
            <Icon :icon="item.icon" :size="24" />
          </div>
          <div class="metric-body">
            <span>{{ item.label }}</span>
            <strong>{{ item.value }}</strong>
            <em>{{ item.trend }}</em>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <el-col :xl="16" :lg="16" :md="24" :sm="24" :xs="24" class="mb-16px">
        <el-card shadow="never" class="section-card">
          <template #header>
            <div class="section-header">
              <span>子系统运行矩阵</span>
              <el-tag type="success" effect="light">实时监控</el-tag>
            </div>
          </template>
          <el-row :gutter="12">
            <el-col v-for="system in systems" :key="system.name" :xl="8" :lg="8" :md="12" :sm="12" :xs="24" class="mb-12px">
              <div class="system-card" @click="handleShortcutClick(system.url)">
                <div class="system-top">
                  <div class="system-icon" :style="{ color: system.color, background: system.bg }">
                    <Icon :icon="system.icon" :size="24" />
                  </div>
                  <el-tag :type="system.statusType" effect="light">{{ system.status }}</el-tag>
                </div>
                <h3>{{ system.name }}</h3>
                <p>{{ system.desc }}</p>
                <div class="system-kpis">
                  <span>{{ system.primaryLabel }}<b>{{ system.primaryValue }}</b></span>
                  <span>{{ system.secondaryLabel }}<b>{{ system.secondaryValue }}</b></span>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <el-col :xl="8" :lg="8" :md="24" :sm="24" :xs="24" class="mb-16px">
        <el-card shadow="never" class="section-card">
          <template #header>
            <div class="section-header">
              <span>运营提醒</span>
              <el-tag type="warning" effect="light">{{ alerts.length }} 项</el-tag>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item v-for="alert in alerts" :key="alert.title" :type="alert.type" :timestamp="alert.time">
              <div class="alert-title">{{ alert.title }}</div>
              <div class="alert-desc">{{ alert.desc }}</div>
            </el-timeline-item>
          </el-timeline>
        </el-card>

        <el-card shadow="never" class="section-card mt-16px">
          <template #header>
            <div class="section-header">
              <span>快速入口</span>
            </div>
          </template>
          <div class="quick-grid">
            <button v-for="item in shortcuts" :key="item.name" type="button" @click="handleShortcutClick(item.url)">
              <Icon :icon="item.icon" :size="20" />
              <span>{{ item.name }}</span>
            </button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

defineOptions({ name: 'Index' })

const router = useRouter()

const metrics = [
  { label: '在线子系统', value: '12 / 12', trend: '全部在线', icon: 'ep:monitor', color: '#2563eb', bg: '#dbeafe' },
  { label: '生产工单', value: '286', trend: '今日执行中', icon: 'ep:operation', color: '#16a34a', bg: '#dcfce7' },
  { label: '库存预警', value: '18', trend: '需关注', icon: 'ep:warning', color: '#d97706', bg: '#fef3c7' },
  { label: '待办事项', value: '42', trend: '跨部门协同', icon: 'ep:checked', color: '#7c3aed', bg: '#ede9fe' }
]

const systems = [
  {
    name: 'MES 制造执行',
    desc: '覆盖工单、报工、质检、设备与排产流程。',
    icon: 'ep:cpu',
    color: '#2563eb',
    bg: '#eff6ff',
    status: '运行正常',
    statusType: 'success' as const,
    primaryLabel: '工单 ',
    primaryValue: '128',
    secondaryLabel: '良率 ',
    secondaryValue: '99.2%',
    url: '/mes/home'
  },
  {
    name: 'WMS 仓储管理',
    desc: '跟踪入库、出库、移库、盘点和库存流水。',
    icon: 'ep:box',
    color: '#0891b2',
    bg: '#ecfeff',
    status: '运行正常',
    statusType: 'success' as const,
    primaryLabel: '库存 ',
    primaryValue: '8,426',
    secondaryLabel: '预警 ',
    secondaryValue: '18',
    url: '/wms/home'
  },
  {
    name: 'ERP 经营管理',
    desc: '集成采购、销售、财务与库存经营数据。',
    icon: 'ep:data-analysis',
    color: '#16a34a',
    bg: '#f0fdf4',
    status: '运行正常',
    statusType: 'success' as const,
    primaryLabel: '销售 ',
    primaryValue: '326万',
    secondaryLabel: '采购 ',
    secondaryValue: '214万',
    url: '/erp/home'
  },
  {
    name: 'AI 智能助手',
    desc: '支持知识库问答、写作、绘图和业务辅助分析。',
    icon: 'tabler:ai',
    color: '#9333ea',
    bg: '#faf5ff',
    status: '运行正常',
    statusType: 'success' as const,
    primaryLabel: '会话 ',
    primaryValue: '538',
    secondaryLabel: '知识库 ',
    secondaryValue: '24',
    url: '/ai/chat'
  }
]

const alerts = [
  { title: '仓储库存预警', desc: '18 个物料低于安全库存，请安排补货。', time: '09:20', type: 'warning' as const },
  { title: '生产排产同步完成', desc: '今日 128 张工单已同步至 MES 执行队列。', time: '10:10', type: 'success' as const },
  { title: '经营数据待复核', desc: 'ERP 存在 7 份单据等待财务复核。', time: '11:05', type: 'primary' as const }
]

const shortcuts = [
  { name: '生产工单', icon: 'ep:document', url: '/mes/pro/workorder' },
  { name: '库存现有量', icon: 'ep:box', url: '/wms/inventory' },
  { name: '销售订单', icon: 'ep:sell', url: '/erp/sale/order' },
  { name: 'AI 对话', icon: 'tabler:ai', url: '/ai/chat' }
]

const handleShortcutClick = (url: string) => {
  router.push(url)
}
</script>

<style scoped lang="scss">
.overview-page {
  min-height: 100%;
}

.hero-card {
  overflow: hidden;
  border: 0;
  background:
    radial-gradient(circle at 12% 18%, rgba(59, 130, 246, 0.22), transparent 28%),
    linear-gradient(135deg, #0f172a 0%, #1e3a8a 48%, #0f766e 100%);
  color: #fff;
}

.hero-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: center;
}

.hero-eyebrow {
  margin-bottom: 12px;
  color: #bfdbfe;
  font-size: 13px;
  letter-spacing: 0.16em;
}

.hero-card h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
}

.hero-card p {
  max-width: 760px;
  margin: 14px 0 0;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.8;
}

.hero-actions {
  margin-top: 22px;
}

.hero-panel {
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.14);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.28);
  backdrop-filter: blur(12px);
}

.panel-title,
.panel-desc {
  color: rgba(255, 255, 255, 0.72);
}

.panel-score {
  margin: 12px 0 4px;
  font-size: 40px;
  font-weight: 800;
}

.metric-card {
  border: 0;
}

.metric-card :deep(.el-card__body) {
  display: flex;
  gap: 14px;
  align-items: center;
}

.metric-icon,
.system-icon {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.metric-icon {
  width: 52px;
  height: 52px;
}

.metric-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-body span,
.metric-body em,
.system-card p,
.alert-desc {
  color: var(--el-text-color-secondary);
}

.metric-body strong {
  color: var(--el-text-color-primary);
  font-size: 24px;
}

.metric-body em {
  font-style: normal;
  font-size: 12px;
}

.section-card {
  border: 0;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
}

.system-card {
  height: 100%;
  padding: 18px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 18px;
  background: var(--el-bg-color);
  cursor: pointer;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

.system-card:hover {
  border-color: var(--el-color-primary-light-5);
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08);
  transform: translateY(-3px);
}

.system-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.system-icon {
  width: 46px;
  height: 46px;
}

.system-card h3 {
  margin: 16px 0 8px;
  font-size: 17px;
}

.system-card p {
  min-height: 42px;
  margin: 0;
  line-height: 1.6;
}

.system-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 16px;
}

.system-kpis span {
  padding: 10px;
  border-radius: 12px;
  background: var(--el-fill-color-lighter);
  color: var(--el-text-color-secondary);
  font-size: 12px;
}

.system-kpis b {
  display: block;
  margin-top: 4px;
  color: var(--el-text-color-primary);
  font-size: 16px;
}

.alert-title {
  color: var(--el-text-color-primary);
  font-weight: 600;
}

.alert-desc {
  margin-top: 6px;
  line-height: 1.6;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.quick-grid button {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 12px;
  background: var(--el-fill-color-blank);
  color: var(--el-text-color-regular);
  cursor: pointer;
  transition: all 0.16s ease;
}

.quick-grid button:hover {
  border-color: var(--el-color-primary-light-5);
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
  }

  .hero-card h1 {
    font-size: 26px;
  }

  .hero-panel {
    padding: 18px;
  }

  .quick-grid {
    grid-template-columns: 1fr;
  }
}
</style>
