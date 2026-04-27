<template>
  <div class="home-page">
    <div class="header-banner">
      <div class="banner-content">
        <h1 class="banner-title">💅 美甲上门</h1>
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
        <h2 class="pop-subtitle">🎨 款式分类</h2>
        <div class="category-grid">
          <div 
            v-for="cat in categories" 
            :key="cat.key"
            class="category-item pop-card"
            :class="{ active: selectedCategory === cat.key }"
            @click="selectCategory(cat.key)"
          >
            <span class="category-icon">{{ cat.icon }}</span>
            <span class="category-name">{{ cat.name }}</span>
          </div>
        </div>
      </section>

      <section class="popular-styles">
        <div class="section-header">
          <h2 class="pop-subtitle">🔥 热门款式</h2>
          <span class="more-link" @click="showAllStyles = !showAllStyles">
            {{ showAllStyles ? '收起' : '更多' }}
          </span>
        </div>
        <div class="styles-grid">
          <div 
            v-for="style in displayStyles" 
            :key="style.id"
            class="style-card pop-card"
            @click="selectStyle(style)"
          >
            <div class="style-image">
              <img :src="style.imageUrl" :alt="style.name" />
              <div class="style-tags">
                <span v-if="style.isPopular" class="pop-tag pop-tag-orange">热门</span>
                <span v-if="style.isNew" class="pop-tag pop-tag-pink">新品</span>
              </div>
            </div>
            <div class="style-info">
              <h3 class="style-name">{{ style.name }}</h3>
              <p class="style-desc">{{ style.description }}</p>
              <div class="style-meta">
                <span class="style-price">¥{{ style.price }}</span>
                <span class="style-duration">⏱️ {{ style.duration }}分钟</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="color-selection">
        <h2 class="pop-subtitle">🎨 颜色选择</h2>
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
            ></div>
            <span class="color-name">{{ color.name }}</span>
          </div>
        </div>
      </section>

      <section class="accessory-selection">
        <h2 class="pop-subtitle">✨ 饰品选择</h2>
        <div class="accessories-grid">
          <div 
            v-for="acc in accessories" 
            :key="acc.id"
            class="accessory-item pop-card"
            :class="{ selected: selectedAccessories.includes(acc.id) }"
            @click="toggleAccessory(acc)"
          >
            <img :src="acc.imageUrl" :alt="acc.name" class="accessory-image" />
            <div class="accessory-info">
              <span class="accessory-name">{{ acc.name }}</span>
              <span class="accessory-price">+¥{{ acc.price }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="upload-section">
        <h2 class="pop-subtitle">📷 上传参考图</h2>
        <div class="upload-area pop-card" @click="triggerUpload">
          <div v-if="!referenceImage" class="upload-placeholder">
            <span class="upload-icon">📷</span>
            <p class="upload-text">点击上传参考图片</p>
            <p class="upload-hint">美甲师可根据图片调整款式细节</p>
          </div>
          <div v-else class="upload-preview">
            <img :src="referenceImage" alt="参考图片" />
            <span class="remove-btn" @click.stop="removeReferenceImage">×</span>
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

      <div class="action-bar">
        <div class="price-summary">
          <span class="label">合计:</span>
          <span class="total-price">¥{{ totalPrice }}</span>
        </div>
        <button class="pop-btn pop-btn-primary" @click="goToBooking">
          立即预约
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/api'

const router = useRouter()

const categories = [
  { key: '', name: '全部', icon: '🌟' },
  { key: 'niche', name: '小众款式', icon: '🎭' },
  { key: 'ancient', name: '古风美甲', icon: '🏮' },
  { key: 'minimal', name: '简约美甲', icon: '✨' },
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
  selectedStyle.value = style
}

function selectColor(color: any) {
  selectedColor.value = color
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
  padding-bottom: 100px;
}

.header-banner {
  background: var(--pop-pink);
  border-bottom: 4px solid var(--pop-black);
  padding: 24px 16px;
  position: relative;
  overflow: hidden;
}

.banner-title {
  font-size: 32px;
  font-weight: 900;
  color: var(--pop-white);
  text-shadow: 3px 3px 0 var(--pop-black);
  margin-bottom: 8px;
}

.banner-subtitle {
  font-size: 16px;
  color: var(--pop-white);
  font-weight: 600;
}

.banner-decoration {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
}

.deco-dot {
  width: 16px;
  height: 16px;
  border: 2px solid var(--pop-black);
  border-radius: 50%;
}

.style-categories {
  margin-bottom: 24px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 8px;
  cursor: pointer;
}

.category-item.active {
  background: var(--pop-yellow);
  transform: translate(-2px, -2px);
  box-shadow: 6px 6px 0px var(--pop-black);
}

.category-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.category-name {
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

.popular-styles {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.more-link {
  font-size: 14px;
  color: var(--pop-pink);
  font-weight: 700;
  cursor: pointer;
}

.styles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.style-card {
  cursor: pointer;
  overflow: hidden;
}

.style-image {
  position: relative;
  height: 140px;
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

.style-info {
  padding: 12px;
}

.style-name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
}

.style-desc {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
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
  font-size: 18px;
  font-weight: 900;
  color: var(--pop-pink);
}

.style-duration {
  font-size: 12px;
  color: #666;
}

.color-selection {
  margin-bottom: 24px;
}

.colors-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.color-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 8px;
}

.color-item.selected {
  background: var(--pop-yellow);
  border: 2px solid var(--pop-black);
  border-radius: 8px;
}

.color-circle {
  width: 40px;
  height: 40px;
  border: 3px solid var(--pop-black);
  border-radius: 50%;
  margin-bottom: 4px;
}

.color-name {
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}

.accessory-selection {
  margin-bottom: 24px;
}

.accessories-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.accessory-item {
  padding: 12px;
  cursor: pointer;
}

.accessory-item.selected {
  background: var(--pop-yellow);
}

.accessory-image {
  width: 100%;
  height: 60px;
  object-fit: cover;
  border: 2px solid var(--pop-black);
  border-radius: 8px;
  margin-bottom: 8px;
}

.accessory-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.accessory-name {
  font-size: 12px;
  font-weight: 700;
}

.accessory-price {
  font-size: 12px;
  color: var(--pop-pink);
  font-weight: 600;
}

.upload-section {
  margin-bottom: 24px;
}

.upload-area {
  padding: 32px;
  text-align: center;
  cursor: pointer;
}

.upload-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 8px;
}

.upload-text {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 4px;
}

.upload-hint {
  font-size: 12px;
  color: #666;
}

.upload-preview {
  position: relative;
}

.upload-preview img {
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  border-radius: 8px;
  border: 3px solid var(--pop-black);
}

.remove-btn {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 32px;
  height: 32px;
  background: var(--pop-pink);
  border: 3px solid var(--pop-black);
  border-radius: 50%;
  font-size: 20px;
  font-weight: 700;
  color: var(--pop-white);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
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

.price-summary {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price-summary .label {
  font-size: 14px;
  font-weight: 600;
}

.total-price {
  font-size: 24px;
  font-weight: 900;
  color: var(--pop-pink);
}
</style>
