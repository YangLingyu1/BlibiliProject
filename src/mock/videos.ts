import type { User } from './users'
import { users } from './users'

export interface Video {
  id: string
  title: string
  cover: string
  duration: string
  uploader: User
  viewCount: number
  danmakuCount: number
  commentCount: number
  likeCount: number
  coinCount: number
  favoriteCount: number
  shareCount: number
  pubDate: string
  tags: string[]
  category: string
}

export const categories = [
  { id: 'hot', name: '热门', icon: 'Flame' },
  { id: 'bangumi', name: '番剧', icon: 'Tv' },
  { id: 'domestic', name: '国创', icon: 'Film' },
  { id: 'music', name: '音乐', icon: 'Music' },
  { id: 'game', name: '游戏', icon: 'Gamepad2' },
  { id: 'tech', name: '科技', icon: 'Cpu' },
  { id: 'food', name: '美食', icon: 'UtensilsCrossed' },
  { id: 'life', name: '生活', icon: 'Home' },
  { id: 'dance', name: '舞蹈', icon: 'Dancing' },
  { id: 'fashion', name: '时尚', icon: 'Shirt' },
]

const randomUser = () => users[Math.floor(Math.random() * users.length)]

const randomCover = (index: number) => {
  const colors = ['#FB7299', '#648FFF', '#FF7D00', '#00D4AA', '#945DD6']
  const color = colors[index % colors.length]
  return `https://via.placeholder.com/360x202/${color}/ffffff?text=Video+${index}`
}

