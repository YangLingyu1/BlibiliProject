<script setup lang="ts">import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import TopNav from '@/components/TopNav.vue';
import VideoCard from '@/components/VideoCard.vue';
import { useVideoStore } from '@/stores/video';
import { useUserStore } from '@/stores/user';
import { useCommentStore } from '@/stores/comment';
import { formatNumber, formatDate } from '@/utils';
import { ThumbsUp, Coins, Star, Share2, MessageCircle, Send, ChevronDown, ChevronUp, Volume2, VolumeX, Maximize, Minimize, Play, Pause, Settings, MonitorPlay } from 'lucide-vue-next';
const route = useRoute();
const router = useRouter();
const videoStore = useVideoStore();
const userStore = useUserStore();
const commentStore = useCommentStore();
const video = ref<any>(null);
const comments = ref<any[]>([]);
const isPlaying = ref(false);
const showControls = ref(true);
const progress = ref(0);
const currentTime = ref('00:00');
const duration = ref('00:00');
const isMuted = ref(false);
const isFullscreen = ref(false);
const commentInput = ref('');
const replyInput = ref('');
const replyingTo = ref<string | null>(null);
const showDanmaku = ref(true);
const danmakuList = ref<string[]>([
 '哈哈哈',
 '太精彩了！',
 'UP主辛苦了',
 '前方高能',
 '弹幕护体',
]);
const currentVideoId = computed(() => route.params.id as string);
const goProfile = (userId: string) => {
 router.push(`/profile/${userId}`);
};
const handleLike = () => {
 videoStore.likeVideo(currentVideoId.value);
};
const handleCoin = () => {
 videoStore.coinVideo(currentVideoId.value);
};
const handleFavorite = () => {
 videoStore.favoriteVideo(currentVideoId.value);
};
const handleShare = () => {
 videoStore.shareVideo(currentVideoId.value);
};
const handleComment = () => {
 if (!commentInput.value.trim() || !userStore.isLoggedIn)
 return;
 commentStore.addNewComment(currentVideoId.value, userStore.user, commentInput.value);
 commentInput.value = '';
 loadComments();
};
const handleReply = (commentId: string) => {
 if (!replyInput.value.trim() || !userStore.isLoggedIn)
 return;
 commentStore.addNewReply(commentId, userStore.user, replyInput.value);
 replyInput.value = '';
 replyingTo.value = null;
 loadComments();
};
const handleLikeComment = (commentId: string) => {
 commentStore.like(commentId);
};
const handleLikeReply = (commentId: string, replyId: string) => {
 commentStore.likeR(commentId, replyId);
};
const togglePlay = () => {
 isPlaying.value = !isPlaying.value;
};
const toggleMute = () => {
 isMuted.value = !isMuted.value;
};
const toggleFullscreen = () => {
 isFullscreen.value = !isFullscreen.value;
};
const toggleDanmaku = () => {
 showDanmaku.value = !showDanmaku.value;
};
const loadComments = () => {
 commentStore.setVideoId(currentVideoId.value);
 comments.value = [...commentStore.currentComments];
};
let controlsTimer: ReturnType<typeof setTimeout> | null = null;
const resetControlsTimer = () => {
 if (controlsTimer)
 clearTimeout(controlsTimer);
 showControls.value = true;
 controlsTimer = setTimeout(() => {
 if (isPlaying.value) {
 showControls.value = false;
 }
 }, 3000);
};
onMounted(() => {
 const vid = videoStore.getVideo(currentVideoId.value);
 if (vid) {
 video.value = vid;
 duration.value = vid.duration;
 }
 loadComments();
});
onUnmounted(() => {
 if (controlsTimer)
 clearTimeout(controlsTimer);
});
</script>

