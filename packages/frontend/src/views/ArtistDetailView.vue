<template>
  <div class="artist-detail-page">
    <div class="header">
      <div class="header-back" @click="router.back()">
        <Icon name="arrow_back" :size="24" />
      </div>
      <h1 class="header-title">美甲师详情</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <div v-if="loading" class="loading">
        <Icon name="dots" :size="24" />
        加载中...
      </div>

      <div v-else-if="!artist" class="empty-state pop-card">
        <Icon name="artist" :size="48" color="var(--pop-gray)" />
        <p class="empty-text">未找到该美甲师</p>
      </div>

      <template v-else>
        <div class="artist-profile pop-card">
          <div class="profile-header">
            <img :src="artist?.avatar" :alt="artist?.name" class="profile-avatar" />
            <div class="profile-info">
              <h2 class="profile-name">{{ artist?.name }}</h2>
              <div class="profile-stats">
                <span class="stat-item">
                  <Icon name="star" :size="14" color="var(--pop-yellow)" />
                  {{ artist?.rating }}
                </span>
                <span class="stat-item">
                  <Icon name="message_circle" :size="14" color="var(--pop-blue)" />
                  {{ artist?.reviewCount }}条评价
                </span>
                <span class="stat-item">
                  <Icon name="briefcase" :size="14" color="var(--pop-pink)" />
                  {{ artist?.experience }}年经验
                </span>
              </div>
            </div>
          </div>
          <div class="profile-specialties">
            <span 
              v-for="specialty in artist?.specialties" 
              :key="specialty"
              class="pop-tag"
              :class="artistStore.getTagClass(specialty)"
            >
              {{ artistStore.getSpecialtyLabel(specialty) }}
            </span>
          </div>
          <p class="profile-desc">{{ artist?.description }}</p>
          <div class="profile-price">
            <span class="price-label">上门服务起</span>
            <span class="price-value">¥{{ artist?.price }}</span>
          </div>
        </div>

        <section class="portfolio-section">
          <div class="section-title-wrap">
            <Icon name="image" :size="20" color="var(--pop-pink)" />
            <h3 class="pop-subtitle">过往作品</h3>
          </div>
          <div class="portfolio-grid">
            <div 
              v-for="portfolio in artist?.portfolios" 
              :key="portfolio.id"
              class="portfolio-item pop-card"
            >
              <img :src="portfolio.imageUrl" :alt="portfolio.title" class="portfolio-image" />
              <div class="portfolio-info">
                <h4 class="portfolio-title">{{ portfolio.title }}</h4>
                <p class="portfolio-desc">{{ portfolio.description }}</p>
              </div>
            </div>
          </div>
          <div v-if="!artist?.portfolios?.length" class="empty-state">
            <Icon name="image" :size="36" color="var(--pop-gray)" />
            <p class="empty-text">暂无作品展示</p>
          </div>
        </section>

        <section class="reviews-section">
          <div class="section-title-wrap">
            <Icon name="message_circle" :size="20" color="var(--pop-blue)" />
            <h3 class="pop-subtitle">用户评价</h3>
          </div>
          <div class="reviews-list">
            <div 
              v-for="review in artist?.reviews" 
              :key="review.id"
              class="review-item pop-card"
            >
              <div class="review-header">
                <img :src="review.userAvatar" :alt="review.userName" class="review-avatar" />
                <div class="review-user">
                  <span class="review-name">{{ review.userName }}</span>
                  <div class="review-rating">
                    <Icon 
                      v-for="i in 5" 
                      :key="i" 
                      name="star" 
                      :size="12" 
                      :color="i <= review.rating ? 'var(--pop-yellow)' : 'var(--pop-gray)'" 
                    />
                  </div>
                </div>
                <span class="review-style">{{ review.nailStyle }}</span>
              </div>
              <p class="review-comment">{{ review.comment }}</p>
              <span class="review-date">{{ formatDate(review.createdAt) }}</span>
            </div>
          </div>
          <div v-if="!artist?.reviews?.length" class="empty-state">
            <Icon name="message_circle" :size="36" color="var(--pop-gray)" />
            <p class="empty-text">暂无评价</p>
          </div>
        </section>
      </template>
    </div>

    <div class="action-bar" v-if="artist">
      <div class="distance-info">
        <Icon name="location" :size="16" color="var(--pop-gray)" />
        <span>距您 {{ artist?.distance }}km</span>
      </div>
      <button 
        class="pop-btn pop-btn-primary"
        :disabled="artist?.status !== 'available'"
        @click="goToBooking"
      >
        {{ artist?.status === 'available' ? '立即预约' : '暂不可预约' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useArtistStore } from '@/stores/artist'
import type { Artist } from '@/stores/artist'

const route = useRoute()
const router = useRouter()
const artistStore = useArtistStore()

const loading = ref(false)
const artist = ref<Artist | undefined>()

function formatDate(dateStr: string) {
  return dateStr
}

function goToBooking() {
  if (artist.value) {
    router.push(`/booking/new?artistId=${artist.value.id}&artistName=${encodeURIComponent(artist.value.name)}&price=${artist.value.price}`)
  }
}

onMounted(() => {
  const artistId = route.params.id as string
  loading.value = true
  
  setTimeout(() => {
    artist.value = artistStore.getArtistById(artistId)
    loading.value = false
  }, 200)
})
</script>

<style scoped>
.artist-detail-page {
  padding-bottom: 100px;
}

.artist-profile {
  padding: 20px;
  margin-bottom: 24px;
}

.profile-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid var(--pop-black);
  object-fit: cover;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 22px;
  font-weight: 900;
  margin-bottom: 8px;
}

.profile-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 13px;
  color: #666;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.profile-specialties {
  margin-bottom: 12px;
}

.profile-desc {
  font-size: 14px;
  line-height: 1.6;
  color: #666;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 2px dashed var(--pop-gray);
}

.profile-price {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price-label {
  font-size: 14px;
  color: #666;
}

.price-value {
  font-size: 28px;
  font-weight: 900;
  color: var(--pop-pink);
}

.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.portfolio-section {
  margin-bottom: 24px;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.portfolio-item {
  overflow: hidden;
}

.portfolio-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-bottom: 3px solid var(--pop-black);
}

.portfolio-info {
  padding: 12px;
}

.portfolio-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 4px;
}

.portfolio-desc {
  font-size: 12px;
  color: #666;
}

.reviews-section {
  margin-bottom: 24px;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-item {
  padding: 16px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.review-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--pop-black);
  object-fit: cover;
}

.review-user {
  flex: 1;
}

.review-name {
  font-size: 14px;
  font-weight: 700;
  display: block;
  margin-bottom: 2px;
}

.review-rating {
  display: flex;
  gap: 2px;
}

.review-style {
  font-size: 12px;
  padding: 4px 8px;
  background: var(--pop-yellow);
  border: 2px solid var(--pop-black);
  border-radius: 12px;
  font-weight: 600;
}

.review-comment {
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 8px;
}

.review-date {
  font-size: 12px;
  color: #999;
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
  justify-content: space-between;
  align-items: center;
  z-index: 500;
}

.distance-info {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 40px;
  font-size: 15px;
  font-weight: 600;
  color: #666;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 20px;
  text-align: center;
  gap: 12px;
}

.empty-text {
  font-size: 14px;
  color: #666;
  margin: 0;
  font-weight: 600;
}

.pop-subtitle {
  font-size: 16px;
  font-weight: 900;
  margin: 0;
}
</style>
