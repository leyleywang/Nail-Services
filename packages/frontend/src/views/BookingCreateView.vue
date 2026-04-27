<template>
  <div class="booking-create-page">
    <div class="header">
      <div class="header-back" @click="router.back()">←</div>
      <h1 class="header-title">预约美甲</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="form-section">
        <h3 class="pop-subtitle">👩‍🎨 选择美甲师</h3>
        <div class="artist-selector">
          <select v-model="form.nailArtistId" class="pop-select" @change="onArtistChange">
            <option value="">请选择美甲师</option>
            <option v-for="artist in artists" :key="artist.id" :value="artist.id">
              {{ artist.name }} - ¥{{ artist.price }}起 ({{ artist.distance }}km)
            </option>
          </select>
        </div>
      </section>

      <section class="form-section">
        <h3 class="pop-subtitle">💅 美甲款式</h3>
        <div class="style-info pop-card">
          <div v-if="form.nailStyleName">
            <p class="style-name">{{ form.nailStyleName }}</p>
            <p class="style-duration">⏱️ 预计时长: {{ form.duration }}分钟</p>
          </div>
          <div v-else>
            <p class="placeholder-text">从首页选择款式后，款式信息会自动填充</p>
          </div>
        </div>
        
        <div class="color-selection" v-if="form.colorName">
          <span class="label">选择颜色:</span>
          <div class="color-preview">
            <div class="color-circle" :style="{ backgroundColor: form.colorHex }"></div>
            <span class="color-name">{{ form.colorName }}</span>
          </div>
        </div>
      </section>

      <section class="form-section">
        <h3 class="pop-subtitle">📅 预约时间</h3>
        <div class="datetime-selector">
          <div class="date-picker">
            <label class="form-label">预约日期</label>
            <input 
              type="date" 
              v-model="form.appointmentDate" 
              class="pop-input"
              :min="today"
            />
          </div>
          <div class="time-picker">
            <label class="form-label">预约时间</label>
            <select v-model="form.appointmentTime" class="pop-select">
              <option value="">请选择时间</option>
              <option v-for="slot in timeSlots" :key="slot" :value="slot">
                {{ slot }}
              </option>
            </select>
          </div>
        </div>
        <p v-if="!canModify" class="modify-hint">
          ⚠️ 预约成功后，距离预约时间不足12小时将无法修改
        </p>
      </section>

      <section class="form-section">
        <h3 class="pop-subtitle">📍 上门地址</h3>
        <div class="address-form">
          <div class="form-group">
            <label class="form-label">详细地址</label>
            <input 
              type="text" 
              v-model="form.address" 
              class="pop-input"
              placeholder="请输入小区/写字楼/街道名称"
            />
          </div>
          <div class="form-group">
            <label class="form-label">门牌号/房间号</label>
            <input 
              type="text" 
              v-model="form.addressDetail" 
              class="pop-input"
              placeholder="如：A座1201室"
            />
          </div>
        </div>
      </section>

      <section class="form-section">
        <h3 class="pop-subtitle">📝 备注信息</h3>
        <textarea 
          v-model="form.notes" 
          class="pop-input"
          rows="3"
          placeholder="有什么特殊需求可以告诉美甲师..."
        ></textarea>
      </section>

      <section class="price-summary pop-card">
        <h3 class="pop-subtitle">💰 费用明细</h3>
        <div class="price-items">
          <div class="price-item">
            <span class="item-label">基础服务</span>
            <span class="item-price">¥{{ basePrice }}</span>
          </div>
          <div class="price-item" v-if="accessoryPrice > 0">
            <span class="item-label">饰品费用</span>
            <span class="item-price">+¥{{ accessoryPrice }}</span>
          </div>
          <div class="price-total">
            <span class="total-label">合计</span>
            <span class="total-price">¥{{ totalPrice }}</span>
          </div>
        </div>
      </section>
    </div>

    <div class="action-bar">
      <button 
        class="pop-btn pop-btn-primary"
        :disabled="!canSubmit || submitting"
        @click="submitBooking"
      >
        {{ submitting ? '提交中...' : '确认预约' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const artists = ref<any[]>([
  { id: '1', name: '小美', price: 298, distance: 1.2 },
  { id: '2', name: '阿琳', price: 198, distance: 2.5 },
  { id: '3', name: '娜娜', price: 398, distance: 3.1 },
  { id: '4', name: '小晴', price: 158, distance: 0.8 },
])

const submitting = ref(false)

const form = ref({
  nailArtistId: '',
  nailStyleId: '',
  nailStyleName: '',
  duration: 60,
  appointmentDate: '',
  appointmentTime: '',
  address: '',
  addressDetail: '',
  referenceImage: '',
  colorHex: '',
  colorName: '',
  notes: '',
})

const selectedAccessoryIds = ref<string[]>([])
const basePrice = ref(0)

const today = computed(() => {
  const d = new Date()
  return d.toISOString().split('T')[0]
})

const timeSlots = computed(() => {
  const slots = []
  for (let h = 9; h <= 20; h++) {
    slots.push(`${h.toString().padStart(2, '0')}:00`)
    if (h < 20) {
      slots.push(`${h.toString().padStart(2, '0')}:30`)
    }
  }
  return slots
})

const accessoryPrice = computed(() => 0)

const totalPrice = computed(() => {
  return basePrice.value + accessoryPrice.value
})

const canModify = computed(() => true)

const canSubmit = computed(() => {
  return form.value.nailArtistId 
    && form.value.appointmentDate 
    && form.value.appointmentTime 
    && form.value.address
})

function onArtistChange() {
  const artist = artists.value.find(a => a.id === form.value.nailArtistId)
  if (artist && basePrice.value === 0) {
    basePrice.value = artist.price
  }
}

async function submitBooking() {
  if (!canSubmit.value) {
    alert('请填写完整信息')
    return
  }
  
  submitting.value = true
  setTimeout(() => {
    alert('预约成功！')
    router.push('/bookings')
    submitting.value = false
  }, 1000)
}

onMounted(() => {
  const params = route.query
  if (params.artistId) {
    form.value.nailArtistId = params.artistId as string
    const artist = artists.value.find(a => a.id === params.artistId)
    if (artist) {
      basePrice.value = artist.price
    }
  }
  if (params.price) {
    basePrice.value = parseFloat(params.price as string)
  }
  if (params.styleId) {
    form.value.nailStyleId = params.styleId as string
  }
  if (params.styleName) {
    form.value.nailStyleName = params.styleName as string
  }
  if (params.duration) {
    form.value.duration = parseInt(params.duration as string)
  }
  if (params.colorHex) {
    form.value.colorHex = params.colorHex as string
  }
  if (params.colorName) {
    form.value.colorName = params.colorName as string
  }
})
</script>

<style scoped>
.booking-create-page {
  padding-bottom: 100px;
}

.form-section {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.form-group {
  margin-bottom: 12px;
}

.style-info {
  padding: 16px;
}

.style-name {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

.style-duration {
  font-size: 14px;
  color: #666;
}

.placeholder-text {
  font-size: 14px;
  color: #999;
  text-align: center;
}

.color-selection {
  margin-top: 16px;
}

.color-selection .label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.color-preview {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-circle {
  width: 40px;
  height: 40px;
  border: 3px solid var(--pop-black);
  border-radius: 50%;
}

.color-name {
  font-size: 14px;
  font-weight: 600;
}

.datetime-selector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.modify-hint {
  font-size: 13px;
  color: var(--pop-orange);
  margin-top: 8px;
  padding: 8px;
  background: rgba(255, 99, 71, 0.1);
  border-radius: 8px;
}

.price-summary {
  padding: 16px;
}

.price-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.price-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 3px solid var(--pop-black);
  margin-top: 8px;
}

.total-label {
  font-size: 16px;
  font-weight: 700;
}

.total-price {
  font-size: 24px;
  font-weight: 900;
  color: var(--pop-pink);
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
</style>