<template>
  <div class="video-play-page">
    <TopNav />
    
    <div class="play-content">
      <div class="main-section">
        <div class="player-container" @mousemove="resetControlsTimer">
          <div class="video-wrapper">
            <img :src="video?.cover" class="video-cover" />
            
            <div v-if="showDanmaku" class="danmaku-layer">
              <div 
                v-for="(danmaku, index) in danmakuList" 
                :key="index"
                class="danmaku-item"
                :style="{ top: `${(index % 5) * 20 + 10}%`, animationDelay: `${index * 2}s` }"
              >
                {{ danmaku }}
              </div>
            </div>
            
            <div class="play-overlay" v-show="!isPlaying">
              <button class="play-btn" @click="togglePlay">
                <Play class="play-icon" />
              </button>
            </div>
            
            <div class="controls-overlay" :class="{ hidden: !showControls }">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
                <div class="progress-thumb" :style="{ left: `${progress}%` }"></div>
              </div>
              
              <div class="controls-bar">
                <div class="controls-left">
                  <button class="control-btn" @click="togglePlay">
                    <Pause v-if="isPlaying" class="control-icon" />
                    <Play v-else class="control-icon" />
                  </button>
                  
                  <span class="time-display">{{ currentTime }} / {{ duration }}</span>
                </div>
                
                <div class="controls-center">
                  <button class="control-btn" @click="toggleDanmaku">
                    <MonitorPlay class="control-icon" />
                  </button>
                  
                  <button class="control-btn">
                    <Settings class="control-icon" />
                  </button>
                  
                  <button class="control-btn" @click="toggleMute">
                    <VolumeX v-if="isMuted" class="control-icon" />
                    <Volume2 v-else class="control-icon" />
                  </button>
                  
                  <button class="control-btn" @click="toggleFullscreen">
                    <Minimize v-if="isFullscreen" class="control-icon" />
                    <Maximize v-else class="control-icon" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="video-info-card">
          <h1 class="video-title">{{ video?.title }}</h1>
          
          <div class="video-stats">
            <span class="stat">{{ formatNumber(video?.viewCount) }}播放</span>
            <span class="stat">{{ formatNumber(video?.danmakuCount || 0) }}弹幕</span>
            <span class="stat">{{ formatDate(video?.pubDate) }}</span>
          </div>
          
          <div class="video-interactions">
            <div class="uploader-info" @click="goProfile(video?.uploader.id)">
              <div class="avatar-wrap">
                <img :src="video?.uploader.avatar" :alt="video?.uploader.username" />
              </div>
              <div class="uploader-detail">
                <span class="uploader-name">{{ video?.uploader.username }}</span>
                <span class="uploader-followers">{{ formatNumber(video?.uploader.followers) }}粉丝</span>
              </div>
              <button class="follow-btn">+关注</button>
            </div>
            
            <div class="action-buttons">
              <button class="action-btn like" @click="handleLike">
                <ThumbsUp class="action-icon" />
                <span>{{ formatNumber(video?.likeCount) }}</span>
              </button>
              
              <button class="action-btn coin" @click="handleCoin">
                <Coins class="action-icon" />
                <span>{{ formatNumber(video?.coinCount) }}</span>
              </button>
              
              <button class="action-btn favorite" @click="handleFavorite">
                <Star class="action-icon" />
                <span>{{ formatNumber(video?.favoriteCount) }}</span>
              </button>
              
              <button class="action-btn share" @click="handleShare">
                <Share2 class="action-icon" />
                <span>{{ formatNumber(video?.shareCount) }}</span>
              </button>
            </div>
          </div>
          
          <div class="video-tags">
            <span v-for="tag in video?.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
        
        <div class="comment-section">
          <div class="comment-header">
            <div class="comment-title">
              <MessageCircle class="comment-icon" />
              <span>评论</span>
              <span class="comment-count">{{ comments.length }}</span>
            </div>
          </div>
          
          <div class="comment-input-area">
            <div class="input-wrap">
              <div class="user-avatar">
                <img :src="userStore.user.avatar" :alt="userStore.user.username" />
              </div>
              <input 
                type="text" 
                v-model="commentInput"
                placeholder="发一条友善的评论"
                @keydown.enter="handleComment"
              />
              <button class="send-btn" @click="handleComment">
                <Send class="send-icon" />
              </button>
            </div>
          </div>
          
          <div class="comment-list">
            <div 
              v-for="comment in comments" 
              :key="comment.id"
              class="comment-item"
            >
              <div class="comment-avatar">
                <img :src="comment.user.avatar" :alt="comment.user.username" />
              </div>
              
              <div class="comment-content">
                <div class="comment-header">
                  <span class="comment-user">{{ comment.user.username }}</span>
                  <span class="comment-time">{{ comment.pubDate }}</span>
                </div>
                
                <p class="comment-text">{{ comment.content }}</p>
                
                <div class="comment-actions">
                  <button class="action-btn" @click="handleLikeComment(comment.id)">
                    <ThumbsUp class="action-icon" />
                    <span>{{ comment.likeCount }}</span>
                  </button>
                  
                  <button 
                    class="action-btn" 
                    @click="replyingTo = replyingTo === comment.id ? null : comment.id"
                  >
                    <MessageCircle class="action-icon" />
                    <span>回复</span>
                  </button>
                  
                  <span class="reply-count">{{ comment.replyCount }}回复</span>
                </div>
                
                <div v-if="replyingTo === comment.id" class="reply-input">
                  <input 
                    type="text" 
                    v-model="replyInput"
                    placeholder="回复 {{ comment.user.username }}"
                    @keydown.enter="handleReply(comment.id)"
                  />
                  <button class="reply-send" @click="handleReply(comment.id)">发送</button>
                </div>
                
                <div v-if="comment.replies.length > 0" class="reply-list">
                  <div 
                    v-for="reply in comment.replies" 
                    :key="reply.id"
                    class="reply-item"
                  >
                    <span class="reply-user">{{ reply.user.username }}</span>
                    <span class="reply-text">{{ reply.content }}</span>
                    <span class="reply-time">{{ reply.pubDate }}</span>
                    <button class="reply-like" @click="handleLikeReply(comment.id, reply.id)">
                      <ThumbsUp class="reply-icon" />
                      <span>{{ reply.likeCount }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="side-section">
        <h3 class="side-title">相关推荐</h3>
        <div class="related-videos">
          <VideoCard 
            v-for="vid in videoStore.videoList.filter(v => v.id !== currentVideoId).slice(0, 6)" 
            :key="vid.id" 
            :video="vid" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.video-play-page {
  min-height: 100vh;
  background-color: #F4F4F4;
  
  .play-content {
    display: flex;
    gap: 20px;
    max-width: 1440px;
    margin: 0 auto;
    padding: 20px;
    
    .main-section {
      flex: 1;
      
      .player-container {
        background-color: #000;
        border-radius: 8px;
        overflow: hidden;
        position: relative;
        
        .video-wrapper {
          position: relative;
          width: 100%;
          padding-top: 56.25%;
          
          .video-cover {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .danmaku-layer {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 80%;
            overflow: hidden;
            pointer-events: none;
            
            .danmaku-item {
              position: absolute;
              right: -100%;
              white-space: nowrap;
              color: #fff;
              font-size: 16px;
              font-weight: 500;
              text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
              animation: danmaku-scroll 8s linear forwards;
              
              @keyframes danmaku-scroll {
                from {
                  right: -100%;
                }
                to {
                  right: 100%;
                }
              }
            }
          }
          
          .play-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: rgba(0, 0, 0, 0.3);
            
            .play-btn {
              width: 80px;
              height: 80px;
              border-radius: 50%;
              background-color: rgba(255, 255, 255, 0.9);
              border: none;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.2s;
              
              &:hover {
                transform: scale(1.1);
                background-color: #FB7299;
                
                .play-icon {
                  color: #fff;
                }
              }
              
              .play-icon {
                width: 32px;
                height: 32px;
                color: #FB7299;
                margin-left: 4px;
              }
            }
          }
          
          .controls-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
            padding: 20px 16px 16px;
            transition: opacity 0.3s;
            
            &.hidden {
              opacity: 0;
              pointer-events: none;
            }
            
            .progress-bar {
              position: relative;
              height: 6px;
              background-color: rgba(255, 255, 255, 0.3);
              border-radius: 3px;
              margin-bottom: 12px;
              cursor: pointer;
              
              .progress-fill {
                height: 100%;
                background-color: #FB7299;
                border-radius: 3px;
              }
              
              .progress-thumb {
                position: absolute;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 14px;
                height: 14px;
                background-color: #fff;
                border-radius: 50%;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
              }
            }
            
            .controls-bar {
              display: flex;
              align-items: center;
              justify-content: space-between;
              
              .controls-left {
                display: flex;
                align-items: center;
                gap: 12px;
                
                .control-btn {
                  background: transparent;
                  border: none;
                  cursor: pointer;
                  
                  .control-icon {
                    width: 20px;
                    height: 20px;
                    color: #fff;
                  }
                }
                
                .time-display {
                  color: #fff;
                  font-size: 12px;
                }
              }
              
              .controls-center {
                display: flex;
                align-items: center;
                gap: 16px;
                
                .control-btn {
                  background: transparent;
                  border: none;
                  cursor: pointer;
                  
                  .control-icon {
                    width: 20px;
                    height: 20px;
                    color: #fff;
                  }
                }
              }
            }
          }
        }
      }
      
      .video-info-card {
        background-color: #fff;
        border-radius: 8px;
        padding: 20px;
        margin-top: 16px;
        
        .video-title {
          font-size: 18px;
          font-weight: 600;
          color: #18191C;
          margin: 0 0 12px 0;
          line-height: 1.4;
        }
        
        .video-stats {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
          
          .stat {
            font-size: 13px;
            color: #6D757A;
          }
        }
        
        .video-interactions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid #E5E6EB;
          
          .uploader-info {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
            
            .avatar-wrap {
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
            
            .uploader-detail {
              display: flex;
              flex-direction: column;
              
              .uploader-name {
                font-size: 14px;
                font-weight: 500;
                color: #18191C;
              }
              
              .uploader-followers {
                font-size: 12px;
                color: #9499A0;
              }
            }
            
            .follow-btn {
              padding: 6px 16px;
              background-color: #FB7299;
              color: #fff;
              font-size: 13px;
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
          
          .action-buttons {
            display: flex;
            gap: 24px;
            
            .action-btn {
              display: flex;
              align-items: center;
              gap: 6px;
              padding: 6px 12px;
              background: transparent;
              border: none;
              cursor: pointer;
              transition: all 0.2s;
              
              .action-icon {
                width: 20px;
                height: 20px;
              }
              
              span {
                font-size: 14px;
                color: #6D757A;
              }
              
              &.like:hover, &.like:active {
                color: #FB7299;
                .action-icon { color: #FB7299; }
              }
              
              &.coin:hover, &.coin:active {
                color: #F7BA1E;
                .action-icon { color: #F7BA1E; }
              }
              
              &.favorite:hover, &.favorite:active {
                color: #FB7299;
                .action-icon { color: #FB7299; }
              }
              
              &.share:hover, &.share:active {
                color: #00A1D6;
                .action-icon { color: #00A1D6; }
              }
            }
          }
        }
        
        .video-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 16px;
          
          .tag {
            padding: 4px 10px;
            background-color: rgba(251, 114, 153, 0.1);
            color: #FB7299;
            font-size: 12px;
            border-radius: 4px;
            cursor: pointer;
            
            &:hover {
              background-color: rgba(251, 114, 153, 0.2);
            }
          }
        }
      }
      
      .comment-section {
        background-color: #fff;
        border-radius: 8px;
        padding: 20px;
        margin-top: 16px;
        
        .comment-header {
          margin-bottom: 16px;
          
          .comment-title {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .comment-icon {
              width: 18px;
              height: 18px;
              color: #FB7299;
            }
            
            span {
              font-size: 16px;
              font-weight: 600;
              color: #18191C;
            }
            
            .comment-count {
              font-size: 14px;
              font-weight: normal;
              color: #9499A0;
            }
          }
        }
        
        .comment-input-area {
          margin-bottom: 20px;
          
          .input-wrap {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            background-color: #F4F4F4;
            border-radius: 8px;
            
            .user-avatar {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              overflow: hidden;
              flex-shrink: 0;
              
              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
            }
            
            input {
              flex: 1;
              padding: 8px 12px;
              border: none;
              background: transparent;
              font-size: 14px;
              outline: none;
              
              &::placeholder {
                color: #9499A0;
              }
            }
            
            .send-btn {
              padding: 8px 16px;
              background-color: #FB7299;
              color: #fff;
              border: none;
              border-radius: 4px;
              cursor: pointer;
              transition: all 0.2s;
              
              &:hover {
                background-color: #E5466E;
              }
              
              &:disabled {
                opacity: 0.5;
                cursor: not-allowed;
              }
              
              .send-icon {
                width: 16px;
                height: 16px;
              }
            }
          }
        }
        
        .comment-list {
          .comment-item {
            display: flex;
            gap: 12px;
            padding: 16px 0;
            border-bottom: 1px solid #E5E6EB;
            
            &:last-child {
              border-bottom: none;
            }
            
            .comment-avatar {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              overflow: hidden;
              flex-shrink: 0;
              
              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }
            }
            
            .comment-content {
              flex: 1;
              
              .comment-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 8px;
                
                .comment-user {
                  font-size: 13px;
                  font-weight: 500;
                  color: #18191C;
                }
                
                .comment-time {
                  font-size: 12px;
                  color: #9499A0;
                }
              }
              
              .comment-text {
                font-size: 14px;
                color: #18191C;
                line-height: 1.5;
                margin: 0 0 12px 0;
              }
              
              .comment-actions {
                display: flex;
                align-items: center;
                gap: 16px;
                
                .action-btn {
                  display: flex;
                  align-items: center;
                  gap: 4px;
                  background: transparent;
                  border: none;
                  cursor: pointer;
                  
                  .action-icon {
                    width: 14px;
                    height: 14px;
                    color: #9499A0;
                  }
                  
                  span {
                    font-size: 12px;
                    color: #9499A0;
                  }
                  
                  &:hover {
                    color: #FB7299;
                    .action-icon { color: #FB7299; }
                  }
                }
                
                .reply-count {
                  font-size: 12px;
                  color: #9499A0;
                  cursor: pointer;
                  
                  &:hover {
                    color: #FB7299;
                  }
                }
              }
              
              .reply-input {
                display: flex;
                gap: 8px;
                margin-top: 12px;
                padding: 12px;
                background-color: #F4F4F4;
                border-radius: 8px;
                
                input {
                  flex: 1;
                  padding: 6px 12px;
                  border: none;
                  background: transparent;
                  font-size: 13px;
                  outline: none;
                }
                
                .reply-send {
                  padding: 6px 12px;
                  background-color: #FB7299;
                  color: #fff;
                  font-size: 12px;
                  border: none;
                  border-radius: 4px;
                  cursor: pointer;
                }
              }
              
              .reply-list {
                margin-top: 12px;
                padding-left: 12px;
                border-left: 2px solid #E5E6EB;
                
                .reply-item {
                  display: flex;
                  align-items: flex-start;
                  gap: 8px;
                  padding: 8px 0;
                  
                  .reply-user {
                    font-size: 12px;
                    font-weight: 500;
                    color: #FB7299;
                    flex-shrink: 0;
                  }
                  
                  .reply-text {
                    font-size: 13px;
                    color: #18191C;
                    flex: 1;
                  }
                  
                  .reply-time {
                    font-size: 11px;
                    color: #9499A0;
                    flex-shrink: 0;
                  }
                  
                  .reply-like {
                    display: flex;
                    align-items: center;
                    gap: 2px;
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    flex-shrink: 0;
                    
                    .reply-icon {
                      width: 12px;
                      height: 12px;
                      color: #9499A0;
                    }
                    
                    span {
                      font-size: 11px;
                      color: #9499A0;
                    }
                    
                    &:hover {
                      color: #FB7299;
                      .reply-icon { color: #FB7299; }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    
    .side-section {
      width: 300px;
      flex-shrink: 0;
      
      .side-title {
        font-size: 14px;
        font-weight: 600;
        color: #18191C;
        margin: 0 0 12px 0;
      }
      
      .related-videos {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    }
  }
}
</style>
