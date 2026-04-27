<template>
  <div class="after-sales-create-page">
    <div class="header">
      <div class="header-back" @click="router.back()">
        <Icon name="arrow_back" :size="24" />
      </div>
      <h1 class="header-title">申请售后</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="package" :size="20" color="var(--pop-orange)" />
          <h3 class="pop-subtitle">选择订单</h3>
        </div>
        <div class="order-selector">
          <select v-model="form.bookingId" class="pop-select pop-input">
            <option value="">请选择需要售后的订单</option>
            <option v-for="booking in completedBookings" :key="booking.id" :value="booking.id">
              {{ booking.nailStyleName || '美甲服务' }} - {{ booking.appointmentDate }}
            </option>
          </select>
        </div>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="help" :size="20" color="var(--pop-blue)" />
          <h3 class="pop-subtitle">问题类型</h3>
        </div>
        <div class="type-options">
          <div 
            v-for="type in issueTypes" 
            :key="type.value"
            class="type-item pop-card"
            :class="{ selected: form.type === type.value }"
            @click="form.type = type.value"
          >
            <Icon :name="type.icon" :size="28" :color="form.type === type.value ? 'var(--pop-pink)' : 'var(--pop-gray)'" />
            <span class="type-name">{{ type.label }}</span>
            <div v-if="form.type === type.value" class="type-check">
              <Icon name="check" :size="14" color="white" />
            </div>
          </div>
        </div>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="edit" :size="20" color="var(--pop-yellow)" />
          <h3 class="pop-subtitle">问题描述</h3>
        </div>
        <textarea 
          v-model="form.description" 
          class="pop-input"
          rows="4"
          placeholder="请详细描述您遇到的问题，以便美甲师更好地为您处理..."
        ></textarea>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="camera" :size="20" color="var(--pop-blue)" />
          <h3 class="pop-subtitle">上传凭证</h3>
        </div>
        <p class="form-hint">上传问题部位的照片，有助于更快处理您的申请</p>
        <div class="upload-area">
          <div 
            v-for="(img, index) in uploadedImages" 
            :key="index"
            class="image-preview"
          >
            <img :src="img" alt="凭证" />
            <span class="remove-btn" @click="removeImage(index)">
              <Icon name="close" :size="14" color="white" />
            </span>
          </div>
          <div 
            v-if="uploadedImages.length < 5"
            class="upload-placeholder pop-card"
            @click="triggerUpload"
          >
            <Icon name="upload" :size="28" color="var(--pop-gray)" />
            <span class="upload-text">{{ uploadedImages.length }}/5</span>
          </div>
        </div>
        <input 
          type="file" 
          ref="fileInput" 
          accept="image/*" 
          multiple
          @change="handleFileUpload"
          style="display: none"
        />
      </section>

      <section class="notice-section">
        <div class="notice-card pop-card" style="background: var(--pop-yellow)">
          <div class="notice-header">
            <Icon name="alert_triangle" :size="20" color="var(--pop-orange)" />
            <span class="notice-title">温馨提示</span>
          </div>
          <ul class="notice-list">
            <li>• 售后申请仅限美甲完成后7天内</li>
            <li>• 美甲师确认后会与您联系安排补做时间</li>
            <li>• 补做服务完全免费，无需额外付费</li>
          </ul>
        </div>
      </section>
    </div>

    <div class="action-bar">
      <button 
        class="pop-btn pop-btn-primary"
        :disabled="!canSubmit || submitting"
        @click="submitAfterSales"
      >
        <Icon v-if="submitting" name="dots" :size="18" color="white" />
        <span>{{ submitting ? '提交中...' : '提交申请' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useToastStore } from '@/stores/toast'

const router = useRouter()
const toastStore = useToastStore()

const fileInput = ref<HTMLInputElement | null>(null)
const submitting = ref(false)

const issueTypes = [
  { value: 'peeling', label: '美甲脱落', icon: 'nail' },
  { value: 'uneven_color', label: '颜色不均', icon: 'paint' },
  { value: 'broken', label: '美甲断裂', icon: 'x_circle' },
  { value: 'other', label: '其他问题', icon: 'help' },
]

const completedBookings = ref<any[]>([
  {
    id: 'b1',
    nailStyleName: '古风牡丹',
    appointmentDate: '2026-04-25',
    nailArtistId: '1',
  },
  {
    id: 'b2',
    nailStyleName: '星空渐变',
    appointmentDate: '2026-04-20',
    nailArtistId: '1',
  },
])

const form = ref({
  bookingId: '',
  type: '',
  description: '',
})

const uploadedImages = ref<string[]>([])

const canSubmit = computed(() => {
  return form.value.bookingId && form.value.type
})

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const files = target.files
  if (!files) return

  const remainingSlots = 5 - uploadedImages.value.length
  const filesToProcess = Array.from(files).slice(0, remainingSlots)

  for (const file of filesToProcess) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      if (uploadedImages.value.length < 5) {
        uploadedImages.value.push(result)
      }
    }
    reader.readAsDataURL(file)
  }
}

function removeImage(index: number) {
  uploadedImages.value.splice(index, 1)
}

async function submitAfterSales() {
  if (!canSubmit.value) {
    toastStore.warning('请选择订单和问题类型')
    return
  }

  submitting.value = true
  
  setTimeout(() => {
    toastStore.success('售后申请已提交，美甲师会尽快与您联系')
    setTimeout(() => {
      router.push('/after-sales')
    }, 1500)
    submitting.value = false
  }, 1000)
}
</script>

<style scoped>
.after-sales-create-page {
  padding-bottom: 120px;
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

.form-section {
  margin-bottom: 24px;
}

.form-hint {
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
}

.order-selector {
  width: 100%;
}

.pop-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23000000'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px;
  padding-right: 40px;
}

.type-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.type-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  cursor: pointer;
  position: relative;
}

.type-item.selected {
  background: var(--pop-yellow);
}

.type-name {
  flex: 1;
  font-size: 14px;
  font-weight: 700;
}

.type-check {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--pop-green);
  border: 2px solid var(--pop-black);
  border-radius: 50%;
  font-weight: 900;
}

.upload-area {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.image-preview {
  position: relative;
  width: 80px;
  height: 80px;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 3px solid var(--pop-black);
  border-radius: 12px;
}

.remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--pop-pink);
  border: 2px solid var(--pop-black);
  border-radius: 50%;
  cursor: pointer;
}

.upload-placeholder {
  width: 80px;
  height: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 4px;
}

.upload-text {
  font-size: 12px;
  font-weight: 600;
  color: #666;
}

.notice-section {
  margin-bottom: 24px;
}

.notice-card {
  padding: 16px;
}

.notice-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.notice-title {
  font-size: 16px;
  font-weight: 700;
}

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: #333;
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
  z-index: 500;
}

.pop-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
}
</style>
