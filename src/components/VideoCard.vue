<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Video } from '@/mock/videos'
import { formatNumber, formatDate } from '@/utils'

const router = useRouter()

defineProps<{
  video: Video
}>()

const goPlay = (videoId: string) => {
  router.push(`/video/${videoId}`)
}

const goProfile = (userId: string) => {
  router.push(`/profile/${userId}`)
}
</script>

<template>
  <div class="video-card" @click="goPlay(video.id)">
    <div class="cover-wrap">
      <img :src="video.cover" :alt="video.title" class="cover" />
      <span class="duration">{{ video.duration }}</span>
      <span class="views">{{ formatNumber(video.viewCount) }}</span>
    </div>
    
    <div class="video-info">
      <h3 class="title">{{ video.title }}</h3>
      
      <div class="meta">
        <div class="uploader-info" @click.stop="goProfile(video.uploader.id)">
          <div class="avatar">
            <img :src="video.uploader.avatar" :alt="video.uploader.username" />
          </div>
          <span class="uploader-name">{{ video.uploader.username }}</span>
        </div>
        
        <div class="stats">
          <span class="stat-item">{{ formatNumber(video.viewCount) }}播放</span>
          <span class="stat-item">{{ formatNumber(video.danmakuCount || video.commentCount || 0) }}弹幕</span>
          <span class="stat-item">{{ formatDate(video.pubDate) }}</span>
        </div>
      </div>
      
      <div class="tags">
        <span v-for="tag in video.tags.slice(0, 3)" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.video-card {
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
  
  .cover-wrap {
    position: relative;
    width: 100%;
    padding-top: 56.25%;
    background-color: #F4F4F4;
    overflow: hidden;
    
    .cover {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }
    
    &:hover .cover {
      transform: scale(1.05);
    }
    
    .duration {
      position: absolute;
      bottom: 8px;
      right: 8px;
      padding: 2px 6px;
      background-color: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 12px;
      border-radius: 3px;
    }
    
    .views {
      position: absolute;
      bottom: 8px;
      left: 8px;
      padding: 2px 6px;
      background-color: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 12px;
      border-radius: 3px;
    }
  }
  
  .video-info {
    padding: 12px;
    
    .title {
      font-size: 14px;
      font-weight: 500;
      color: #18191C;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      margin: 0 0 8px 0;
      
      &:hover {
        color: #FB7299;
      }
    }
    
    .meta {
      display: flex;
      flex-direction: column;
      gap: 4px;
      
      .uploader-info {
        display: flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        
        .avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          overflow: hidden;
          
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
        
        .uploader-name {
          font-size: 12px;
          color: #6D757A;
          
          &:hover {
            color: #FB7299;
          }
        }
      }
      
      .stats {
        display: flex;
        gap: 12px;
        
        .stat-item {
          font-size: 12px;
          color: #9499A0;
        }
      }
    }
    
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
      
      .tag {
        padding: 2px 6px;
        background-color: #F4F4F4;
        color: #6D757A;
        font-size: 11px;
        border-radius: 3px;
        
        &:hover {
          background-color: rgba(251, 114, 153, 0.1);
          color: #FB7299;
        }
      }
    }
  }
}
</style>