export const videos: Video[] = [
  {
    id: '1',
    title: '2024年最值得期待的科技新品发布！带你抢先看',
    cover: randomCover(1),
    duration: '15:30',
    uploader: users[1],
    viewCount: 2580000,
    danmakuCount: 56000,
    commentCount: 12000,
    likeCount: 125000,
    coinCount: 45000,
    favoriteCount: 32000,
    shareCount: 18000,
    pubDate: '2024-01-15',
    tags: ['科技', '新品', '评测'],
    category: 'tech',
  },
  {
    id: '2',
    title: '原神新版本攻略！草神纳西妲最强配队指南',
    cover: randomCover(2),
    duration: '22:45',
    uploader: users[3],
    viewCount: 4560000,
    danmakuCount: 123000,
    commentCount: 34000,
    likeCount: 289000,
    coinCount: 98000,
    favoriteCount: 67000,
    shareCount: 45000,
    pubDate: '2024-01-14',
    tags: ['原神', '攻略', '草神'],
    category: 'game',
  },
  {
    id: '3',
    title: '超治愈的猫咪日常！小橘猫的可爱瞬间合集',
    cover: randomCover(3),
    duration: '08:20',
    uploader: users[0],
    viewCount: 1890000,
    danmakuCount: 89000,
    commentCount: 23000,
    likeCount: 156000,
    coinCount: 32000,
    favoriteCount: 28000,
    shareCount: 56000,
    pubDate: '2024-01-13',
    tags: ['猫咪', '萌宠', '治愈'],
    category: 'life',
  },
  {
    id: '4',
    title: '东京奥运会开幕式精彩回顾，震撼全场！',
    cover: randomCover(4),
    duration: '35:12',
    uploader: users[0],
    viewCount: 8900000,
    danmakuCount: 234000,
    commentCount: 67000,
    likeCount: 456000,
    coinCount: 189000,
    favoriteCount: 156000,
    shareCount: 234000,
    pubDate: '2024-01-12',
    tags: ['奥运会', '开幕式', '精彩'],
    category: 'hot',
  },
  {
    id: '5',
    title: '自制美食教程：红烧肉的正宗做法，肥而不腻',
    cover: randomCover(5),
    duration: '12:30',
    uploader: users[2],
    viewCount: 1230000,
    danmakuCount: 45000,
    commentCount: 15000,
    likeCount: 89000,
    coinCount: 23000,
    favoriteCount: 45000,
    shareCount: 28000,
    pubDate: '2024-01-11',
    tags: ['美食', '教程', '红烧肉'],
    category: 'food',
  },
  {
    id: '6',
    title: '新番推荐：2024年最值得追的10部动画',
    cover: randomCover(6),
    duration: '18:45',
    uploader: users[4],
    viewCount: 3450000,
    danmakuCount: 98000,
    commentCount: 28000,
    likeCount: 234000,
    coinCount: 67000,
    favoriteCount: 89000,
    shareCount: 123000,
    pubDate: '2024-01-10',
    tags: ['新番', '推荐', '动画'],
    category: 'bangumi',
  },
  {
    id: '7',
    title: '超好听的古风歌曲翻唱，开口跪系列！',
    cover: randomCover(7),
    duration: '05:20',
    uploader: users[0],
    viewCount: 2340000,
    danmakuCount: 67000,
    commentCount: 18000,
    likeCount: 167000,
    coinCount: 45000,
    favoriteCount: 32000,
    shareCount: 89000,
    pubDate: '2024-01-09',
    tags: ['音乐', '翻唱', '古风'],
    category: 'music',
  },
  {
    id: '8',
    title: 'Vlog日常：周末去海边露营，享受惬意时光',
    cover: randomCover(8),
    duration: '10:15',
    uploader: users[5],
    viewCount: 789000,
    danmakuCount: 23000,
    commentCount: 8000,
    likeCount: 67000,
    coinCount: 15000,
    favoriteCount: 23000,
    shareCount: 34000,
    pubDate: '2024-01-08',
    tags: ['Vlog', '露营', '日常'],
    category: 'life',
  },
  {
    id: '9',
    title: '王者荣耀新英雄澜教学，手把手教你秀操作',
    cover: randomCover(9),
    duration: '25:30',
    uploader: users[3],
    viewCount: 5670000,
    danmakuCount: 156000,
    commentCount: 45000,
    likeCount: 345000,
    coinCount: 123000,
    favoriteCount: 78000,
    shareCount: 67000,
    pubDate: '2024-01-07',
    tags: ['王者荣耀', '教学', '澜'],
    category: 'game',
  },
  {
    id: '10',
    title: '中国风舞蹈《丽人行》，美到窒息！',
    cover: randomCover(10),
    duration: '06:45',
    uploader: users[0],
    viewCount: 3890000,
    danmakuCount: 134000,
    commentCount: 38000,
    likeCount: 289000,
    coinCount: 78000,
    favoriteCount: 67000,
    shareCount: 156000,
    pubDate: '2024-01-06',
    tags: ['舞蹈', '中国风', '丽人行'],
    category: 'dance',
  },
  {
    id: '11',
    title: 'iPhone 16深度评测：是否值得升级？',
    cover: randomCover(11),
    duration: '30:20',
    uploader: users[1],
    viewCount: 6780000,
    danmakuCount: 189000,
    commentCount: 56000,
    likeCount: 456000,
    coinCount: 156000,
    favoriteCount: 123000,
    shareCount: 189000,
    pubDate: '2024-01-05',
    tags: ['手机', '评测', 'iPhone'],
    category: 'tech',
  },
  {
    id: '12',
    title: '国创动画崛起！盘点那些惊艳的国产动漫',
    cover: randomCover(12),
    duration: '22:15',
    uploader: users[4],
    viewCount: 4560000,
    danmakuCount: 112000,
    commentCount: 32000,
    likeCount: 320000,
    coinCount: 89000,
    favoriteCount: 78000,
    shareCount: 145000,
    pubDate: '2024-01-04',
    tags: ['国创', '动漫', '推荐'],
    category: 'domestic',
  },
]

export const getVideoById = (id: string): Video | undefined => {
  return videos.find(v => v.id === id)
}

export const getVideosByCategory = (categoryId: string): Video[] => {
  if (categoryId === 'hot') {
    return videos.sort((a, b) => b.viewCount - a.viewCount).slice(0, 8)
  }
  return videos.filter(v => v.category === categoryId)
}

export const searchVideos = (keyword: string): Video[] => {
  const lowerKeyword = keyword.toLowerCase()
  return videos.filter(v => 
    v.title.toLowerCase().includes(lowerKeyword) ||
    v.tags.some(tag => tag.toLowerCase().includes(lowerKeyword)) ||
    v.uploader.username.toLowerCase().includes(lowerKeyword)
  )
}
