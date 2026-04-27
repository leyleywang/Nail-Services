import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Artist {
  id: string
  name: string
  avatar: string
  specialties: string[]
  experience: number
  rating: number
  reviewCount: number
  price: number
  distance: number
  status: 'available' | 'busy' | 'offline'
  description: string
  portfolios: Portfolio[]
  reviews: Review[]
}

export interface Portfolio {
  id: string
  title: string
  imageUrl: string
  description: string
}

export interface Review {
  id: string
  rating: number
  comment: string
  userName: string
  userAvatar: string
  nailStyle: string
  createdAt: string
}

function getMockArtists(): Artist[] {
  return [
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
      description: '简约风格专家，追求极致干净的美甲效果。3年从业经验，擅长各类日常简约款式。',
      portfolios: [
        {
          id: 'p1',
          title: '裸色果冻',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=nude%20jelly%20transparent%20nail%20design%20natural&image_size=square',
          description: '清透裸色，自然百搭',
        },
        {
          id: 'p2',
          title: '极简法式',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20french%20tip%20white%20line%20nail%20art&image_size=square',
          description: '经典法式，优雅大方',
        },
      ],
      reviews: [
        {
          id: 'r1',
          rating: 5,
          comment: '美甲师很细心，效果非常满意！价格也很实惠。',
          userName: '小燕',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20woman%20avatar%20friendly&image_size=square',
          nailStyle: '裸色果冻',
          createdAt: '2026-04-18',
        },
      ],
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
      description: '全能美甲师，10年经验，擅长各类高端定制。曾获得多项美甲大赛奖项，是众多明星的御用美甲师。',
      portfolios: [
        {
          id: 'p1',
          title: '山水云纹',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20landscape%20ink%20wash%20cloud%20pattern%20nail%20art&image_size=square',
          description: '水墨山水，东方韵味',
        },
        {
          id: 'p2',
          title: '霓虹波普',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=neon%20pop%20art%20bright%20colors%20geometric%20nail%20design&image_size=square',
          description: '霓虹配色，波普艺术风格',
        },
        {
          id: 'p3',
          title: '古风牡丹',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20peony%20flower%20gold%20chinese%20style%20nail%20art&image_size=square',
          description: '奢华牡丹，高贵典雅',
        },
        {
          id: 'p4',
          title: '金属朋克',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=metal%20chain%20punk%20rock%20nail%20design%20silver&image_size=square',
          description: '金属链条，朋克风十足',
        },
      ],
      reviews: [
        {
          id: 'r1',
          rating: 5,
          comment: '娜娜老师的技术真的太棒了！款式还原度100%，服务也非常好。虽然价格不便宜，但绝对值得！',
          userName: '小美',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20woman%20avatar%20stylish&image_size=square',
          nailStyle: '山水云纹',
          createdAt: '2026-04-10',
        },
        {
          id: 'r2',
          rating: 5,
          comment: '预约很难抢，但真的值得等待。做出来的效果比图片还好看！',
          userName: '琳达',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20woman%20avatar%20portrait&image_size=square',
          nailStyle: '霓虹波普',
          createdAt: '2026-04-05',
        },
      ],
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
      description: '新锐美甲师，创意无限，性价比超高。擅长小众创意款式，喜欢尝试各种新奇的美甲风格。',
      portfolios: [
        {
          id: 'p1',
          title: '霓虹波普',
          imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=neon%20bright%20pink%20yellow%20blue%20nail%20design&image_size=square',
          description: '霓虹配色，波普艺术风格',
        },
      ],
      reviews: [
        {
          id: 'r1',
          rating: 4,
          comment: '小晴很有创意，做出来的效果很惊喜！距离也很近，非常方便。',
          userName: '阿丽',
          userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20girl%20avatar%20smiling&image_size=square',
          nailStyle: '霓虹波普',
          createdAt: '2026-04-22',
        },
      ],
    },
  ]
}

export const useArtistStore = defineStore('artist', () => {
  const artists = ref<Artist[]>(getMockArtists())
  const selectedArtistId = ref<string | null>(null)

  const filteredArtists = computed(() => artists.value)

  const selectedArtist = computed(() => {
    if (!selectedArtistId.value) return null
    return artists.value.find(a => a.id === selectedArtistId.value) || null
  })

  function getArtistById(id: string): Artist | undefined {
    return artists.value.find(a => a.id === id)
  }

  function selectArtist(id: string) {
    selectedArtistId.value = id
  }

  function clearSelection() {
    selectedArtistId.value = null
  }

  function filterBySpecialty(specialty: string) {
    if (!specialty) return artists.value
    return artists.value.filter(a => a.specialties.includes(specialty))
  }

  function filterByDistance(maxDistance: number) {
    return artists.value.filter(a => a.distance <= maxDistance)
  }

  function getSpecialtyLabel(specialty: string): string {
    const map: Record<string, string> = {
      niche: '小众美甲',
      ancient: '古风美甲',
      minimal: '简约美甲',
    }
    return map[specialty] || specialty
  }

  function getTagClass(specialty: string): string {
    const map: Record<string, string> = {
      niche: 'pop-tag-pink',
      ancient: 'pop-tag-blue',
      minimal: 'pop-tag-green',
    }
    return map[specialty] || ''
  }

  function getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      available: '可预约',
      busy: '服务中',
      offline: '离线',
    }
    return map[status] || status
  }

  return {
    artists,
    filteredArtists,
    selectedArtistId,
    selectedArtist,
    getArtistById,
    selectArtist,
    clearSelection,
    filterBySpecialty,
    filterByDistance,
    getSpecialtyLabel,
    getTagClass,
    getStatusLabel,
  }
})
