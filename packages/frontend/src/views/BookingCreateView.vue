<template>
  <div class="booking-create-page">
    <div class="header">
      <div class="header-back" @click="router.back()">
        <Icon name="arrow_back" :size="24" />
      </div>
      <h1 class="header-title">预约美甲</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="artist" :size="20" color="var(--pop-pink)" />
          <h3 class="pop-subtitle">选择美甲师</h3>
        </div>
        <div class="artist-selector">
          <select v-model="form.nailArtistId" class="pop-select pop-input" @change="onArtistChange">
            <option value="">请选择美甲师</option>
            <option v-for="artist in artists" :key="artist.id" :value="artist.id">
              {{ artist.name }} - ¥{{ artist.price }}起 ({{ artist.distance }}km)
            </option>
          </select>
        </div>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="nail" :size="20" color="var(--pop-pink)" />
          <h3 class="pop-subtitle">美甲款式</h3>
        </div>
        <div class="style-info pop-card">
          <div v-if="form.nailStyleName">
            <p class="style-name">{{ form.nailStyleName }}</p>
            <div class="style-meta">
              <span class="style-duration">
                <Icon name="clock" :size="14" />
                预计时长: {{ form.duration }}分钟
              </span>
              <span v-if="form.colorName" class="style-color">
                <span class="color-dot" :style="{ backgroundColor: form.colorHex }"></span>
                {{ form.colorName }}
              </span>
            </div>
          </div>
          <div v-else class="empty-style">
            <Icon name="tag" :size="36" color="var(--pop-gray)" />
            <p class="placeholder-text">从首页选择款式后，款式信息会自动填充</p>
          </div>
        </div>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="calendar" :size="20" color="var(--pop-blue)" />
          <h3 class="pop-subtitle">预约时间</h3>
        </div>
        <div class="datetime-selector">
          <div class="date-picker pop-card">
            <label class="form-label">
              <Icon name="calendar" :size="14" />
              预约日期
            </label>
            <input 
              type="date" 
              v-model="form.appointmentDate" 
              class="date-input pop-input"
              :min="today"
            />
          </div>
          <div class="time-picker pop-card">
            <label class="form-label">
              <Icon name="clock" :size="14" />
              预约时间
            </label>
            <select v-model="form.appointmentTime" class="time-select pop-input">
              <option value="">请选择时间</option>
              <option v-for="slot in timeSlots" :key="slot" :value="slot">
                {{ slot }}
              </option>
            </select>
          </div>
        </div>
        <div v-if="!canModifyNow" class="modify-hint pop-card">
          <Icon name="alert_triangle" :size="18" color="var(--pop-orange)" />
          <p>预约成功后，距离预约时间不足12小时将无法修改</p>
        </div>
      </section>

      <section class="form-section">
        <div class="section-title-wrap">
          <Icon name="location" :size="20" color="var(--pop-green)" />
          <h3 class="pop-subtitle">上门地址</h3>
        </div>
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
        <div class="section-title-wrap">
          <Icon name="edit" :size="20" color="var(--pop-yellow)" />
          <h3 class="pop-subtitle">备注信息</h3>
        </div>
        <textarea 
          v-model="form.notes" 
          class="pop-input"
          rows="3"
          placeholder="有什么特殊需求可以告诉美甲师..."
        ></textarea>
      </section>

      <section class="price-summary pop-card">
        <div class="section-title-wrap">
          <Icon name="coin" :size="20" color="var(--pop-yellow)" />
          <h3 class="pop-subtitle">费用明细</h3>
        </div>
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
        <Icon v-if="submitting" name="dots" :size="18" color="white" />
        <span>{{ submitting ? '提交中...' : '确认预约' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useToastStore } from '@/stores/toast'
import { useBookingStore } from '@/stores/booking'

const route = useRoute()
const router = useRouter()
const toastStore = useToastStore()
const bookingStore = useBookingStore()

const artists = ref<any[]>([
  { id: '1', name: '小美', price: 298, distance: 1.2, avatar: '' },
  { id: '2', name: '阿琳', price: 198, distance: 2.5, avatar: '' },
  { id: '3', name: '娜娜', price: 398, distance: 3.1, avatar: '' },
  { id: '4', name: '小晴', price: 158, distance: 0.8, avatar: '' },
])

const submitting = ref(false)

const form = ref({
  nailArtistId: '',
  nailArtistName: '',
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
  accessories: [] as string[],
  notes: '',
})

const selectedAccessoryIds = ref<string[]>([])
const basePrice = ref(0)
const accessoryPrice = ref(0)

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

const totalPrice = computed(() => {
  return basePrice.value + accessoryPrice.value
})

const canModifyNow = computed(() => true)

const canSubmit = computed(() => {
  return form.value.nailArtistId 
    && form.value.appointmentDate 
    && form.value.appointmentTime 
    && form.value.address
})

function onArtistChange() {
  const artist = artists.value.find(a => a.id === form.value.nailArtistId)
  if (artist) {
    form.value.nailArtistName = artist.name
    if (basePrice.value === 0) {
      basePrice.value = artist.price
    }
  }
}

async function submitBooking() {
  if (!canSubmit.value) {
    toastStore.warning('请填写完整信息')
    return
  }
  
  if (totalPrice.value === 0) {
    toastStore.warning('请选择美甲师或款式')
    return
  }
  
  submitting.value = true
  
  try {
    const booking = bookingStore.addBooking({
      nailArtistId: form.value.nailArtistId,
      nailArtistName: form.value.nailArtistName,
      nailStyleId: form.value.nailStyleId,
      nailStyleName: form.value.nailStyleName,
      duration: form.value.duration,
      appointmentDate: form.value.appointmentDate,
      appointmentTime: form.value.appointmentTime,
      address: form.value.address,
      addressDetail: form.value.addressDetail,
      referenceImage: form.value.referenceImage,
      colorHex: form.value.colorHex,
      colorName: form.value.colorName,
      accessories: form.value.accessories,
      notes: form.value.notes,
      totalPrice: totalPrice.value,
    })
    
    toastStore.success(`预约成功！预约单号: ${booking.id.toUpperCase()}`)
    
    setTimeout(() => {
      router.push('/bookings')
    }, 1500)
    
  } catch (error) {
    toastStore.error('预约失败，请重试')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  const params = route.query
  
  if (params.artistId) {
    form.value.nailArtistId = params.artistId as string
    const artist = artists.value.find(a => a.id === params.artistId)
    if (artist) {
      form.value.nailArtistName = artist.name
      basePrice.value = artist.price
    }
  }
  
  if (params.totalPrice) {
    basePrice.value = parseFloat(params.totalPrice as string)
  } else if (params.basePrice) {
    basePrice.value = parseFloat(params.basePrice as string)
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
  if (params.accessories) {
    form.value.accessories = (params.accessories as string).split(',')
  }
  if (params.referenceImage) {
    form.value.referenceImage = params.referenceImage as string
  }
})
</script>

<style scoped>
.booking-create-page {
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
  transition: all 0.2s;
}

.header-back:hover {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 var(--pop-black);
}

.header-title {
  font-size: 18px;
  font-weight: 900;
  margin: 0;
}

.form-section {
  margin-bottom: 24px;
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

.form-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 8px;
}

.form-group {
  margin-bottom: 12px;
}

.artist-selector {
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

.style-info {
  padding: 16px;
}

.style-name {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}

.style-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.style-duration {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
  font-weight: 600;
}

.style-color {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.color-dot {
  width: 16px;
  height: 16px;
  border: 2px solid var(--pop-black);
  border-radius: 50%;
}

.empty-style {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
}

.placeholder-text {
  font-size: 13px;
  color: #999;
  text-align: center;
  margin: 0;
}

.datetime-selector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.date-picker,
.time-picker {
  padding: 12px;
}

.date-input,
.time-select {
  width: 100%;
}

input[type="date"].date-input {
  position: relative;
}

input[type="date"].date-input::-webkit-calendar-picker-indicator {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  padding: 4px;
}

.modify-hint {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  margin-top: 12px;
  background: rgba(255, 215, 0, 0.1);
  border-color: var(--pop-yellow);
}

.modify-hint p {
  font-size: 12px;
  color: var(--pop-black);
  margin: 0;
  line-height: 1.5;
}

.price-summary {
  padding: 16px;
}

.price-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.item-label {
  font-weight: 600;
  color: #666;
}

.item-price {
  font-weight: 700;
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

.pop-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
}
</style>
