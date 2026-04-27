<template>
  <div class="profile-edit-page">
    <div class="header">
      <button class="header-back pop-btn pop-btn-icon" @click="router.back()">
        <Icon name="arrow_back" :size="20" />
      </button>
      <h1 class="header-title">编辑资料</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="avatar-section">
        <div class="avatar-container">
          <img 
            :src="form.avatar || defaultAvatar" 
            alt="头像" 
            class="avatar-preview"
          />
          <div class="avatar-overlay" @click="triggerAvatarUpload">
            <Icon name="camera" :size="28" color="var(--pop-white)" />
            <span class="overlay-text">更换头像</span>
          </div>
        </div>
        <input 
          type="file" 
          ref="avatarInput" 
          accept="image/*" 
          @change="handleAvatarUpload"
          style="display: none"
        />
      </section>

      <section class="form-section">
        <div class="form-group pop-card">
          <label class="form-label">用户名</label>
          <input 
            type="text" 
            v-model="form.username" 
            class="pop-input"
            placeholder="请输入用户名"
            maxlength="20"
          />
        </div>

        <div class="form-group pop-card">
          <label class="form-label">手机号码</label>
          <input 
            type="tel" 
            v-model="form.phone" 
            class="pop-input"
            placeholder="请输入手机号码"
            disabled
          />
          <p class="form-hint">手机号绑定后不可修改</p>
        </div>

        <div class="form-group pop-card">
          <label class="form-label">邮箱地址</label>
          <input 
            type="email" 
            v-model="form.email" 
            class="pop-input"
            placeholder="请输入邮箱地址（选填）"
          />
        </div>
      </section>

      <section class="address-section">
        <h3 class="pop-subtitle">
          <Icon name="location" :size="18" color="var(--pop-pink)" />
          默认地址
        </h3>
        <div class="form-group pop-card">
          <label class="form-label">详细地址</label>
          <input 
            type="text" 
            v-model="form.defaultAddress" 
            class="pop-input"
            placeholder="请输入小区/写字楼/街道名称"
          />
        </div>
        <div class="form-group pop-card">
          <label class="form-label">门牌号/房间号</label>
          <input 
            type="text" 
            v-model="form.addressDetail" 
            class="pop-input"
            placeholder="如：A座1201室"
          />
        </div>
      </section>
    </div>

    <div class="action-bar">
      <button class="pop-btn" style="background: var(--pop-gray)" @click="router.back()">
        取消
      </button>
      <button class="pop-btn pop-btn-primary" @click="saveProfile" :disabled="saving">
        {{ saving ? '保存中...' : '保存' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useToastStore } from '@/stores/toast'

const router = useRouter()
const toastStore = useToastStore()

const avatarInput = ref<HTMLInputElement | null>(null)
const saving = ref(false)

const defaultAvatar = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20female%20user%20avatar%20profile%20icon&image_size=square'

const form = ref({
  username: '美甲爱好者',
  phone: '138****8000',
  email: '',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20young%20female%20user%20avatar%20smiling&image_size=square',
  defaultAddress: '北京市朝阳区建国路88号',
  addressDetail: 'A座1201室',
})

function triggerAvatarUpload() {
  avatarInput.value?.click()
}

function handleAvatarUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      form.value.avatar = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

async function saveProfile() {
  if (!form.value.username.trim()) {
    toastStore.warning('请输入用户名')
    return
  }

  saving.value = true
  setTimeout(() => {
    toastStore.success('保存成功')
    router.back()
    saving.value = false
  }, 1000)
}
</script>

<style scoped>
.profile-edit-page {
  padding-bottom: 100px;
}

.avatar-section {
  display: flex;
  justify-content: center;
  padding: 24px 0;
}

.avatar-container {
  position: relative;
  cursor: pointer;
}

.avatar-preview {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid var(--pop-black);
  object-fit: cover;
  background: var(--pop-white);
}

.avatar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
}

.avatar-container:hover .avatar-overlay {
  opacity: 1;
}

.overlay-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.overlay-text {
  font-size: 12px;
  color: var(--pop-white);
  font-weight: 600;
}

.form-section {
  margin-bottom: 24px;
}

.form-group {
  padding: 16px;
  margin-bottom: 12px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.form-hint {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.address-section {
  margin-bottom: 24px;
}

.action-bar {
  position: fixed;
  bottom: 70px;
  left: 0;
  right: 0;
  background: var(--pop-white);
  border-top: 4px solid var(--pop-black);
  padding: 12px 16px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  z-index: 500;
}
</style>
