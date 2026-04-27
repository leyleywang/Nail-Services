<template>
  <div class="after-sales-page">
    <div class="header">
      <div class="header-back" @click="router.back()">
        <Icon name="arrow_back" :size="24" />
      </div>
      <h1 class="header-title">售后保障</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="guarantee-info-section">
        <div class="guarantee-card pop-card">
          <div class="guarantee-header">
            <Icon name="shield" :size="40" color="var(--pop-pink)" />
            <div class="guarantee-text">
              <h3 class="guarantee-title">7天质保服务</h3>
              <p class="guarantee-desc">美甲完成后7天内，如有质量问题可免费补做</p>
            </div>
          </div>
          <div class="guarantee-issues">
            <div 
              v-for="issue in guaranteeInfo?.coveredIssues" 
              :key="issue.type"
              class="issue-item"
            >
              <Icon name="check" :size="14" color="var(--pop-green)" />
              <span class="issue-name">{{ issue.name }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="process-section">
        <div class="section-title-wrap">
          <Icon name="clipboard" :size="20" color="var(--pop-blue)" />
          <h3 class="pop-subtitle">售后流程</h3>
        </div>
        <div class="process-steps">
          <div 
            v-for="step in guaranteeInfo?.warrantyProcess" 
            :key="step.step"
            class="step-item pop-card"
          >
            <div class="step-number">{{ step.step }}</div>
            <div class="step-content">
              <h4 class="step-title">{{ step.title }}</h4>
              <p class="step-desc">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="history-section">
        <div class="section-header">
          <div class="section-title-wrap">
            <Icon name="package" :size="20" color="var(--pop-gray)" />
            <h3 class="pop-subtitle">我的售后记录</h3>
          </div>
          <button class="pop-btn pop-btn-primary" @click="goToCreate">
            申请售后
          </button>
        </div>

        <div class="after-sales-list">
          <div 
            v-for="item in afterSalesList" 
            :key="item.id"
            class="after-sales-item pop-card"
          >
            <div class="item-header">
              <span class="item-status" :class="item.status">
                {{ getStatusLabel(item.status) }}
              </span>
              <span class="item-date">{{ item.createdAt }}</span>
            </div>
            <div class="item-content">
              <div class="item-type">
                <span class="label">问题类型:</span>
                <span class="value">{{ getTypeLabel(item.type) }}</span>
              </div>
              <div class="item-desc">
                <span class="label">问题描述:</span>
                <span class="value">{{ item.description || '无' }}</span>
              </div>
              <div v-if="item.appointmentDate" class="item-appointment">
                <span class="label">补做时间:</span>
                <span class="value">{{ item.appointmentDate }} {{ item.appointmentTime || '' }}</span>
              </div>
            </div>
          </div>
        </div>

        <div v-if="afterSalesList.length === 0" class="empty-state">
          <Icon name="package" :size="36" color="var(--pop-gray)" />
          <p class="empty-text">暂无售后记录</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'

const router = useRouter()

const guaranteeInfo = ref<any>({
  coveredIssues: [
    { type: 'peeling', name: '美甲脱落' },
    { type: 'uneven_color', name: '颜色不均' },
    { type: 'broken', name: '美甲断裂' },
    { type: 'other', name: '其他问题' },
  ],
  warrantyProcess: [
    { step: 1, title: '提交申请', description: '在7天内提交售后申请，上传问题照片' },
    { step: 2, title: '审核确认', description: '美甲师确认问题，安排补做时间' },
    { step: 3, title: '上门补做', description: '美甲师免费上门重新做美甲' },
    { step: 4, title: '完成服务', description: '补做完成，7天质保重新计算' },
  ],
})

const afterSalesList = ref<any[]>([
  {
    id: 'as1',
    type: 'peeling',
    description: '左手无名指美甲边缘脱落',
    status: 'completed',
    createdAt: '2026-04-20',
    appointmentDate: '2026-04-21',
    appointmentTime: '14:00',
  },
])

function getStatusLabel(status: string) {
  const map: Record<string, string> = {
    pending: '待处理',
    confirmed: '已确认',
    in_progress: '处理中',
    completed: '已完成',
    cancelled: '已取消',
  }
  return map[status] || status
}

function getTypeLabel(type: string) {
  const map: Record<string, string> = {
    peeling: '美甲脱落',
    uneven_color: '颜色不均',
    broken: '美甲断裂',
    other: '其他问题',
  }
  return map[type] || type
}

function goToCreate() {
  router.push('/after-sales/create')
}
</script>

<style scoped>
.after-sales-page {
  padding-bottom: 20px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: var(--pop-white);
  border-bottom: 4px solid var(--pop-black);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-back {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 3px solid var(--pop-black);
  border-radius: 12px;
  background: var(--pop-yellow);
}

.header-title {
  font-size: 18px;
  font-weight: 900;
  margin: 0;
}

.guarantee-info-section {
  margin-bottom: 24px;
}

.guarantee-card {
  padding: 20px;
  background: linear-gradient(135deg, var(--pop-yellow), var(--pop-white));
}

.guarantee-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.guarantee-text {
  flex: 1;
}

.guarantee-title {
  font-size: 20px;
  font-weight: 900;
  margin-bottom: 4px;
}

.guarantee-desc {
  font-size: 14px;
  color: #666;
}

.guarantee-issues {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.issue-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: var(--pop-white);
  border: 2px solid var(--pop-black);
  border-radius: 16px;
  font-size: 13px;
  font-weight: 600;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.pop-subtitle {
  font-size: 16px;
  font-weight: 900;
  margin: 0;
}

.process-section {
  margin-bottom: 24px;
}

.process-steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-item {
  display: flex;
  gap: 16px;
  padding: 16px;
}

.step-number {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--pop-pink);
  color: var(--pop-white);
  border: 3px solid var(--pop-black);
  border-radius: 50%;
  font-size: 18px;
  font-weight: 900;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
}

.step-desc {
  font-size: 13px;
  color: #666;
}

.history-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.after-sales-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.after-sales-item {
  padding: 16px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 2px dashed var(--pop-gray);
}

.item-status {
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 700;
  border: 2px solid var(--pop-black);
  border-radius: 12px;
}

.item-status.pending {
  background: var(--pop-yellow);
}

.item-status.confirmed {
  background: var(--pop-blue);
  color: var(--pop-white);
}

.item-status.in_progress {
  background: var(--pop-cyan);
  color: var(--pop-white);
}

.item-status.completed {
  background: var(--pop-green);
  color: var(--pop-white);
}

.item-status.cancelled {
  background: var(--pop-gray);
  color: #666;
}

.item-date {
  font-size: 12px;
  color: #999;
}

.item-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-type,
.item-desc,
.item-appointment {
  display: flex;
  gap: 8px;
  font-size: 14px;
}

.item-content .label {
  font-weight: 600;
  min-width: 70px;
}

.item-content .value {
  flex: 1;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
  gap: 12px;
}

.empty-text {
  font-size: 15px;
  color: #666;
  margin: 12px 0 0 0;
  font-weight: 600;
}
</style>
