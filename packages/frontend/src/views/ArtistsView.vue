<template>
  <div class="artists-page">
    <div class="header">
      <h1 class="header-title">👩‍🎨 美甲师</h1>
    </div>

    <div class="page-container">
      <section class="filter-section">
        <div class="filter-row">
          <span class="filter-label">款式:</span>
          <div class="filter-options">
            <button 
              v-for="style in styleFilters" 
              :key="style.key"
              class="filter-btn"
              :class="{ active: selectedStyleFilter === style.key }"
              @click="selectedStyleFilter = style.key"
            >
              {{ style.label }}
            </button>
          </div>
        </div>
        <div class="filter-row">
          <span class="filter-label">距离:</span>
          <select v-model="selectedDistance" class="pop-select">
            <option value="">全部</option>
            <option value="1">1公里内</option>
            <option value="3">3公里内</option>
            <option value="5">5公里内</option>
          </select>
        </div>
      </section>

      <div class="artists-list">
        <div 
          v-for="artist in filteredArtists" 
          :key="artist.id"
          class="artist-card pop-card"
          @click="goToArtistDetail(artist.id)"
        >
          <div class="artist-header">
            <img :src="artist.avatar" :alt="artist.name" class="artist-avatar" />
            <div class="artist-info">
              <div class="artist-name-row">
                <h3 class="artist-name">{{ artist.name }}</h3>
                <span 
                  class="status-badge"
                  :class="{ available: artist.status === 'available' }"
                >
                  {{ getStatusLabel(artist.status) }}
                </span>
              </div>
              <div class="artist-meta">
                <span class="artist-experience">💼 {{ artist.experience }}年经验</span>
                <span class="artist-rating">⭐ {{ artist.rating }} ({{ artist.reviewCount }}条评价)</span>
              </div>
            </div>
          </div>
          
          <div class="artist-specialties">
            <span 
              v-for="specialty in artist.specialties" 
              :key="specialty"
              class="pop-tag"
              :class="getTagClass(specialty)"
            >
              {{ getSpecialtyLabel(specialty) }}
            </span>
          </div>

          <div class="artist-footer">
            <div class="artist-price">
              <span class="price-label">起</span>
              <span class="price-value">¥{{ artist.price }}</span>
            </div>
            <div class="artist-distance">
              📍 {{ artist.distance }}km
            </div>
          </div>
        </div>
      </div>

      <div v-if="loading" class="loading">加载中...</div>
      
      <div v-if="!loading && filteredArtists.length === 0" class="empty-state">
        <span class="empty-icon">👩‍🎨</span>
        <p class="empty-text">暂无附近的美甲师</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const artists = ref<any[]>([
  {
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
    description: '专注于小众创意美甲，擅长古风和特色款式设计',
  },
  {
    id: '2',
    name: '阿琳',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20nail%20technician%20creative%20look&image_size=square',
    specialties: ['minimal', 'niche'],
    experience: 3,
    rating: 4,
    reviewCount: 86,
    price: 198,
    distance: 2.5,
    status: 'available',
    description: '简约风格专家，追求极致干净的美甲效果',
  },
  {
    id: '3',
    name: '娜娜',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=experienced%20nail%20artist%20elegant%20portrait&image_size=square',
    specialties: ['ancient', 'niche', 'minimal'],
    experience: 8,
    rating: 5,
    reviewCount: 256,
    price: 398,
    distance: 3.1,
    status: 'busy',
    description: '全能美甲师，10年经验，擅长各类高端定制',
  },
  {
    id: '4',
    name: '小晴',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cheerful%20female%20nail%20artist%20portrait&image_size=square',
    specialties: ['niche'],
    experience: 2,
    rating: 4,
    reviewCount: 45,
    price: 158,
    distance: 0.8,
    status: 'available',
    description: '新锐美甲师，创意无限，性价比超高',
  },
])

const loading = ref(false)
const selectedStyleFilter = ref('')
const selectedDistance = ref('')

const styleFilters = [
  { key: '', label: '全部' },
  { key: 'niche', label: '小众款式' },
  { key: 'ancient', label: '古风美甲' },
  { key: 'minimal', label: '简约美甲' },
]

const filteredArtists = computed(() => {
  let filtered = artists.value
  
  if (selectedStyleFilter.value) {
    filtered = filtered.filter(a => a.specialties?.includes(selectedStyleFilter.value))
  }
  
  if (selectedDistance.value) {
    const maxDist = parseFloat(selectedDistance.value)
    filtered = filtered.filter(a => a.distance <= maxDist)
  }
  
  return filtered
})

function getStatusLabel(status: string) {
  const map: Record<string, string> = {
    available: '可预约',
    busy: '服务中',
    offline: '离线',
  }
  return map[status] || status
}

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

function goToArtistDetail(id: string) {
  router.push(`/artist/${id}`)
}

onMounted(() => {})
</script>

<style scoped>
.artists-page {
  padding-bottom: 20px;
}

.filter-section {
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
}

.filter-label {
  font-size: 14px;
  font-weight: 700;
  min-width: 50px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 600;
  border: 2px solid var(--pop-black);
  border-radius: 20px;
  background: var(--pop-white);
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn.active {
  background: var(--pop-pink);
  color: var(--pop-white);
}

.artists-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.artist-card {
  padding: 16px;
  cursor: pointer;
}

.artist-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.artist-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 3px solid var(--pop-black);
  object-fit: cover;
}

.artist-info {
  flex: 1;
}

.artist-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.artist-name {
  font-size: 18px;
  font-weight: 700;
}

.status-badge {
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 600;
  border: 2px solid var(--pop-black);
  border-radius: 12px;
  background: var(--pop-gray);
}

.status-badge.available {
  background: var(--pop-green);
  color: var(--pop-white);
}

.artist-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: #666;
}

.artist-specialties {
  margin-bottom: 12px;
}

.artist-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 2px dashed var(--pop-gray);
}

.artist-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-label {
  font-size: 12px;
  color: #666;
}

.price-value {
  font-size: 20px;
  font-weight: 900;
  color: var(--pop-pink);
}

.artist-distance {
  font-size: 14px;
  font-weight: 600;
}
</style>
