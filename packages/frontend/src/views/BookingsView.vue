<template>
  <div class="bookings-page">
    <div class="header">
      <h1 class="header-title">📅 我的预约</h1>
    </div>

    <div class="page-container">
      <div class="status-tabs">
        <button 
          v-for="tab in tabs" 
          :key="tab.value"
          class="tab-btn pop-card"
          :class="{ active: selectedTab === tab.value }"
          @click="selectedTab = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="bookings-list">
        <div 
          v-for="booking in filteredBookings" 
          :key="booking.id"
          class="booking-card pop-card"
        >
          <div class="booking-header">
            <span class="booking-status" :class="booking.status">
              {{ getStatusLabel(booking.status) }}
            </span>
            <span class="booking-date">{{ booking.appointmentDate }} {{ booking.appointmentTime }}</span>
          </div>
          
          <div class="booking-content">
            <div class="booking-style">
              <span class="label">款式:</span>
              <span class="value">{{ booking.nailStyleName || '自定义款式' }}</span>
            </div>
            <div class="booking-address">
              <span class="label">地址:</span>
              <span class="value">{{ booking.address }} {{ booking.addressDetail || '' }}</span>
            </div>
            <div class="booking-price">
              <span class="label">金额:</span>
              <span class="value">¥{{ booking.totalPrice }}</span>
            </div>
          </div>

          <div class="booking-actions">
            <button 
              v-if="booking.status === 'pending' && booking.canModify"
              class="pop-btn pop-btn-secondary"
              @click="modifyBooking(booking)"
            >
              修改时间
            </button>
            <button 
              v-if="booking.status === 'pending'"
              class="pop-btn"
              style="background: var(--pop-gray)"
              @click="cancelBooking(booking.id)"
            >
              取消预约
            </button>
          </div>
        </div>
      </div>

      <div v-if="filteredBookings.length === 0" class="empty-state">
        <span class="empty-icon">📅</span>
        <p class="empty-text">暂无预约记录</p>
        <button class="pop-btn pop-btn-primary" style="margin-top: 16px" @click="goToCreate">
          去预约
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const bookings = ref<any[]>([
  {
    id: 'b1',
    nailStyleName: '星空渐变',
    appointmentDate: '2026-05-01',
    appointmentTime: '14:00',
    address: '北京市朝阳区建国路88号',
    addressDetail: 'A座1201室',
    totalPrice: 298,
    status: 'pending',
    canModify: true,
  },
  {
    id: 'b2',
    nailStyleName: '古风牡丹',
    appointmentDate: '2026-04-25',
    appointmentTime: '10:00',
    address: '北京市海淀区中关村大街1号',
    addressDetail: '',
    totalPrice: 328,
    status: 'completed',
    canModify: false,
  },
])

const selectedTab = ref('all')

const tabs = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待确认' },
  { value: 'confirmed', label: '已确认' },
  { value: 'completed', label: '已完成' },
]

const filteredBookings = computed(() => {
  if (selectedTab.value === 'all') {
    return bookings.value
  }
  return bookings.value.filter(b => b.status === selectedTab.value)
})

function getStatusLabel(status: string) {
  const map: Record<string, string> = {
    pending: '待确认',
    confirmed: '已确认',
    completed: '已完成',
    cancelled: '已取消',
  }
  return map[status] || status
}

function goToCreate() {
  router.push('/booking/new')
}

function modifyBooking(booking: any) {
  router.push(`/booking/new?editId=${booking.id}`)
}

function cancelBooking(id: string) {
  if (!confirm('确定要取消预约吗？')) return
  const index = bookings.value.findIndex(b => b.id === id)
  if (index > -1) {
    bookings.value[index].status = 'cancelled'
  }
}
</script>

<style scoped>
.bookings-page {
  padding-bottom: 20px;
}

.status-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.tab-btn {
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.tab-btn.active {
  background: var(--pop-pink);
  color: var(--pop-white);
}

.bookings-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.booking-card {
  padding: 16px;
}

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 2px dashed var(--pop-gray);
}

.booking-status {
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 700;
  border: 2px solid var(--pop-black);
  border-radius: 12px;
}

.booking-status.pending {
  background: var(--pop-yellow);
}

.booking-status.confirmed {
  background: var(--pop-green);
  color: var(--pop-white);
}

.booking-status.completed {
  background: var(--pop-blue);
  color: var(--pop-white);
}

.booking-status.cancelled {
  background: var(--pop-gray);
  color: #666;
}

.booking-date {
  font-size: 14px;
  font-weight: 600;
}

.booking-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.booking-style,
.booking-address,
.booking-price {
  display: flex;
  gap: 8px;
  font-size: 14px;
}

.booking-content .label {
  font-weight: 600;
  min-width: 40px;
}

.booking-content .value {
  flex: 1;
}

.booking-price .value {
  font-size: 18px;
  font-weight: 900;
  color: var(--pop-pink);
}

.booking-actions {
  display: flex;
  gap: 12px;
}
</style>
