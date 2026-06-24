<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useVideoStore } from '@/stores/video'
import { Search as SearchIcon, TrendingUp, Clock, History, X, ArrowLeft } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const videoStore = useVideoStore()

const searchKeyword = ref('')
const searchResults = ref<any[]>([])
const activeTab = ref('video')
const showHistory = ref(true)

const hotKeywords = [
  { name: '2024年度总结', hot: true },
  { name: 'AI教程入门', hot: false },
  { name: '美食探店', hot: true },
  { name: '游戏攻略', hot: false },
  { name: '科技新品', hot: true },
  { name: '旅行vlog', hot: false },
]

const searchHistory = ref([
  '前端开发',
  'Vue3教程',
  'B站仿站',
  '美食制作',
])

const tabs = [
  { id: 'video', name: '视频', count: 0 },
  { id: 'user', name: '用户', count: 0 },
  { id: 'live', name: '直播', count: 0 },
]

const performSearch = () => {
  if (!searchKeyword.value.trim()) return
  
  searchResults.value = videoStore.search(searchKeyword.value)
  showHistory.value = false
  
  if (!searchHistory.value.includes(searchKeyword.value)) {
    searchHistory.value.unshift(searchKeyword.value)
    if (searchHistory.value.length > 10) {
      searchHistory.value.pop()
    }
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    performSearch()
  }
}

const clearHistory = () => {
  searchHistory.value = []
}

const searchKeywordItem = (keyword: string) => {
  searchKeyword.value = keyword
  performSearch()
}

const goBack = () => {
  router.back()
}

watch(() => route.query.keyword, (newKeyword) => {
  if (newKeyword) {
    searchKeyword.value = newKeyword as string
    performSearch()
  }
})

onMounted(() => {
  const keyword = route.query.keyword as string
  if (keyword) {
    searchKeyword.value = keyword
    performSearch()
  }
})
</script>

