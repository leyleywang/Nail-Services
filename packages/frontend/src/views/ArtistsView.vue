<template>
  <div class="artists-page">
    <div class="header">
      <div class="header-content">
        <Icon name="artist" :size="28" color="var(--pop-pink)" />
        <h1 class="header-title">美甲师</h1>
      </div>
    </div>

    <div class="page-container">
      <section class="filter-section pop-card">
        <div class="filter-row">
          <div class="filter-label-wrap">
            <Icon name="tag" :size="16" />
            <span class="filter-label">款式:</span>
          </div>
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
          <div class="filter-label-wrap">
            <Icon name="location" :size="16" />
            <span class="filter-label">距离:</span>
          </div>
          <select v-model="selectedDistance" class="pop-select pop-input">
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
          @click="goToArtistDetail(artist)"
        >
          <div class="artist-header">
            <img :src="artist.avatar" :alt="artist.name" class="artist-avatar" />
            <div class="artist-info">
              <div class="artist-name-row">
                <h3 class="artist-name">{{ artist.name }}</h3>
                <span 
                  class="status-badge"
                  :class="{ available: artist.status === 'available', busy: artist.status === 'busy' }"
                >
                  {{ getStatusLabel(artist.status) }}
                </span>
              </div>
              <div class="artist-meta">
                <span class="artist-experience">
                  <Icon name="briefcase" :size="14" />
                  {{ artist.experience }}年经验
                </span>
                <span class="artist-rating">
                  <Icon name="star" :size="14" color="var(--pop-yellow)" />
                  {{ artist.rating }} ({{ artist.reviewCount }}条评价)
                </span>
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
              <Icon name="location" :size="16" color="var(--pop-gray)" />
              {{ artist.distance }}km
            </div>
          </div>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <Icon name="dots" :size="24" />
        加载中...
      </div>
      
      <div v-if="!loading && filteredArtists.length === 0" class="empty-state pop-card">
        <Icon name="artist" :size="48" color="var(--pop-gray)" />
        <p class="empty-text">暂无附近的美甲师</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import { useArtistStore } from '@/stores/artist'

const router = useRouter()
const artistStore = useArtistStore()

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
  let filtered = artistStore.artists
  
  if (selectedStyleFilter.value) {
    filtered = artistStore.filterBySpecialty(selectedStyleFilter.value)
  }
  
  if (selectedDistance.value) {
    const maxDist = parseFloat(selectedDistance.value)
    filtered = artistStore.filterByDistance(maxDist)
  }
  
  return filtered
})

function getStatusLabel(status: string) {
  return artistStore.getStatusLabel(status)
}

function getSpecialtyLabel(specialty: string) {
  return artistStore.getSpecialtyLabel(specialty)
}

function getTagClass(specialty: string) {
  return artistStore.getTagClass(specialty)
}

function goToArtistDetail(artist: any) {
  router.push(`/artist/${artist.id}`)
}

onMounted(() => {})
</script>

<style scoped>
.artists-page {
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

.filter-section {
  padding: 16px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
}

.filter-row:last-child {
  margin-bottom: 0;
}

.filter-label-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 70px;
}

.filter-label {
  font-size: 14px;
  font-weight: 700;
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
  padding: 2px 10px;
  font-size: 11px;
  font-weight: 700;
  border: 2px solid var(--pop-black);
  border-radius: 12px;
  background: var(--pop-gray);
}

.status-badge.available {
  background: var(--pop-green);
  color: var(--pop-white);
}

.status-badge.busy {
  background: var(--pop-yellow);
}

.artist-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: #666;
}

.artist-experience,
.artist-rating {
  display: flex;
  align-items: center;
  gap: 4px;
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
  padding: 40px;
  text-align: center;
}

.empty-text {
  font-size: 15px;
  color: #666;
  margin: 12px 0 0 0;
  font-weight: 600;
}
</style>
