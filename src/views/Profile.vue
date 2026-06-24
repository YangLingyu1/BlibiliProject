<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
import VideoCard from '@/components/VideoCard.vue'
import { useUserStore } from '@/stores/user'
import { useVideoStore } from '@/stores/video'
import { formatNumber } from '@/utils'
import { User, Video, Heart, Users, Settings, Edit3, ChevronRight, Grid3X3, List } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const videoStore = useVideoStore()

const userId = computed(() => route.params.id as string)
const user = ref<any>(null)
const userVideos = ref<any[]>([])
const activeTab = ref('videos')
const viewMode = ref('grid')

const tabs = [
  { id: 'videos', name: '投稿', icon: Video },
  { id: 'likes', name: '点赞', icon: Heart },
]

onMounted(() => {
  const foundUser = userStore.getUserById(userId.value)
  if (foundUser) {
    user.value = foundUser
    userVideos.value = videoStore.videoList.filter(v => v.uploader.id === userId.value)
  }
})

const goEditProfile = () => {}
const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="profile-page">
    <TopNav />
    
    <div class="profile-content">
      <div class="profile-header">
        <div class="header-bg"></div>
        
        <div class="profile-info">
          <div class="avatar-section">
            <div class="avatar-wrap">
              <img :src="user?.avatar" :alt="user?.username" class="avatar" />
            </div>
            <button class="edit-btn" @click="goEditProfile">
              <Edit3 class="edit-icon" />
              <span>编辑资料</span>
            </button>
          </div>
          
          <div class="basic-info">
            <h1 class="username">{{ user?.username }}</h1>
            <p class="signature">{{ user?.signature || '暂无签名' }}</p>
            
            <div class="stats-row">
              <div class="stat-item">
                <span class="stat-value">{{ formatNumber(user?.following || 0) }}</span>
                <span class="stat-label">关注</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-value">{{ formatNumber(user?.followers || 0) }}</span>
                <span class="stat-label">粉丝</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-value">{{ formatNumber(user?.likes || 0) }}</span>
                <span class="stat-label">获赞</span>
              </div>
            </div>
          </div>
          
          <div class="action-section">
            <button class="follow-btn">+关注</button>
            <button class="message-btn">私信</button>
            <button class="more-btn">
              <Settings class="more-icon" />
            </button>
          </div>
        </div>
      </div>
      
      <div class="profile-body">
        <div class="tabs-bar">
          <div 
            v-for="tab in tabs" 
            :key="tab.id"
            class="tab-item"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            <component :is="tab.icon" class="tab-icon" />
            <span class="tab-name">{{ tab.name }}</span>
            <span v-if="tab.id === 'videos'" class="tab-count">{{ userVideos.length }}</span>
          </div>
        </div>
        
        <div class="content-area">
          <div class="content-header">
            <span class="content-title">
              {{ activeTab === 'videos' ? '投稿视频' : '点赞视频' }}
            </span>
            <div class="view-toggle">
              <button 
                class="view-btn" 
                :class="{ active: viewMode === 'grid' }"
                @click="viewMode = 'grid'"
              >
                <Grid3X3 class="view-icon" />
              </button>
              <button 
                class="view-btn" 
                :class="{ active: viewMode === 'list' }"
                @click="viewMode = 'list'"
              >
                <List class="view-icon" />
              </button>
            </div>
          </div>
          
          <div v-if="userVideos.length === 0" class="empty-state">
            <Video class="empty-icon" />
            <p class="empty-text">暂无视频内容</p>
          </div>
          
          <div v-else :class="['video-list', { 'grid-view': viewMode === 'grid', 'list-view': viewMode === 'list' }]">
            <VideoCard 
              v-for="video in userVideos" 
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
.profile-page {
  min-height: 100vh;
  background-color: #F4F4F4;
  
  .profile-content {
    .profile-header {
      position: relative;
      background-color: #fff;
      
      .header-bg {
        height: 200px;
        background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 50%, #FF758F 100%);
      }
      
      .profile-info {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 24px;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        margin-top: -100px;
        
        .avatar-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          
          .avatar-wrap {
            width: 160px;
            height: 160px;
            border-radius: 50%;
            border: 4px solid #fff;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            
            .avatar {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }
          
          .edit-btn {
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 8px 20px;
            background-color: #fff;
            border: 1px solid #E5E6EB;
            border-radius: 20px;
            font-size: 14px;
            color: #6D757A;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
              border-color: #FB7299;
              color: #FB7299;
            }
            
            .edit-icon {
              width: 14px;
              height: 14px;
            }
          }
        }
        
        .basic-info {
          flex: 1;
          padding-top: 24px;
          
          .username {
            font-size: 24px;
            font-weight: 600;
            color: #18191C;
            margin: 0 0 8px 0;
          }
          
          .signature {
            font-size: 14px;
            color: #6D757A;
            margin: 0 0 16px 0;
            line-height: 1.5;
          }
          
          .stats-row {
            display: flex;
            align-items: center;
            gap: 24px;
            
            .stat-item {
              display: flex;
              align-items: center;
              gap: 8px;
              
              .stat-value {
                font-size: 18px;
                font-weight: 600;
                color: #18191C;
              }
              
              .stat-label {
                font-size: 14px;
                color: #6D757A;
              }
            }
            
            .stat-divider {
              width: 1px;
              height: 20px;
              background-color: #E5E6EB;
            }
          }
        }
        
        .action-section {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 24px;
          
          .follow-btn {
            padding: 10px 32px;
            background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
            color: #fff;
            font-size: 14px;
            font-weight: 500;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
              opacity: 0.9;
            }
          }
          
          .message-btn {
            padding: 10px 32px;
            background-color: #fff;
            border: 1px solid #E5E6EB;
            color: #6D757A;
            font-size: 14px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
              border-color: #FB7299;
              color: #FB7299;
            }
          }
          
          .more-btn {
            width: 40px;
            height: 40px;
            background-color: #fff;
            border: 1px solid #E5E6EB;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: auto;
            
            .more-icon {
              width: 16px;
              height: 16px;
              color: #6D757A;
            }
          }
        }
      }
    }
    
    .profile-body {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
      
      .tabs-bar {
        display: flex;
        background-color: #fff;
        border-radius: 8px;
        padding: 4px;
        margin-bottom: 24px;
        
        .tab-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          font-size: 14px;
          color: #6D757A;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          
          .tab-icon {
            width: 16px;
            height: 16px;
          }
          
          .tab-count {
            padding: 2px 6px;
            background-color: #F4F4F4;
            color: #6D757A;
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
      
      .content-area {
        background-color: #fff;
        border-radius: 8px;
        padding: 20px;
        
        .content-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          
          .content-title {
            font-size: 16px;
            font-weight: 600;
            color: #18191C;
          }
          
          .view-toggle {
            display: flex;
            gap: 4px;
            
            .view-btn {
              width: 36px;
              height: 36px;
              background-color: #F4F4F4;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.2s;
              
              .view-icon {
                width: 16px;
                height: 16px;
                color: #6D757A;
              }
              
              &:hover {
                background-color: rgba(251, 114, 153, 0.1);
              }
              
              &.active {
                background-color: #FB7299;
                
                .view-icon {
                  color: #fff;
                }
              }
            }
          }
        }
        
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 0;
          
          .empty-icon {
            width: 64px;
            height: 64px;
            color: #E5E6EB;
            margin-bottom: 16px;
          }
          
          .empty-text {
            font-size: 14px;
            color: #9499A0;
          }
        }
        
        .video-list {
          &.grid-view {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 16px;
          }
          
          &.list-view {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
        }
      }
    }
  }
}
</style>