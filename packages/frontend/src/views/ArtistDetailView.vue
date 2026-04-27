<template>
  <div class="artist-detail-page">
    <div class="header">
      <div class="header-back" @click="router.back()">←</div>
      <h1 class="header-title">美甲师详情</h1>
      <div style="width: 40px"></div>
    </div>

    <div class="page-container">
      <div class="artist-profile pop-card">
        <div class="profile-header">
          <img :src="artist?.avatar" :alt="artist?.name" class="profile-avatar" />
          <div class="profile-info">
            <h2 class="profile-name">{{ artist?.name }}</h2>
            <div class="profile-stats">
              <span class="stat-item">⭐ {{ artist?.rating }}</span>
              <span class="stat-item">💬 {{ artist?.reviewCount }}条评价</span>
              <span class="stat-item">💼 {{ artist?.experience }}年经验</span>
            </div>
          </div>
        </div>
        <div class="profile-specialties">
          <span 
            v-for="specialty in artist?.specialties" 
            :key="specialty"
            class="pop-tag"
            :class="getTagClass(specialty)"
          >
            {{ getSpecialtyLabel(specialty) }}
          </span>
        </div>
        <p class="profile-desc">{{ artist?.description }}</p>
        <div class="profile-price">
          <span class="price-label">上门服务起</span>
          <span class="price-value">¥{{ artist?.price }}</span>
        </div>
      </div>

      <section class="portfolio-section">
        <h3 class="pop-subtitle">📸 过往作品</h3>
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
          <span class="empty-icon">🖼️</span>
          <p class="empty-text">暂无作品展示</p>
        </div>
      </section>

      <section class="reviews-section">
        <h3 class="pop-subtitle">💬 用户评价</h3>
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
                  <span v-for="i in 5" :key="i">{{ i <= review.rating ? '⭐' : '☆' }}</span>
                </div>
              </div>
              <span class="review-style">{{ review.nailStyle }}</span>
            </div>
            <p class="review-comment">{{ review.comment }}</p>
            <span class="review-date">{{ formatDate(review.createdAt) }}</span>
          </div>
        </div>
        <div v-if="!artist?.reviews?.length" class="empty-state">
          <span class="empty-icon">💬</span>
          <p class="empty-text">暂无评价</p>
        </div>
      </section>
    </div>

    <div class="action-bar">
      <div class="distance-info">
        <span>📍 距您 {{ artist?.distance }}km</span>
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
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const artist = ref<any>({
  id: '1',
  name: '小美',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20nail%20artist%20portrait%20friendly%20smile&image_size=square',
  specialties: ['niche', 'ancient'],
  experience: 5,
  rating: 5,
  reviewCount: 128,
  price: 298,
  distance: 1.2,
  status: 'available',
  description: '专注于小众创意美甲，擅长古风和特色款式设计。拥有5年美甲经验，获得众多客户好评。',
  portfolios: [
    {
      id: 'p1',
      title: '星空渐变',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=galaxy%20starry%20sky%20gradient%20nail%20art%20purple%20blue&image_size=square',
      description: '蓝紫色渐变搭配星星装饰，梦幻感十足',
    },
    {
      id: 'p2',
      title: '古风牡丹',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20style%20peony%20flower%20nail%20art&image_size=square',
      description: '传统工笔牡丹，优雅大方',
    },
    {
      id: 'p3',
      title: '极简法式',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20french%20tip%20nail%20design%20elegant&image_size=square',
      description: '经典法式，简约不简单',
    },
  ],
  reviews: [
    {
      id: 'r1',
      rating: 5,
      comment: '美甲师非常专业，款式做得很漂亮，服务也很周到！非常推荐！',
      userName: '小红',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20female%20user%20avatar%20icon&image_size=square',
      nailStyle: '星空渐变',
      createdAt: '2026-04-20',
    },
    {
      id: 'r2',
      rating: 4,
      comment: '效果还不错，就是等待时间有点长。整体很满意！',
      userName: '阿华',
      userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=friendly%20female%20profile%20picture&image_size=square',
      nailStyle: '古风牡丹',
      createdAt: '2026-04-15',
    },
  ],
})

function getSpecialtyLabel(specialty: string) {
  const map: Record<string, string> = {
    niche: '小众美甲',
    ancient: '古风美甲',
    minimal: '简约美甲',
  }
  return map[specialty] || specialty
}

function getTagClass(specialty: string) {
  const map: Record<string, string> = {
    niche: 'pop-tag-pink',
    ancient: 'pop-tag-blue',
    minimal: 'pop-tag-green',
  }
  return map[specialty] || ''
}

function formatDate(dateStr: string) {
  return dateStr
}

function goToBooking() {
  if (artist.value) {
    router.push(`/booking/new?artistId=${artist.value.id}&artistName=${encodeURIComponent(artist.value.name)}&price=${artist.value.price}`)
  }
}

onMounted(() => {})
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
  font-size: 12px;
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
  font-size: 14px;
  font-weight: 600;
}
</style>
