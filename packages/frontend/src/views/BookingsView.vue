<template>
  <div class="bookings-page">
    <div class="header">
      <div class="header-content">
        <Icon name="booking" :size="28" color="var(--pop-pink)" />
        <h1 class="header-title">我的预约</h1>
      </div>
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
          <span v-if="getTabCount(tab.value) > 0" class="tab-count">
            {{ getTabCount(tab.value) }}
          </span>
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
            <div class="booking-datetime">
              <Icon name="calendar" :size="14" />
              <span>{{ booking.appointmentDate }}</span>
              <Icon name="clock" :size="14" />
              <span>{{ booking.appointmentTime }}</span>
            </div>
          </div>
          
          <div class="booking-content">
            <div class="booking-artist" v-if="booking.nailArtistName">
              <Icon name="artist" :size="16" color="var(--pop-gray)" />
              <span class="label">美甲师:</span>
              <span class="value">{{ booking.nailArtistName }}</span>
            </div>
            <div class="booking-style">
              <Icon name="nail" :size="16" color="var(--pop-gray)" />
              <span class="label">款式:</span>
              <span class="value">{{ booking.nailStyleName || '自定义款式' }}</span>
            </div>
            <div class="booking-address">
              <Icon name="location" :size="16" color="var(--pop-gray)" />
              <span class="label">地址:</span>
              <span class="value">{{ booking.address }} {{ booking.addressDetail || '' }}</span>
            </div>
            <div class="booking-price">
              <Icon name="coin" :size="16" color="var(--pop-gray)" />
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
              <Icon name="edit" :size="14" />
              修改时间
            </button>
            <button 
              v-if="booking.status === 'pending'"
              class="pop-btn pop-btn-cancel"
              @click="cancelBooking(booking.id)"
            >
              <Icon name="close" :size="14" />
              取消预约
            </button>
          </div>
        </div>
      </div>

      <div v-if="filteredBookings.length === 0" class="empty-state pop-card">
        <Icon name="booking" :size="48" color="var(--pop-gray)" />
        <p class="empty-text">暂无预约记录</p>
        <button class="pop-btn pop-btn-primary" style="margin-top: 16px" @click="goToCreate">
          <Icon name="plus" :size="18" color="white" />
          去预约
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useBookingStore } from '@/stores/booking'
import { useToastStore } from '@/stores/toast'

const router = useRouter()
const bookingStore = useBookingStore()
const toastStore = useToastStore()

const selectedTab = ref('all')

const tabs = [
  { value: 'all', label: '全部' },
  { value: 'pending', label: '待确认' },
  { value: 'confirmed', label: '已确认' },
  { value: 'completed', label: '已完成' },
]

function getTabCount(tabValue: string): number {
  if (tabValue === 'all') return bookingStore.bookings.length
  return bookingStore.getBookingsByStatus(tabValue as any).length
}

const filteredBookings = computed(() => {
  return bookingStore.getBookingsByStatus(selectedTab.value as any)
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
  toastStore.warning('确定要取消预约吗？')
}

onMounted(() => {
  bookingStore.loadFromLocalStorage()
})
</script>

<style scoped>
.bookings-page {
  padding-bottom: 20px;
}

.header {
  padding: 16px;
  background: var(--pop-white);
  border-bottom: 4px solid var(--pop-black);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-title {
  font-size: 22px;
  font-weight: 900;
  margin: 0;
}

.status-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}

.tab-count {
  background: var(--pop-yellow);
  padding: 2px 6px;
  font-size: 11px;
  border-radius: 10px;
  border: 1px solid var(--pop-black);
}

.tab-btn.active {
  background: var(--pop-pink);
  color: var(--pop-white);
}

.tab-btn.active .tab-count {
  background: var(--pop-white);
  color: var(--pop-pink);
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
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 700;
  border: 3px solid var(--pop-black);
  border-radius: 16px;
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

.booking-datetime {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.booking-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.booking-artist,
.booking-style,
.booking-address,
.booking-price {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
}

.booking-content .label {
  font-weight: 600;
  min-width: 50px;
  color: #666;
}

.booking-content .value {
  flex: 1;
  font-weight: 500;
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

.pop-btn-cancel {
  background: var(--pop-gray);
  color: var(--pop-black);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.empty-text {
  font-size: 15px;
  color: #666;
  margin: 12px 0 0 0;
  font-weight: 600;
}
</style>
