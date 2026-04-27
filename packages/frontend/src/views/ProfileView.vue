<template>
  <div class="profile-page">
    <div class="profile-header">
      <div class="header-decoration">
        <span class="deco-stripe" style="background: var(--pop-pink)"></span>
        <span class="deco-stripe" style="background: var(--pop-yellow)"></span>
        <span class="deco-stripe" style="background: var(--pop-blue)"></span>
      </div>
      
      <div class="profile-info">
        <img 
          :src="user?.avatar || defaultAvatar" 
          alt="头像" 
          class="profile-avatar"
        />
        <div class="profile-detail">
          <h2 class="profile-name">{{ user?.username || '用户' }}</h2>
          <p class="profile-phone">{{ user?.phone || '未绑定手机' }}</p>
        </div>
        <button class="edit-btn pop-card" @click="goToEdit">
          编辑
        </button>
      </div>
    </div>

    <div class="page-container">
      <section class="menu-section">
        <div class="menu-item pop-card" @click="router.push('/bookings')">
          <span class="menu-icon">📅</span>
          <span class="menu-label">我的预约</span>
          <span class="menu-arrow">›</span>
        </div>
        
        <div class="menu-item pop-card" @click="router.push('/after-sales')">
          <span class="menu-icon">🛡️</span>
          <span class="menu-label">售后保障</span>
          <span class="menu-arrow">›</span>
        </div>
        
        <div class="menu-item pop-card" @click="router.push('/care-tips')">
          <span class="menu-icon">💡</span>
          <span class="menu-label">护理知识</span>
          <span class="menu-arrow">›</span>
        </div>
      </section>

      <section class="info-section">
        <h3 class="pop-subtitle">ℹ️ 关于我们</h3>
        <div class="info-card pop-card" @click="showVersionInfo = !showVersionInfo">
          <span class="info-icon">📱</span>
          <div class="info-content">
            <span class="info-label">版本信息</span>
            <span class="info-value">{{ versionInfo?.version || '1.0.0' }}</span>
          </div>
          <span class="menu-arrow">{{ showVersionInfo ? '▼' : '›' }}</span>
        </div>
        
        <div v-if="showVersionInfo" class="version-detail pop-card">
          <div class="version-item">
            <span class="label">当前版本:</span>
            <span class="value">{{ versionInfo?.version || '1.0.0' }}</span>
          </div>
          <div class="version-item">
            <span class="label">构建日期:</span>
            <span class="value">{{ versionInfo?.buildDate || '2026-04-27' }}</span>
          </div>
          <div class="version-item">
            <span class="label">最新版本:</span>
            <span class="value">{{ versionInfo?.latestVersion || '1.0.0' }}</span>
          </div>
          <div class="version-item">
            <span class="label">更新状态:</span>
            <span class="value" :class="{ available: versionInfo?.updateAvailable }">
              {{ versionInfo?.updateAvailable ? '有新版本' : '已是最新' }}
            </span>
          </div>
        </div>
      </section>

      <section class="guarantee-section">
        <div class="guarantee-banner pop-card" style="background: linear-gradient(135deg, var(--pop-pink), var(--pop-purple))">
          <div class="banner-content">
            <span class="banner-icon">🛡️</span>
            <div class="banner-text">
              <h3 class="banner-title">7天质保保障</h3>
              <p class="banner-desc">美甲脱落、颜色不均等问题，免费上门补做</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const user = ref<any>({
  username: '美甲爱好者',
  phone: '138****8000',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20young%20female%20user%20avatar%20smiling&image_size=square',
})

const versionInfo = ref<any>({
  version: '1.0.0',
  buildDate: '2026-04-27',
  latestVersion: '1.0.0',
  updateAvailable: false,
})

const showVersionInfo = ref(false)

const defaultAvatar = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20female%20user%20avatar%20profile%20icon&image_size=square'

function goToEdit() {
  router.push('/profile/edit')
}
</script>

<style scoped>
.profile-page {
  padding-bottom: 20px;
}

.profile-header {
  position: relative;
  padding: 32px 16px 24px;
  background: var(--pop-pink);
  border-bottom: 4px solid var(--pop-black);
}

.header-decoration {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  gap: 4px;
}

.deco-stripe {
  width: 16px;
  height: 60px;
  border-left: 2px solid var(--pop-black);
  border-bottom: 2px solid var(--pop-black);
}

.profile-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid var(--pop-black);
  object-fit: cover;
  background: var(--pop-white);
}

.profile-detail {
  flex: 1;
}

.profile-name {
  font-size: 24px;
  font-weight: 900;
  color: var(--pop-white);
  text-shadow: 2px 2px 0 var(--pop-black);
  margin-bottom: 4px;
}

.profile-phone {
  font-size: 14px;
  color: var(--pop-white);
  opacity: 0.9;
}

.edit-btn {
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 700;
  background: var(--pop-yellow);
  cursor: pointer;
}

.menu-section {
  margin-bottom: 24px;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
}

.menu-icon {
  font-size: 24px;
  margin-right: 16px;
}

.menu-label {
  flex: 1;
  font-size: 16px;
  font-weight: 700;
}

.menu-arrow {
  font-size: 20px;
  color: #666;
}

.info-section {
  margin-bottom: 24px;
}

.info-card {
  display: flex;
  align-items: center;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
}

.info-icon {
  font-size: 24px;
  margin-right: 16px;
}

.info-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info-label {
  font-size: 14px;
  color: #666;
}

.info-value {
  font-size: 16px;
  font-weight: 700;
}

.version-detail {
  padding: 16px;
  margin-top: -8px;
  border-top: none;
  border-radius: 0 0 16px 16px;
}

.version-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
}

.version-item .label {
  color: #666;
}

.version-item .value {
  font-weight: 600;
}

.version-item .value.available {
  color: var(--pop-pink);
}

.guarantee-banner {
  padding: 20px;
  color: var(--pop-white);
  cursor: pointer;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.banner-icon {
  font-size: 40px;
}

.banner-title {
  font-size: 18px;
  font-weight: 900;
  margin-bottom: 4px;
  text-shadow: 1px 1px 0 var(--pop-black);
}

.banner-desc {
  font-size: 13px;
  opacity: 0.9;
}
</style>
