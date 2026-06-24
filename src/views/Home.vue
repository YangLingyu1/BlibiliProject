<script setup lang="ts">
import { ref, computed } from 'vue'
import TopNav from '@/components/TopNav.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useVideoStore } from '@/stores/video'
import { useUserStore } from '@/stores/user'
import { Flame, TrendingUp, Award, Clock, ChevronRight } from 'lucide-vue-next'

const videoStore = useVideoStore()
const userStore = useUserStore()

const currentCategory = ref('hot')

const setCategory = (categoryId: string) => {
  currentCategory.value = categoryId
  videoStore.setCategory(categoryId)
}

const currentCategoryName = computed(() => {
  const cat = videoStore.categories.find(c => c.id === currentCategory.value)
  return cat?.name || '热门'
})

const hotVideos = computed(() => {
  return [...videoStore.videoList]
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 5)
})
</script>

<template>
  <div class="home-page">
    <TopNav />
    
    <div class="home-content">
      <div class="left-sidebar">
        <div class="side-section">
          <h3 class="section-title">热门推荐</h3>
          <div class="hot-list">
            <div 
              v-for="(video, index) in hotVideos" 
              :key="video.id"
              class="hot-item"
              :class="{ 'top-three': index < 3 }"
            >
              <span class="rank" :class="`rank-${index + 1}`">{{ index + 1 }}</span>
              <div class="hot-info">
                <span class="hot-title">{{ video.title }}</span>
                <span class="hot-views">{{ (video.viewCount / 10000).toFixed(1) }}万</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="side-section">
          <h3 class="section-title">最新投稿</h3>
          <div class="new-list">
            <div 
              v-for="video in videoStore.videoList.slice(0, 5)" 
              :key="video.id"
              class="new-item"
            >
              <img :src="video.cover" :alt="video.title" class="new-cover" />
              <div class="new-info">
                <span class="new-title">{{ video.title }}</span>
                <span class="new-uploader">{{ video.uploader.username }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="side-section">
          <h3 class="section-title">排行榜</h3>
          <div class="ranking-tabs">
            <button class="rank-tab active">全站</button>
            <button class="rank-tab">动画</button>
            <button class="rank-tab">游戏</button>
            <button class="rank-tab">音乐</button>
          </div>
          <div class="rank-list">
            <div 
              v-for="(video, index) in hotVideos.slice(0, 3)" 
              :key="video.id"
              class="rank-item"
            >
              <div class="rank-num" :class="`rank-${index + 1}`">{{ index + 1 }}</div>
              <img :src="video.cover" :alt="video.title" class="rank-cover" />
              <div class="rank-info">
                <span class="rank-title">{{ video.title }}</span>
                <span class="rank-views">{{ (video.viewCount / 10000).toFixed(1) }}万播放</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="main-content">
        <div class="category-tabs">
          <div 
            v-for="cat in videoStore.categories" 
            :key="cat.id"
            class="cat-tab"
            :class="{ active: currentCategory === cat.id }"
            @click="setCategory(cat.id)"
          >
            <span>{{ cat.name }}</span>
          </div>
          <button class="more-cats">
            <span>更多</span>
            <ChevronRight class="more-icon" />
          </button>
        </div>
        
        <div class="video-grid">
          <VideoCard 
            v-for="video in videoStore.filteredVideos" 
            :key="video.id" 
            :video="video" 
          />
        </div>
        
        <div class="load-more">
          <button class="load-btn">加载更多</button>
        </div>
      </div>
      
      <div class="right-sidebar">
        <div class="live-section">
          <div class="live-header">
            <Flame class="live-icon" />
            <span class="live-title">直播</span>
            <button class="live-more">更多</button>
          </div>
          <div class="live-list">
            <div class="live-item" v-for="i in 5" :key="i">
              <div class="live-cover">
                <div class="live-badge">直播中</div>
              </div>
              <div class="live-info">
                <span class="live-name">主播{{ i }}</span>
                <span class="live-viewers">{{ (Math.random() * 10 + 1).toFixed(1) }}万观看</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="quick-entry">
          <div class="entry-header">
            <span class="entry-title">快速入口</span>
          </div>
          <div class="entry-grid">
            <div class="entry-item">
              <TrendingUp class="entry-icon" />
              <span>排行榜</span>
            </div>
            <div class="entry-item">
              <Award class="entry-icon" />
              <span>活动中心</span>
            </div>
            <div class="entry-item">
              <Clock class="entry-icon" />
              <span>投稿日历</span>
            </div>
            <div class="entry-item">
              <Flame class="entry-icon" />
              <span>热门话题</span>
            </div>
          </div>
        </div>
        
        <div class="follow-section">
          <div class="follow-header">
            <span class="follow-title">关注的UP主</span>
            <button class="follow-more">查看全部</button>
          </div>
          <div class="follow-list">
            <div 
              v-for="user in userStore.getUserById('1') ? [userStore.getUserById('1')] : []" 
              :key="user?.id"
              class="follow-item"
            >
              <div class="follow-avatar">
                <img :src="user?.avatar" :alt="user?.username" />
              </div>
              <div class="follow-info">
                <span class="follow-name">{{ user?.username }}</span>
                <span class="follow-desc">{{ user?.signature }}</span>
              </div>
              <button class="follow-btn">+关注</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background-color: #F4F4F4;
  
  .home-content {
    display: flex;
    gap: 20px;
    max-width: 1440px;
    margin: 0 auto;
    padding: 20px;
    
    .left-sidebar {
      width: 200px;
      flex-shrink: 0;
      
      .side-section {
        background-color: #fff;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 16px;
        
        .section-title {
          font-size: 14px;
          font-weight: 600;
          color: #18191C;
          margin: 0 0 12px 0;
        }
        
        .hot-list {
          .hot-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 0;
            cursor: pointer;
            transition: background-color 0.2s;
            border-radius: 4px;
            
            &:hover {
              background-color: #F4F4F4;
            }
            
            &.top-three .rank {
              font-size: 14px;
              font-weight: bold;
            }
            
            .rank {
              width: 24px;
              font-size: 12px;
              color: #9499A0;
              text-align: center;
              
              &.rank-1 { color: #FF5A5F; }
              &.rank-2 { color: #FF8C00; }
              &.rank-3 { color: #FFB700; }
            }
            
            .hot-info {
              flex: 1;
              min-width: 0;
              
              .hot-title {
                display: block;
                font-size: 12px;
                color: #18191C;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                
                &:hover {
                  color: #FB7299;
                }
              }
              
              .hot-views {
                font-size: 11px;
                color: #9499A0;
              }
            }
          }
        }
        
        .new-list {
          .new-item {
            display: flex;
            gap: 8px;
            padding: 8px 0;
            cursor: pointer;
            
            .new-cover {
              width: 60px;
              height: 40px;
              border-radius: 4px;
              object-fit: cover;
            }
            
            .new-info {
              flex: 1;
              min-width: 0;
              
              .new-title {
                display: block;
                font-size: 12px;
                color: #18191C;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                
                &:hover {
                  color: #FB7299;
                }
              }
              
              .new-uploader {
                font-size: 11px;
                color: #9499A0;
              }
            }
          }
        }
        
        .ranking-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
          
          .rank-tab {
            padding: 4px 8px;
            font-size: 12px;
            color: #6D757A;
            border: none;
            background: transparent;
            cursor: pointer;
            border-radius: 4px;
            transition: all 0.2s;
            
            &:hover {
              background-color: #F4F4F4;
              color: #FB7299;
            }
            
            &.active {
              background-color: #FB7299;
              color: #fff;
            }
          }
        }
        
        .rank-list {
          .rank-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 0;
            cursor: pointer;
            
            .rank-num {
              width: 20px;
              font-size: 16px;
              font-weight: bold;
              text-align: center;
              
              &.rank-1 { color: #FF5A5F; }
              &.rank-2 { color: #FF8C00; }
              &.rank-3 { color: #FFB700; }
            }
            
            .rank-cover {
              width: 80px;
              height: 45px;
              border-radius: 4px;
              object-fit: cover;
            }
            
            .rank-info {
              flex: 1;
              
              .rank-title {
                display: block;
                font-size: 12px;
                color: #18191C;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                
                &:hover {
                  color: #FB7299;
                }
              }
              
              .rank-views {
                font-size: 11px;
                color: #9499A0;
              }
            }
          }
        }
      }
    }
    
    .main-content {
      flex: 1;
      
      .category-tabs {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 16px;
        background-color: #fff;
        border-radius: 8px;
        margin-bottom: 16px;
        
        .cat-tab {
          padding: 6px 12px;
          font-size: 14px;
          color: #6D757A;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.2s;
          
          &:hover {
            background-color: #F4F4F4;
            color: #FB7299;
          }
          
          &.active {
            background-color: #FB7299;
            color: #fff;
          }
        }
        
        .more-cats {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 8px;
          font-size: 12px;
          color: #9499A0;
          border: none;
          background: transparent;
          cursor: pointer;
          
          &:hover {
            color: #FB7299;
          }
          
          .more-icon {
            width: 14px;
            height: 14px;
          }
        }
      }
      
      .video-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 16px;
      }
      
      .load-more {
        text-align: center;
        padding: 20px;
        
        .load-btn {
          padding: 10px 32px;
          background-color: #fff;
          border: 1px solid #E5E6EB;
          color: #6D757A;
          font-size: 14px;
          cursor: pointer;
          border-radius: 20px;
          transition: all 0.2s;
          
          &:hover {
            border-color: #FB7299;
            color: #FB7299;
          }
        }
      }
    }
    
    .right-sidebar {
      width: 280px;
      flex-shrink: 0;
      
      .live-section {
        background-color: #fff;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 16px;
        
        .live-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          
          .live-icon {
            width: 16px;
            height: 16px;
            color: #FB7299;
          }
          
          .live-title {
            font-size: 14px;
            font-weight: 600;
            color: #18191C;
          }
          
          .live-more {
            margin-left: auto;
            font-size: 12px;
            color: #6D757A;
            border: none;
            background: transparent;
            cursor: pointer;
            
            &:hover {
              color: #FB7299;
            }
          }
        }
        
        .live-list {
          .live-item {
            display: flex;
            gap: 10px;
            padding: 8px 0;
            cursor: pointer;
            
            .live-cover {
              width: 80px;
              height: 50px;
              background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
              border-radius: 4px;
              position: relative;
              
              .live-badge {
                position: absolute;
                top: 4px;
                left: 4px;
                padding: 1px 4px;
                background-color: #FF5A5F;
                color: #fff;
                font-size: 10px;
                border-radius: 2px;
              }
            }
            
            .live-info {
              flex: 1;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              
              .live-name {
                font-size: 12px;
                color: #18191C;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
              
              .live-viewers {
                font-size: 11px;
                color: #FF5A5F;
              }
            }
          }
        }
      }
      
      .quick-entry {
        background-color: #fff;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 16px;
        
        .entry-header {
          margin-bottom: 12px;
          
          .entry-title {
            font-size: 14px;
            font-weight: 600;
            color: #18191C;
          }
        }
        
        .entry-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          
          .entry-item {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px;
            background-color: #F7F7F7;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
              background-color: rgba(251, 114, 153, 0.1);
            }
            
            .entry-icon {
              width: 20px;
              height: 20px;
              color: #FB7299;
            }
            
            span {
              font-size: 12px;
              color: #6D757A;
            }
          }
        }
      }
      
      .follow-section {
        background-color: #fff;
        border-radius: 8px;
        padding: 16px;
        
        .follow-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          
          .follow-title {
            font-size: 14px;
            font-weight: 600;
            color: #18191C;
          }
          
          .follow-more {
            font-size: 12px;
            color: #6D757A;
            border: none;
            background: transparent;
            cursor: pointer;
            
            &:hover {
              color: #FB7299;
            }
          }
        }
        
        .follow-list {
          .follow-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px 0;
            
            .follow-avatar {
              width: 48px;
              height: 48px;
              border-radius: 50%;
              overflow: hidden;
              
              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
            }
            
            .follow-info {
              flex: 1;
              
              .follow-name {
                display: block;
                font-size: 13px;
                font-weight: 500;
                color: #18191C;
              }
              
              .follow-desc {
                font-size: 11px;
                color: #9499A0;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
            }
            
            .follow-btn {
              padding: 4px 12px;
              background-color: #FB7299;
              color: #fff;
              font-size: 12px;
              font-weight: 500;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              transition: all 0.2s;
              
              &:hover {
                background-color: #E5466E;
              }
            }
          }
        }
      }
    }
  }
}
</style>
