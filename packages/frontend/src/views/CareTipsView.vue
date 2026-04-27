<template>
  <div class="care-tips-page">
    <div class="header">
      <div class="header-back" @click="router.back()">
        <Icon name="arrow_back" :size="24" />
      </div>
      <h1 class="header-title">美甲护理知识</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="intro-section">
        <div class="intro-card pop-card">
          <Icon name="info_circle" :size="36" color="var(--pop-yellow)" />
          <div class="intro-content">
            <h3 class="intro-title">延长美甲保持时间</h3>
            <p class="intro-desc">做好日常护理，让你的美甲保持更久、更美</p>
          </div>
        </div>
      </section>

      <section class="tips-section">
        <div 
          v-for="tip in careTips" 
          :key="tip.id"
          class="tip-item pop-card"
          :class="{ expanded: expandedTip === tip.id }"
          @click="toggleTip(tip.id)"
        >
          <div class="tip-header">
            <Icon :name="tip.icon" :size="24" :color="tip.color || 'var(--pop-gray)'" />
            <span class="tip-title">{{ tip.title }}</span>
            <Icon :name="expandedTip === tip.id ? 'chevron_down' : 'chevron_right'" :size="16" color="var(--pop-gray)" />
          </div>
          <div v-if="expandedTip === tip.id" class="tip-content">
            <p class="tip-text">{{ tip.content }}</p>
          </div>
        </div>
      </section>

      <section class="bonus-section">
        <div class="section-title-wrap">
          <Icon name="sparkles" :size="20" color="var(--pop-pink)" />
          <h3 class="pop-subtitle">额外小技巧</h3>
        </div>
        <div class="bonus-cards">
          <div class="bonus-card pop-card" style="background: var(--pop-yellow)">
            <Icon name="drop" :size="28" />
            <h4 class="bonus-title">使用指缘油</h4>
            <p class="bonus-desc">每天睡前涂抹指缘油，滋养甲床，让指甲更健康</p>
          </div>
          <div class="bonus-card pop-card" style="background: var(--pop-cyan)">
            <Icon name="shield" :size="28" />
            <h4 class="bonus-title">做家务戴手套</h4>
            <p class="bonus-desc">洗碗、洗衣服时戴上手套，避免美甲接触清洁剂</p>
          </div>
          <div class="bonus-card pop-card" style="background: var(--pop-green)">
            <Icon name="x_circle" :size="28" />
            <h4 class="bonus-title">不要抠美甲</h4>
            <p class="bonus-desc">强行抠掉美甲会损伤真甲，建议到店专业卸除</p>
          </div>
        </div>
      </section>

      <section class="reminder-section">
        <div class="reminder-card pop-card" style="background: linear-gradient(135deg, var(--pop-pink), var(--pop-purple))">
          <div class="reminder-content">
            <Icon name="shield" :size="36" color="var(--pop-white)" />
            <div class="reminder-text">
              <h3 class="reminder-title">7天质保保障</h3>
              <p class="reminder-desc">如出现美甲脱落、颜色不均等问题，可申请售后免费补做</p>
            </div>
          </div>
          <button class="pop-btn" @click="goToAfterSales">
            申请售后
          </button>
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

const careTips = ref<any[]>([
  {
    id: '1',
    title: '保持甲面干燥',
    icon: 'drop',
    color: 'var(--pop-blue)',
    content: '做完美甲后24小时内避免长时间接触水，做家务时建议戴手套。长时间浸泡在水中会使甲油胶和真甲之间产生缝隙，导致起翘脱落。',
  },
  {
    id: '2',
    title: '避免硬物碰撞',
    icon: 'nail',
    color: 'var(--pop-pink)',
    content: '不要用指甲去开易拉罐、抠硬物，这样会导致美甲脱落或断裂。美甲后的指甲虽然美观，但还是要注意保护，尽量避免指甲受力。',
  },
  {
    id: '3',
    title: '定期涂营养油',
    icon: 'sparkles',
    color: 'var(--pop-yellow)',
    content: '每天在指甲边缘涂抹指缘油，能够滋养甲床，延长美甲保持时间。指缘油可以软化角质，防止倒刺产生，同时也能让美甲边缘更美观。',
  },
  {
    id: '4',
    title: '正确卸除',
    icon: 'drop',
    color: 'var(--pop-cyan)',
    content: '不要自行抠掉美甲，建议到店或使用专业卸甲产品，避免损伤真甲。强行抠除会带走真甲表面的保护层，导致指甲变薄变脆。',
  },
  {
    id: '5',
    title: '注意防晒',
    icon: 'sun',
    color: 'var(--pop-orange)',
    content: '部分光疗胶在强光下可能会轻微变色，注意做好手部防晒。特别是浅色和透明色的美甲，长时间暴晒后可能会出现发黄的情况。',
  },
])

const expandedTip = ref<string | null>(null)

function toggleTip(id: string) {
  expandedTip.value = expandedTip.value === id ? null : id
}

function goToAfterSales() {
  router.push('/after-sales')
}
</script>

<style scoped>
.care-tips-page {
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

.intro-section {
  margin-bottom: 24px;
}

.intro-card {
  display: flex;
  gap: 16px;
  padding: 20px;
}

.intro-content {
  flex: 1;
}

.intro-title {
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 4px;
}

.intro-desc {
  font-size: 14px;
  color: #666;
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

.tips-section {
  margin-bottom: 24px;
}

.tip-item {
  margin-bottom: 12px;
  cursor: pointer;
  overflow: hidden;
}

.tip-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.tip-title {
  flex: 1;
  font-size: 16px;
  font-weight: 700;
}

.tip-item.expanded .tip-arrow {
  transform: rotate(180deg);
}

.tip-content {
  padding: 0 16px 16px 52px;
  border-top: 2px dashed var(--pop-gray);
}

.tip-text {
  font-size: 14px;
  line-height: 1.6;
  color: #333;
}

.bonus-section {
  margin-bottom: 24px;
}

.bonus-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.bonus-card {
  padding: 16px 12px;
  text-align: center;
}

.bonus-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 6px;
  margin-top: 8px;
}

.bonus-desc {
  font-size: 12px;
  line-height: 1.5;
  color: #333;
}

.reminder-section {
  margin-bottom: 24px;
}

.reminder-card {
  padding: 20px;
  color: var(--pop-white);
}

.reminder-content {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.reminder-text {
  flex: 1;
}

.reminder-title {
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 4px;
  text-shadow: 1px 1px 0 var(--pop-black);
}

.reminder-desc {
  font-size: 13px;
  opacity: 0.9;
}
</style>
