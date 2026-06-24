<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useVideoStore } from '@/stores/video'
import { formatNumber } from '@/utils'
import { Flame, Tv, Film, Music, Gamepad2, Cpu, UtensilsCrossed, Home, Sparkles, Shirt, Search, Upload, Bell, User, LogOut } from 'lucide-vue-next'

const router = useRouter()
const userStore = useUserStore()
const videoStore = useVideoStore()

const searchKeyword = ref('')
const showCategories = ref(false)

const iconMap: Record<string, unknown> = {
  Flame,
  Tv,
  Film,
  Music,
  Gamepad2,
  Cpu,
  UtensilsCrossed,
  Home,
  Sparkles,
  Shirt,
}

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push(`/search?keyword=${encodeURIComponent(searchKeyword.value.trim())}`)
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    handleSearch()
  }
}

const goHome = () => {
  router.push('/')
}

const goUpload = () => {
  router.push('/upload')
}

const goProfile = () => {
  router.push(`/profile/${userStore.user.id}`)
}

const handleLogout = () => {
  userStore.logout()
  router.push('/')
}

const handleCategoryClick = (categoryId: string) => {
  videoStore.setCategory(categoryId)
  showCategories.value = false
  router.push('/')
}

const handleMouseEnter = () => {
  showCategories.value = true
}

const handleMouseLeave = () => {
  showCategories.value = false
}

onMounted(() => {
  userStore.initFromStorage()
})

onUnmounted(() => {})
</script>