<template>
  <div class="search-page">
    <TopNav />
    
    <div class="search-content">
      <div class="search-header">
        <div class="search-box-wrap">
          <div class="search-input-wrap">
            <SearchIcon class="search-icon" />
            <input 
              type="text" 
              v-model="searchKeyword"
              class="search-input"
              placeholder="搜索你感兴趣的内容"
              @keydown="handleKeydown"
              @focus="showHistory = true"
            />
            <button v-if="searchKeyword" class="clear-btn" @click="searchKeyword = ''">
              <X class="clear-icon" />
            </button>
          </div>
          <button class="search-btn" @click="performSearch">搜索</button>
        </div>
      </div>
      
      <div class="search-body">
        <div v-if="showHistory && !searchResults.length" class="history-section">
          <div class="history-header">
            <div class="history-title">
              <History class="history-icon" />
              <span>搜索历史</span>
            </div>
            <button class="clear-history" @click="clearHistory">
              <X class="clear-icon" />
              <span>清空</span>
            </button>
          </div>
          
          <div v-if="searchHistory.length > 0" class="history-list">
            <span 
              v-for="keyword in searchHistory" 
              :key="keyword"
              class="history-item"
              @click="searchKeywordItem(keyword)"
            >
              {{ keyword }}
            </span>
          </div>
          
          <div class="hot-section">
            <div class="hot-header">
              <TrendingUp class="hot-icon" />
              <span>热门搜索</span>
            </div>
            <div class="hot-list">
              <span 
                v-for="(keyword, index) in hotKeywords" 
                :key="keyword.name"
                class="hot-item"
                :class="{ 'is-hot': keyword.hot }"
                @click="searchKeywordItem(keyword.name)"
              >
                <span class="hot-rank">{{ index + 1 }}</span>
                <span class="hot-name">{{ keyword.name }}</span>
                <span v-if="keyword.hot" class="hot-tag">热</span>
              </span>
            </div>
          </div>
        </div>
        
        <div v-else class="results-section">
          <div class="tabs-bar">
            <div 
              v-for="tab in tabs" 
              :key="tab.id"
              class="tab-item"
              :class="{ active: activeTab === tab.id }"
              @click="activeTab = tab.id"
            >
              <span>{{ tab.name }}</span>
              <span class="tab-count">{{ tab.id === 'video' ? searchResults.length : 0 }}</span>
            </div>
          </div>
          
          <div v-if="searchResults.length === 0" class="empty-results">
            <SearchIcon class="empty-icon" />
            <p class="empty-text">没有找到相关内容</p>
            <p class="empty-hint">换个关键词试试吧~</p>
          </div>
          
          <div v-else class="video-grid">
            <VideoCard 
              v-for="video in searchResults" 
              :key="video.id" 
              :video="video" 
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.search-page {
  min-height: 100vh;
  background-color: #F4F4F4;
  
  .search-content {
    .search-header {
      background-color: #fff;
      padding: 16px 24px;
      border-bottom: 1px solid #E5E6EB;
      
      .search-box-wrap {
        display: flex;
        gap: 12px;
        max-width: 800px;
        margin: 0 auto;
        
        .search-input-wrap {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          
          .search-icon {
            position: absolute;
            left: 16px;
            width: 18px;
            height: 18px;
            color: #9499A0;
          }
          
          .search-input {
            width: 100%;
            padding: 12px 48px;
            background-color: #F4F4F4;
            border: none;
            border-radius: 24px;
            font-size: 14px;
            outline: none;
            
            &:focus {
              background-color: #fff;
              box-shadow: 0 0 0 2px rgba(251, 114, 153, 0.2);
            }
            
            &::placeholder {
              color: #9499A0;
            }
          }
          
          .clear-btn {
            position: absolute;
            right: 16px;
            width: 24px;
            height: 24px;
            background: transparent;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            
            .clear-icon {
              width: 16px;
              height: 16px;
              color: #9499A0;
            }
            
            &:hover .clear-icon {
              color: #18191C;
            }
          }
        }
        
        .search-btn {
          padding: 12px 32px;
          background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          border: none;
          border-radius: 24px;
          cursor: pointer;
          transition: all 0.2s;
          
          &:hover {
            opacity: 0.9;
          }
        }
      }
    }
    
    .search-body {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
      
      .history-section {
        background-color: #fff;
        border-radius: 8px;
        padding: 20px;
        
        .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          
          .history-title {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .history-icon {
              width: 16px;
              height: 16px;
              color: #6D757A;
            }
            
            span {
              font-size: 14px;
              font-weight: 600;
              color: #18191C;
            }
          }
          
          .clear-history {
            display: flex;
            align-items: center;
            gap: 4px;
            background: transparent;
            border: none;
            cursor: pointer;
            
            .clear-icon {
              width: 14px;
              height: 14px;
              color: #9499A0;
            }
            
            span {
              font-size: 12px;
              color: #9499A0;
            }
            
            &:hover {
              .clear-icon, span {
                color: #FB7299;
              }
            }
          }
        }
        
        .history-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
          
          .history-item {
            padding: 6px 12px;
            background-color: #F4F4F4;
            color: #6D757A;
            font-size: 13px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
              background-color: rgba(251, 114, 153, 0.1);
              color: #FB7299;
            }
          }
        }
        
        .hot-section {
          .hot-header {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 12px;
            
            .hot-icon {
              width: 16px;
              height: 16px;
              color: #FF5A5F;
            }
            
            span {
              font-size: 14px;
              font-weight: 600;
              color: #18191C;
            }
          }
          
          .hot-list {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            
            .hot-item {
              display: flex;
              align-items: center;
              gap: 6px;
              padding: 6px 12px;
              background-color: #F4F4F4;
              border-radius: 4px;
              cursor: pointer;
              transition: all 0.2s;
              
              &:hover {
                background-color: rgba(251, 114, 153, 0.1);
              }
              
              &.is-hot {
                background-color: rgba(255, 90, 95, 0.1);
                
                .hot-name {
                  color: #FF5A5F;
                }
              }
              
              .hot-rank {
                width: 20px;
                font-size: 13px;
                font-weight: 600;
                color: #9499A0;
                text-align: center;
                
                &:nth-child(1) { color: #FF5A5F; }
                &:nth-child(2) { color: #FF8C00; }
                &:nth-child(3) { color: #FFB700; }
              }
              
              .hot-name {
                font-size: 13px;
                color: #6D757A;
              }
              
              .hot-tag {
                padding: 1px 4px;
                background-color: #FF5A5F;
                color: #fff;
                font-size: 10px;
                border-radius: 2px;
              }
            }
          }
        }
      }
      
      .results-section {
        .tabs-bar {
          display: flex;
          background-color: #fff;
          border-radius: 8px;
          padding: 4px;
          margin-bottom: 20px;
          
          .tab-item {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 10px 24px;
            font-size: 14px;
            color: #6D757A;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s;
            
            .tab-count {
              padding: 2px 6px;
              background-color: #F4F4F4;
              color: #9499A0;
              font-size: 12px;
              border-radius: 10px;
            }
            
            &:hover {
              background-color: rgba(251, 114, 153, 0.1);
              color: #FB7299;
            }
            
            &.active {
              background-color: #FB7299;
              color: #fff;
              
              .tab-count {
                background-color: rgba(255, 255, 255, 0.3);
                color: #fff;
              }
            }
          }
        }
        
        .empty-results {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 0;
          
          .empty-icon {
            width: 80px;
            height: 80px;
            color: #E5E6EB;
            margin-bottom: 20px;
          }
          
          .empty-text {
            font-size: 18px;
            color: #6D757A;
            margin: 0 0 8px 0;
          }
          
          .empty-hint {
            font-size: 14px;
            color: #9499A0;
            margin: 0;
          }
        }
        
        .video-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }
      }
    }
  }
}
</style>