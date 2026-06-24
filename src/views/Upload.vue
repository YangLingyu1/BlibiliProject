<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import TopNav from '@/components/TopNav.vue'
import { useVideoStore } from '@/stores/video'
import { Upload as UploadIcon, Image, X, FileVideo, Eye, Save } from 'lucide-vue-next'

const router = useRouter()
const videoStore = useVideoStore()

const videoInput = ref<HTMLInputElement | null>(null)
const coverInput = ref<HTMLInputElement | null>(null)
const title = ref('')
const category = ref('')
const tags = ref('')
const description = ref('')
const videoFile = ref<File | null>(null)
const coverFile = ref<File | null>(null)
const coverPreview = ref('')
const uploadProgress = ref(0)
const isUploading = ref(false)

const handleVideoUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    videoFile.value = file
  }
}

const handleCoverUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    coverFile.value = file
    const reader = new FileReader()
    reader.onload = (e) => {
      coverPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const removeCover = () => {
  coverFile.value = null
  coverPreview.value = ''
}

const handleSubmit = async () => {
  if (!title.value.trim() || !videoFile.value) {
    return
  }
  
  isUploading.value = true
  uploadProgress.value = 0
  
  for (let i = 0; i <= 100; i += 10) {
    await new Promise(resolve => setTimeout(resolve, 300))
    uploadProgress.value = i
  }
  
  isUploading.value = false
  router.push('/')
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="upload-page">
    <TopNav />
    
    <div class="upload-content">
      <div class="upload-header">
        <button class="back-btn" @click="goBack">返回</button>
        <h1 class="page-title">发布视频</h1>
        <button class="publish-btn" @click="handleSubmit" :disabled="isUploading || !title.trim() || !videoFile">
          <Save class="publish-icon" />
          <span>{{ isUploading ? '发布中...' : '发布' }}</span>
        </button>
      </div>
      
      <div class="upload-form">
        <div class="form-section">
          <h2 class="section-title">视频上传</h2>
          
          <div class="upload-area" @click="videoInput?.click()">
            <input 
              ref="videoInput"
              type="file" 
              accept="video/*" 
              class="hidden-input"
              @change="handleVideoUpload"
            />
            
            <div v-if="!videoFile" class="upload-placeholder">
              <FileVideo class="upload-icon" />
              <span class="upload-text">点击或拖拽上传视频</span>
              <span class="upload-hint">支持 MP4, FLV, WebM 等格式</span>
            </div>
            
            <div v-else class="upload-preview">
              <div class="video-info">
                <FileVideo class="video-icon" />
                <span class="video-name">{{ videoFile.name }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="form-section">
          <h2 class="section-title">封面设置</h2>
          
          <div class="cover-upload" @click="coverInput?.click()">
            <input 
              ref="coverInput"
              type="file" 
              accept="image/*" 
              class="hidden-input"
              @change="handleCoverUpload"
            />
            
            <div v-if="!coverPreview" class="cover-placeholder">
              <Image class="cover-icon" />
              <span class="cover-text">上传封面</span>
              <span class="cover-hint">建议尺寸 1280x720</span>
            </div>
            
            <div v-else class="cover-preview-wrap">
              <img :src="coverPreview" class="cover-image" />
              <button class="remove-cover" @click.stop="removeCover">
                <X class="remove-icon" />
              </button>
            </div>
          </div>
        </div>
        
        <div class="form-section">
          <h2 class="section-title">基本信息</h2>
          
          <div class="form-item">
            <label class="form-label">标题</label>
            <input 
              type="text" 
              v-model="title"
              class="form-input"
              placeholder="请输入视频标题"
              maxlength="100"
            />
            <span class="input-hint">{{ title.length }}/100</span>
          </div>
          
          <div class="form-item">
            <label class="form-label">分区</label>
            <select v-model="category" class="form-select">
              <option value="">请选择分区</option>
              <option v-for="cat in videoStore.categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
          
          <div class="form-item">
            <label class="form-label">标签</label>
            <input 
              type="text" 
              v-model="tags"
              class="form-input"
              placeholder="多个标签用空格或逗号分隔"
            />
          </div>
          
          <div class="form-item">
            <label class="form-label">简介</label>
            <textarea 
              v-model="description"
              class="form-textarea"
              placeholder="请输入视频简介（选填）"
              rows="4"
            ></textarea>
          </div>
        </div>
        
        <div class="form-section">
          <h2 class="section-title">发布设置</h2>
          
          <div class="form-item">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" />
              <span>允许评论</span>
            </label>
          </div>
          
          <div class="form-item">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" />
              <span>允许弹幕</span>
            </label>
          </div>
          
          <div class="form-item">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" />
              <span>精选评论</span>
            </label>
          </div>
        </div>
        
        <div v-if="isUploading" class="upload-progress-section">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: `${uploadProgress}%` }"></div>
          </div>
          <span class="progress-text">{{ uploadProgress }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.upload-page {
  min-height: 100vh;
  background-color: #F4F4F4;
  
  .upload-content {
    max-width: 800px;
    margin: 0 auto;
    padding: 24px;
    
    .upload-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid #E5E6EB;
      
      .back-btn {
        padding: 8px 16px;
        background: transparent;
        border: 1px solid #E5E6EB;
        color: #6D757A;
        font-size: 14px;
        cursor: pointer;
        border-radius: 4px;
        transition: all 0.2s;
        
        &:hover {
          border-color: #FB7299;
          color: #FB7299;
        }
      }
      
      .page-title {
        font-size: 20px;
        font-weight: 600;
        color: #18191C;
        margin: 0;
      }
      
      .publish-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 24px;
        background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
        color: #fff;
        font-size: 14px;
        font-weight: 500;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.2s;
        
        &:hover:not(:disabled) {
          opacity: 0.9;
        }
        
        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .publish-icon {
          width: 16px;
          height: 16px;
        }
      }
    }
    
    .upload-form {
      background-color: #fff;
      border-radius: 8px;
      padding: 24px;
      
      .form-section {
        margin-bottom: 24px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .section-title {
          font-size: 16px;
          font-weight: 600;
          color: #18191C;
          margin: 0 0 16px 0;
          padding-bottom: 8px;
          border-bottom: 1px solid #E5E6EB;
        }
        
        .upload-area {
          border: 2px dashed #E5E6EB;
          border-radius: 8px;
          padding: 48px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          
          &:hover {
            border-color: #FB7299;
            background-color: rgba(251, 114, 153, 0.05);
          }
          
          .hidden-input {
            display: none;
          }
          
          .upload-placeholder {
            .upload-icon {
              width: 64px;
              height: 64px;
              color: #9499A0;
              margin-bottom: 16px;
            }
            
            .upload-text {
              display: block;
              font-size: 16px;
              color: #18191C;
              margin-bottom: 8px;
            }
            
            .upload-hint {
              font-size: 13px;
              color: #9499A0;
            }
          }
          
          .upload-preview {
            .video-info {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 12px;
              
              .video-icon {
                width: 48px;
                height: 48px;
                color: #FB7299;
              }
              
              .video-name {
                font-size: 14px;
                color: #18191C;
              }
            }
          }
        }
        
        .cover-upload {
          display: inline-block;
          border: 2px dashed #E5E6EB;
          border-radius: 8px;
          padding: 32px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          
          &:hover {
            border-color: #FB7299;
            background-color: rgba(251, 114, 153, 0.05);
          }
          
          .hidden-input {
            display: none;
          }
          
          .cover-placeholder {
            .cover-icon {
              width: 48px;
              height: 48px;
              color: #9499A0;
              margin-bottom: 12px;
            }
            
            .cover-text {
              display: block;
              font-size: 14px;
              color: #18191C;
              margin-bottom: 4px;
            }
            
            .cover-hint {
              font-size: 12px;
              color: #9499A0;
            }
          }
          
          .cover-preview-wrap {
            position: relative;
            width: 320px;
            height: 180px;
            
            .cover-image {
              width: 100%;
              height: 100%;
              object-fit: cover;
              border-radius: 4px;
            }
            
            .remove-cover {
              position: absolute;
              top: -12px;
              right: -12px;
              width: 28px;
              height: 28px;
              background-color: #FF5A5F;
              color: #fff;
              border: none;
              border-radius: 50%;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              
              .remove-icon {
                width: 14px;
                height: 14px;
              }
            }
          }
        }
        
        .form-item {
          margin-bottom: 16px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .form-label {
            display: block;
            font-size: 14px;
            color: #6D757A;
            margin-bottom: 8px;
          }
          
          .form-input {
            width: 100%;
            padding: 12px;
            border: 1px solid #E5E6EB;
            border-radius: 4px;
            font-size: 14px;
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.2s;
            
            &:focus {
              border-color: #FB7299;
            }
            
            &::placeholder {
              color: #9499A0;
            }
          }
          
          .input-hint {
            display: block;
            font-size: 12px;
            color: #9499A0;
            margin-top: 4px;
            text-align: right;
          }
          
          .form-select {
            width: 100%;
            padding: 12px;
            border: 1px solid #E5E6EB;
            border-radius: 4px;
            font-size: 14px;
            outline: none;
            box-sizing: border-box;
            background-color: #fff;
            
            &:focus {
              border-color: #FB7299;
            }
          }
          
          .form-textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #E5E6EB;
            border-radius: 4px;
            font-size: 14px;
            outline: none;
            box-sizing: border-box;
            resize: vertical;
            transition: border-color 0.2s;
            
            &:focus {
              border-color: #FB7299;
            }
            
            &::placeholder {
              color: #9499A0;
            }
          }
          
          .checkbox-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            color: #18191C;
            cursor: pointer;
            
            .form-checkbox {
              width: 18px;
              height: 18px;
              cursor: pointer;
            }
          }
        }
      }
      
      .upload-progress-section {
        margin-top: 24px;
        padding-top: 16px;
        border-top: 1px solid #E5E6EB;
        
        .progress-bar {
          height: 8px;
          background-color: #F4F4F4;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 8px;
          
          .progress-fill {
            height: 100%;
            background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
            border-radius: 4px;
            transition: width 0.3s;
          }
        }
        
        .progress-text {
          font-size: 14px;
          color: #FB7299;
          font-weight: 500;
        }
      }
    }
  }
}
</style>
