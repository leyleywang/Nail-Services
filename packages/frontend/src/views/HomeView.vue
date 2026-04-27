<template>
  <div class="home-page">
    <div class="header-banner">
      <div class="banner-content">
        <Icon name="sparkles" :size="32" color="var(--pop-white)" />
        <h1 class="banner-title">美甲上门</h1>
        <p class="banner-subtitle">在家也能享受专业美甲服务</p>
      </div>
      <div class="banner-decoration">
        <span class="deco-dot" style="background: var(--pop-pink)"></span>
        <span class="deco-dot" style="background: var(--pop-yellow)"></span>
        <span class="deco-dot" style="background: var(--pop-blue)"></span>
      </div>
    </div>

    <div class="page-container">
      <section class="style-categories">
        <div class="category-tabs">
          <button 
            v-for="cat in categories" 
            :key="cat.key"
            class="category-btn pop-card"
            :class="{ active: selectedCategory === cat.key }"
            @click="selectCategory(cat.key)"
          >
            <Icon :name="cat.icon" :size="16" :color="selectedCategory === cat.key ? 'var(--pop-white)' : 'var(--pop-black)'" />
            <span>{{ cat.name }}</span>
          </button>
        </div>
      </section>

      <section class="popular-styles">
        <div class="section-header">
          <div class="section-title-wrap">
            <Icon name="fire" :size="20" color="var(--pop-orange)" />
            <h2 class="pop-subtitle">热门款式</h2>
          </div>
          <span class="more-link" @click="showAllStyles = !showAllStyles">
            {{ showAllStyles ? '收起' : '更多' }}
            <Icon :name="showAllStyles ? 'chevron_up' : 'chevron_down'" :size="14" />
          </span>
        </div>
        
        <div v-if="displayStyles.length === 0" class="empty-state">
          <Icon name="tag" :size="48" color="var(--pop-gray)" />
          <p>暂无相关款式</p>
        </div>

        <div class="styles-grid">
          <div 
            v-for="style in displayStyles" 
            :key="style.id"
            class="style-card pop-card"
            :class="{ selected: selectedStyle?.id === style.id }"
            @click="selectStyle(style)"
          >
            <div class="style-image">
              <img :src="style.imageUrl" :alt="style.name" />
              <div class="style-tags">
                <span v-if="style.isPopular" class="pop-tag pop-tag-orange">热门</span>
                <span v-if="style.isNew" class="pop-tag pop-tag-pink">新品</span>
              </div>
              <div v-if="selectedStyle?.id === style.id" class="selected-indicator">
                <Icon name="check_circle" :size="24" color="var(--pop-green)" />
              </div>
            </div>
            <div class="style-info">
              <h3 class="style-name">{{ style.name }}</h3>
              <p class="style-desc">{{ style.description }}</p>
              <div class="style-meta">
                <span class="style-price">¥{{ style.price }}</span>
                <span class="style-duration">
                  <Icon name="clock" :size="12" />
                  {{ style.duration }}分钟
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="color-selection">
        <div class="section-title-wrap">
          <Icon name="paint" :size="20" color="var(--pop-pink)" />
          <h2 class="pop-subtitle">颜色选择</h2>
        </div>
        <div class="colors-grid">
          <div 
            v-for="color in colors" 
            :key="color.id"
            class="color-item"
            :class="{ selected: selectedColor?.id === color.id }"
            @click="selectColor(color)"
          >
            <div 
              class="color-circle" 
              :style="{ backgroundColor: color.hex }"
            >
              <Icon v-if="selectedColor?.id === color.id" name="check" :size="16" color="white" />
            </div>
            <span class="color-name">{{ color.name }}</span>
          </div>
        </div>
      </section>

      <section class="accessory-selection">
        <div class="section-title-wrap">
          <Icon name="gift" :size="20" color="var(--pop-yellow)" />
          <h2 class="pop-subtitle">饰品选择</h2>
        </div>
        <div class="accessories-grid">
          <div 
            v-for="acc in accessories" 
            :key="acc.id"
            class="accessory-item pop-card"
            :class="{ selected: selectedAccessories.includes(acc.id) }"
            @click="toggleAccessory(acc)"
          >
            <div class="accessory-image-wrap">
              <img :src="acc.imageUrl" :alt="acc.name" class="accessory-image" />
              <div v-if="selectedAccessories.includes(acc.id)" class="accessory-check">
                <Icon name="check" :size="14" color="white" />
              </div>
            </div>
            <div class="accessory-info">
              <span class="accessory-name">{{ acc.name }}</span>
              <span class="accessory-price">+¥{{ acc.price }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="upload-section">
        <div class="section-title-wrap">
          <Icon name="camera" :size="20" color="var(--pop-blue)" />
          <h2 class="pop-subtitle">上传参考图</h2>
        </div>
        <div class="upload-area pop-card" @click="triggerUpload">
          <div v-if="!referenceImage" class="upload-placeholder">
            <Icon name="upload" :size="48" color="var(--pop-gray)" />
            <p class="upload-text">点击上传参考图片</p>
            <p class="upload-hint">美甲师可根据图片调整款式细节</p>
          </div>
          <div v-else class="upload-preview">
            <img :src="referenceImage" alt="参考图片" />
            <span class="remove-btn" @click.stop="removeReferenceImage">
              <Icon name="close" :size="16" color="white" />
            </span>
          </div>
        </div>
        <input 
          type="file" 
          ref="fileInput" 
          accept="image/*" 
          @change="handleFileUpload"
          style="display: none"
        />
      </section>

      <div class="bottom-spacer"></div>
    </div>

    <div class="action-bar">
      <div class="selection-summary">
        <div v-if="selectedStyle" class="selected-style-info">
          <span class="selected-label">已选款式:</span>
          <span class="selected-value">{{ selectedStyle.name }}</span>
        </div>
        <div v-if="selectedAccessories.length > 0" class="selected-acc-info">
          <span class="selected-label">饰品:</span>
          <span class="selected-value">{{ selectedAccessories.length }}件</span>
        </div>
      </div>
      <div class="price-actions">
        <div class="price-summary">
          <span class="price-label">合计:</span>
          <span class="total-price">¥{{ totalPrice }}</span>
        </div>
        <button 
          class="pop-btn pop-btn-primary" 
          :class="{ disabled: !canBook }"
          :disabled="!canBook"
          @click="goToBooking"
        >
          <Icon name="booking" :size="18" color="white" />
          立即预约
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import api from '@/api'
import { useToastStore } from '@/stores/toast'

const router = useRouter()
const toastStore = useToastStore()

const categories = [
  { key: '', name: '全部', icon: 'grid' },
  { key: 'niche', name: '小众款式', icon: 'sparkles' },
  { key: 'ancient', name: '古风美甲', icon: 'gift' },
  { key: 'minimal', name: '简约美甲', icon: 'tag' },
]

const selectedCategory = ref('')
const styles = ref<any[]>([])
const colors = ref<any[]>([])
const accessories = ref<any[]>([])
const selectedStyle = ref<any>(null)
const selectedColor = ref<any>(null)
const selectedAccessories = ref<string[]>([])
const referenceImage = ref('')
const showAllStyles = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const displayStyles = computed(() => {
  let filtered = styles.value
  if (selectedCategory.value) {
    filtered = filtered.filter(s => s.category === selectedCategory.value)
  }
  return showAllStyles.value ? filtered : filtered.slice(0, 6)
})

const totalPrice = computed(() => {
  let total = selectedStyle.value ? selectedStyle.value.price : 0
  for (const accId of selectedAccessories.value) {
    const acc = accessories.value.find(a => a.id === accId)
    if (acc) total += acc.price
  }
  return total
})

const canBook = computed(() => !!selectedStyle.value)

async function fetchData() {
  try {
    const [stylesRes, colorsRes, accessoriesRes] = await Promise.all([
      api.get('/nail-styles'),
      api.get('/nail-styles/colors'),
      api.get('/nail-styles/accessories'),
    ])
    styles.value = stylesRes.data
    colors.value = colorsRes.data
    accessories.value = accessoriesRes.data
    
    if (styles.value.length === 0) {
      throw new Error('No data')
    }
  } catch (error) {
    console.error('Failed to fetch data from API, using mock data:', error)
    styles.value = getMockStyles()
    colors.value = getMockColors()
    accessories.value = getMockAccessories()
  }
}

function getMockStyles() {
  return [
    {
      id: '1',
      name: '星空渐变',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20starry%20sky%20gradient%20nail%20art%20design%20purple%20blue&image_size=square',
      category: 'niche',
      price: 298,
      duration: 90,
      description: '蓝紫色渐变搭配星星装饰',
      tags: ['星空', '渐变'],
      isPopular: true,
      isNew: false,
    },
    {
      id: '2',
      name: '古风牡丹',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20ancient%20style%20peony%20flower%20nail%20art%20red%20gold&image_size=square',
      category: 'ancient',
      price: 358,
      duration: 120,
      description: '传统工笔牡丹，优雅大方',
      tags: ['古风', '牡丹'],
      isPopular: true,
      isNew: false,
    },
    {
      id: '3',
      name: '极简法式',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20french%20tip%20nail%20design%20elegant%20white%20pink&image_size=square',
      category: 'minimal',
      price: 198,
      duration: 60,
      description: '经典法式，简约不简单',
      tags: ['法式', '简约'],
      isPopular: true,
      isNew: false,
    },
    {
      id: '4',
      name: '霓虹波普',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=neon%20pop%20art%20nail%20design%20bright%20colors%20geometric&image_size=square',
      category: 'niche',
      price: 328,
      duration: 100,
      description: '霓虹配色，波普艺术风格',
      tags: ['霓虹', '波普'],
      isPopular: false,
      isNew: true,
    },
    {
      id: '5',
      name: '山水云纹',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20landscape%20cloud%20pattern%20nail%20art%20ink%20wash%20style&image_size=square',
      category: 'ancient',
      price: 388,
      duration: 130,
      description: '水墨山水，东方韵味',
      tags: ['山水', '水墨'],
      isPopular: false,
      isNew: true,
    },
    {
      id: '6',
      name: '裸色果冻',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=nude%20jelly%20nail%20design%20transparent%20natural%20look&image_size=square',
      category: 'minimal',
      price: 168,
      duration: 50,
      description: '清透裸色，自然百搭',
      tags: ['裸色', '果冻'],
      isPopular: true,
      isNew: false,
    },
  ]
}

function getMockColors() {
  return [
    { id: '1', name: '经典红', hex: '#FF0000' },
    { id: '2', name: '樱花粉', hex: '#FFB6C1' },
    { id: '3', name: '天空蓝', hex: '#87CEEB' },
    { id: '4', name: '薄荷绿', hex: '#98FB98' },
    { id: '5', name: '柠檬黄', hex: '#FFFF00' },
    { id: '6', name: '薰衣草紫', hex: '#E6E6FA' },
    { id: '7', name: '蜜桃橙', hex: '#FFE5B4' },
    { id: '8', name: '深邃黑', hex: '#000000' },
    { id: '9', name: '珍珠白', hex: '#FFFAF0' },
    { id: '10', name: '金属银', hex: '#C0C0C0' },
  ]
}

function getMockAccessories() {
  return [
    {
      id: '1',
      name: '小碎钻',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=small%20rhinestone%20nail%20decoration%20sparkling&image_size=square',
      price: 20,
    },
    {
      id: '2',
      name: '珍珠',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pearl%20nail%20decoration%20elegant%20white&image_size=square',
      price: 15,
    },
    {
      id: '3',
      name: '金属链条',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=metal%20chain%20nail%20decoration%20gold%20punk&image_size=square',
      price: 30,
    },
    {
      id: '4',
      name: '蝴蝶贴纸',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=butterfly%20nail%20sticker%20colorful%20cute&image_size=square',
      price: 10,
    },
    {
      id: '5',
      name: '极光粉',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=aurora%20chrome%20powder%20nail%20effect%20iridescent&image_size=square',
      price: 25,
    },
    {
      id: '6',
      name: '立体小花',
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20flower%20nail%20decoration%20pink%20rose&image_size=square',
      price: 35,
    },
  ]
}

function selectCategory(category: string) {
  selectedCategory.value = category
}

function selectStyle(style: any) {
  selectedStyle.value = selectedStyle.value?.id === style.id ? null : style
}

function selectColor(color: any) {
  selectedColor.value = selectedColor.value?.id === color.id ? null : color
}

function toggleAccessory(accessory: any) {
  const index = selectedAccessories.value.indexOf(accessory.id)
  if (index > -1) {
    selectedAccessories.value.splice(index, 1)
  } else {
    selectedAccessories.value.push(accessory.id)
  }
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      referenceImage.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

function removeReferenceImage() {
  referenceImage.value = ''
  if (fileInput.value) fileInput.value.value = ''
}

function goToBooking() {
  if (!canBook.value) {
    toastStore.warning('请先选择一个款式')
    return
  }

  const params = new URLSearchParams()
  if (selectedStyle.value) {
    params.append('styleId', selectedStyle.value.id)
    params.append('styleName', selectedStyle.value.name)
    params.append('duration', selectedStyle.value.duration.toString())
    params.append('basePrice', selectedStyle.value.price.toString())
  }
  if (selectedColor.value) {
    params.append('colorHex', selectedColor.value.hex)
    params.append('colorName', selectedColor.value.name)
  }
  if (selectedAccessories.value.length > 0) {
    params.append('accessories', selectedAccessories.value.join(','))
  }
  if (referenceImage.value) {
    params.append('referenceImage', referenceImage.value)
  }
  params.append('totalPrice', totalPrice.value.toString())
  
  router.push(`/booking/new?${params.toString()}`)
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.home-page {
  padding-bottom: 20px;
}

.header-banner {
  background: var(--pop-pink);
  border-bottom: 4px solid var(--pop-black);
  padding: 20px 16px;
  position: relative;
  overflow: hidden;
}

.banner-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.banner-title {
  font-size: 24px;
  font-weight: 900;
  color: var(--pop-white);
  text-shadow: 2px 2px 0 var(--pop-black);
  margin: 0;
}

.banner-subtitle {
  font-size: 13px;
  color: var(--pop-white);
  font-weight: 600;
  margin: 0;
}

.banner-decoration {
  position: absolute;
  top: 12px;
  right: 16px;
  display: flex;
  gap: 6px;
}

.deco-dot {
  width: 12px;
  height: 12px;
  border: 2px solid var(--pop-black);
  border-radius: 50%;
}

.style-categories {
  margin: 16px 0;
}

.category-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 0;
  scrollbar-width: none;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.category-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
}

.category-btn.active {
  background: var(--pop-yellow);
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0px var(--pop-black);
}

.popular-styles {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pop-subtitle {
  font-size: 16px;
  font-weight: 900;
  margin: 0;
}

.more-link {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--pop-pink);
  font-weight: 700;
  cursor: pointer;
}

.styles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.style-card {
  cursor: pointer;
  overflow: hidden;
  transition: all 0.2s;
}

.style-card.selected {
  border-color: var(--pop-green);
  box-shadow: 0 0 0 3px var(--pop-green), 4px 4px 0 var(--pop-black);
}

.style-image {
  position: relative;
  height: 120px;
  overflow: hidden;
  border-bottom: 3px solid var(--pop-black);
}

.style-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.style-tags {
  position: absolute;
  top: 8px;
  left: 8px;
  display: flex;
  gap: 4px;
}

.pop-tag-orange {
  background: var(--pop-orange);
  color: var(--pop-white);
}

.pop-tag-pink {
  background: var(--pop-pink);
  color: var(--pop-white);
}

.selected-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
  background: var(--pop-white);
  border: 2px solid var(--pop-black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.style-info {
  padding: 10px;
}

.style-name {
  font-size: 14px;
  font-weight: 700;
  margin: 0 0 4px 0;
}

.style-desc {
  font-size: 11px;
  color: #666;
  margin: 0 0 8px 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.style-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.style-price {
  font-size: 16px;
  font-weight: 900;
  color: var(--pop-pink);
}

.style-duration {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #666;
}

.color-selection {
  margin-bottom: 20px;
}

.colors-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.color-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 8px 4px;
}

.color-item.selected {
  background: var(--pop-yellow);
  border: 2px solid var(--pop-black);
  border-radius: 12px;
}

.color-circle {
  width: 36px;
  height: 36px;
  border: 3px solid var(--pop-black);
  border-radius: 50%;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.color-name {
  font-size: 10px;
  font-weight: 600;
  text-align: center;
}

.accessory-selection {
  margin-bottom: 20px;
}

.accessories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.accessory-item {
  padding: 10px;
  cursor: pointer;
}

.accessory-item.selected {
  background: var(--pop-yellow);
}

.accessory-image-wrap {
  position: relative;
  margin-bottom: 8px;
}

.accessory-image {
  width: 100%;
  height: 56px;
  object-fit: cover;
  border: 2px solid var(--pop-black);
  border-radius: 8px;
}

.accessory-check {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px;
  height: 20px;
  background: var(--pop-green);
  border: 2px solid var(--pop-black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.accessory-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.accessory-name {
  font-size: 11px;
  font-weight: 700;
}

.accessory-price {
  font-size: 11px;
  color: var(--pop-pink);
  font-weight: 600;
}

.upload-section {
  margin-bottom: 20px;
}

.upload-area {
  padding: 24px;
  text-align: center;
  cursor: pointer;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.upload-text {
  font-size: 14px;
  font-weight: 700;
  margin: 0;
}

.upload-hint {
  font-size: 11px;
  color: #666;
  margin: 0;
}

.upload-preview {
  position: relative;
}

.upload-preview img {
  width: 100%;
  max-height: 160px;
  object-fit: cover;
  border-radius: 8px;
  border: 3px solid var(--pop-black);
}

.remove-btn {
  position: absolute;
  top: -10px;
  right: -10px;
  width: 28px;
  height: 28px;
  background: var(--pop-pink);
  border: 3px solid var(--pop-black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.bottom-spacer {
  height: 120px;
}

.action-bar {
  position: fixed;
  bottom: 70px;
  left: 0;
  right: 0;
  background: var(--pop-white);
  border-top: 4px solid var(--pop-black);
  padding: 12px 16px;
  z-index: 500;
}

.selection-summary {
  display: flex;
  gap: 16px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 2px dashed var(--pop-gray);
}

.selected-style-info,
.selected-acc-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.selected-label {
  font-size: 12px;
  color: #666;
}

.selected-value {
  font-size: 12px;
  font-weight: 700;
}

.price-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-summary {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.price-label {
  font-size: 13px;
  font-weight: 600;
}

.total-price {
  font-size: 22px;
  font-weight: 900;
  color: var(--pop-pink);
}

.pop-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 15px;
  font-weight: 700;
}

.pop-btn-primary.disabled {
  background: var(--pop-gray);
  cursor: not-allowed;
  opacity: 0.6;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 20px;
  text-align: center;
}

.empty-state p {
  font-size: 14px;
  color: #666;
  margin: 0;
}
</style>