<template>
  <header class="top-nav">
    <div class="top-nav-content">
      <div class="top-nav-left">
        <div class="logo" @click="goHome">
          <div class="logo-icon"></div>
          <span class="logo-text">哔哩哔哩</span>
        </div>
        
        <div class="main-menu">
          <div 
            class="menu-item active"
            @click="goHome"
          >
            <span>首页</span>
          </div>
          
          <div 
            class="menu-item categories"
            @mouseenter="handleMouseEnter"
            @mouseleave="handleMouseLeave"
          >
            <span>分区</span>
            <i class="arrow">▼</i>
            
            <div v-show="showCategories" class="categories-dropdown">
              <div 
                v-for="cat in videoStore.categories" 
                :key="cat.id"
                class="category-item"
                @click="handleCategoryClick(cat.id)"
              >
                <component :is="iconMap[cat.icon]" class="category-icon" />
                <span>{{ cat.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="top-nav-center">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchKeyword"
            placeholder="搜索"
            @keydown="handleKeydown"
          />
          <button class="search-btn" @click="handleSearch">
            <Search class="search-icon" />
          </button>
        </div>
      </div>
      
      <div class="top-nav-right">
        <button class="nav-btn upload" @click="goUpload">
          <Upload class="nav-icon" />
          <span>投稿</span>
        </button>
        
        <button class="nav-btn">
          <Bell class="nav-icon" />
        </button>
        
        <div v-if="userStore.isLoggedIn" class="user-menu">
          <div class="user-info" @click="goProfile">
            <div class="avatar-wrap">
              <img :src="userStore.user.avatar" :alt="userStore.user.username" />
            </div>
            <span class="username">{{ userStore.user.username }}</span>
            <span class="likes">{{ formatNumber(userStore.user.likes) }}获赞</span>
          </div>
          
          <button class="logout-btn" @click="handleLogout">
            <LogOut class="logout-icon" />
            <span>退出登录</span>
          </button>
        </div>
        
        <div v-else class="auth-btns">
          <button class="login-btn" @click="router.push('/login')">登录</button>
          <button class="register-btn" @click="router.push('/register')">注册</button>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #E5E6EB;
  
  .top-nav-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 50px;
    padding: 0 24px;
    max-width: 1440px;
    margin: 0 auto;
  }
  
  .top-nav-left {
    display: flex;
    align-items: center;
    gap: 24px;
    
    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      
      .logo-icon {
        width: 30px;
        height: 30px;
        background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
        border-radius: 5px;
        position: relative;
        
        &::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 18px;
          height: 18px;
          background-color: #fff;
          border-radius: 3px;
        }
        
        &::after {
          content: 'B';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 12px;
          font-weight: bold;
          color: #FB7299;
        }
      }
      
      .logo-text {
        font-size: 20px;
        font-weight: bold;
        color: #FB7299;
      }
    }
    
    .main-menu {
      display: flex;
      align-items: center;
      gap: 16px;
      
      .menu-item {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 8px 16px;
        font-size: 14px;
        color: #18191C;
        cursor: pointer;
        border-radius: 20px;
        transition: all 0.2s;
        
        &:hover {
          background-color: #F4F4F4;
        }
        
        &.active {
          background-color: #FB7299;
          color: #fff;
        }
        
        .arrow {
          font-size: 10px;
        }
        
        &.categories {
          position: relative;
          
          .categories-dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            margin-top: 4px;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            padding: 8px;
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 8px;
            min-width: 400px;
            z-index: 200;
            
            .category-item {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 4px;
              padding: 12px 8px;
              cursor: pointer;
              border-radius: 6px;
              transition: all 0.2s;
              
              &:hover {
                background-color: #F4F4F4;
              }
              
              .category-icon {
                width: 24px;
                height: 24px;
                color: #FB7299;
              }
              
              span {
                font-size: 12px;
                color: #6D757A;
              }
            }
          }
        }
      }
    }
  }
  
  .top-nav-center {
    flex: 1;
    max-width: 400px;
    margin: 0 40px;
    
    .search-box {
      display: flex;
      background-color: #F4F4F4;
      border-radius: 20px;
      overflow: hidden;
      
      input {
        flex: 1;
        padding: 8px 16px;
        border: none;
        background: transparent;
        font-size: 14px;
        outline: none;
        
        &::placeholder {
          color: #9499A0;
        }
      }
      
      .search-btn {
        padding: 8px 16px;
        border: none;
        background: transparent;
        cursor: pointer;
        color: #6D757A;
        
        &:hover {
          color: #FB7299;
        }
        
        .search-icon {
          width: 16px;
          height: 16px;
        }
      }
    }
  }
  
  .top-nav-right {
    display: flex;
    align-items: center;
    gap: 16px;
    
    .nav-btn {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border: none;
      background: transparent;
      font-size: 14px;
      color: #6D757A;
      cursor: pointer;
      border-radius: 4px;
      transition: all 0.2s;
      
      &:hover {
        background-color: #F4F4F4;
        color: #FB7299;
      }
      
      .nav-icon {
        width: 18px;
        height: 18px;
      }
      
      &.upload {
        color: #FB7299;
        font-weight: 500;
      }
    }
    
    .user-menu {
      display: flex;
      align-items: center;
      gap: 12px;
      
      .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 20px;
        transition: background-color 0.2s;
        
        &:hover {
          background-color: #F4F4F4;
        }
        
        .avatar-wrap {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          overflow: hidden;
          
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
        
        .username {
          font-size: 14px;
          font-weight: 500;
          color: #18191C;
        }
        
        .likes {
          font-size: 12px;
          color: #9499A0;
        }
      }
      
      .logout-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 12px;
        border: none;
        background: transparent;
        font-size: 12px;
        color: #9499A0;
        cursor: pointer;
        border-radius: 4px;
        transition: all 0.2s;
        
        &:hover {
          background-color: #F4F4F4;
          color: #FB7299;
        }
        
        .logout-icon {
          width: 14px;
          height: 14px;
        }
      }
    }
    
    .auth-btns {
      display: flex;
      gap: 12px;
      
      .login-btn {
        padding: 6px 16px;
        border: 1px solid #FB7299;
        background: transparent;
        color: #FB7299;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        border-radius: 4px;
        transition: all 0.2s;
        
        &:hover {
          background-color: rgba(251, 114, 153, 0.1);
        }
      }
      
      .register-btn {
        padding: 6px 16px;
        border: none;
        background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
        color: #fff;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        border-radius: 4px;
        transition: all 0.2s;
        
        &:hover {
          opacity: 0.9;
        }
      }
    }
  }
}
</style>
