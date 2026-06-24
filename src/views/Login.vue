<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, Eye, EyeOff, Mail, ArrowRight, QrCode } from 'lucide-vue-next'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const errorMsg = ref('')

const handleLogin = () => {
  if (!username.value.trim() || !password.value.trim()) {
    errorMsg.value = '请输入用户名和密码'
    return
  }
  
  const success = userStore.login(username.value.trim(), password.value)
  if (success) {
    router.push('/')
  } else {
    errorMsg.value = '用户名或密码错误（提示：密码统一为123456）'
  }
}

const goRegister = () => {
  router.push('/register')
}
</script>

<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-left">
        <div class="logo-section">
          <div class="logo">
            <div class="logo-icon">
              <span>B</span>
            </div>
            <span class="logo-text">哔哩哔哩</span>
          </div>
          <p class="logo-slogan">你感兴趣的视频都在B站</p>
        </div>
        
        <div class="feature-list">
          <div class="feature-item">
            <div class="feature-icon">🎮</div>
            <span>精彩游戏视频</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎵</div>
            <span>海量音乐MV</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎬</div>
            <span>热门影视综艺</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📚</div>
            <span>知识学习平台</span>
          </div>
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-card">
          <div class="card-header">
            <h2 class="card-title">登录</h2>
            <span class="card-subtitle">欢迎回来</span>
          </div>
          
          <div class="login-form">
            <div class="form-item">
              <div class="input-wrap">
                <User class="input-icon" />
                <input 
                  type="text" 
                  v-model="username"
                  class="form-input"
                  placeholder="手机号/邮箱/用户名"
                />
              </div>
            </div>
            
            <div class="form-item">
              <div class="input-wrap">
                <Lock class="input-icon" />
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="password"
                  class="form-input"
                  placeholder="密码"
                  @keydown.enter="handleLogin"
                />
                <button class="password-toggle" @click="showPassword = !showPassword">
                  <EyeOff v-if="showPassword" class="toggle-icon" />
                  <Eye v-else class="toggle-icon" />
                </button>
              </div>
            </div>
            
            <div v-if="errorMsg" class="error-message">
              {{ errorMsg }}
            </div>
            
            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" v-model="rememberMe" class="form-checkbox" />
                <span>记住我</span>
              </label>
              <a href="#" class="forgot-link">忘记密码？</a>
            </div>
            
            <button class="login-btn" @click="handleLogin">
              <span>登录</span>
              <ArrowRight class="login-icon" />
            </button>
            
            <div class="divider">
              <span class="divider-text">其他登录方式</span>
            </div>
            
            <div class="other-login">
              <button class="other-btn qq">
                <span>QQ</span>
              </button>
              <button class="other-btn wechat">
                <span>微信</span>
              </button>
              <button class="other-btn weibo">
                <span>微博</span>
              </button>
            </div>
          </div>
          
          <div class="card-footer">
            <span>还没有账号？</span>
            <button class="register-link" @click="goRegister">立即注册</button>
          </div>
        </div>
        
        <div class="qr-login">
          <div class="qr-code">
            <QrCode class="qr-icon" />
          </div>
          <span class="qr-text">扫码登录</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 50%, #FF758F 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  
  .login-container {
    display: flex;
    gap: 80px;
    max-width: 900px;
    padding: 40px;
    
    .login-left {
      .logo-section {
        margin-bottom: 60px;
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          
          .logo-icon {
            width: 64px;
            height: 64px;
            background-color: #fff;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            
            span {
              font-size: 36px;
              font-weight: bold;
              color: #FB7299;
            }
          }
          
          .logo-text {
            font-size: 32px;
            font-weight: bold;
            color: #fff;
          }
        }
        
        .logo-slogan {
          font-size: 18px;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
        }
      }
      
      .feature-list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        
        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          
          .feature-icon {
            width: 40px;
            height: 40px;
            background-color: rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
          }
          
          span {
            font-size: 14px;
            color: #fff;
            font-weight: 500;
          }
        }
      }
    }
    
    .login-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
      
      .login-card {
        background-color: #fff;
        border-radius: 16px;
        padding: 32px;
        width: 360px;
        
        .card-header {
          text-align: center;
          margin-bottom: 28px;
          
          .card-title {
            font-size: 24px;
            font-weight: 600;
            color: #18191C;
            margin: 0 0 4px 0;
          }
          
          .card-subtitle {
            font-size: 14px;
            color: #9499A0;
          }
        }
        
        .login-form {
          .form-item {
            margin-bottom: 20px;
            
            .input-wrap {
              position: relative;
              display: flex;
              align-items: center;
              
              .input-icon {
                position: absolute;
                left: 16px;
                width: 18px;
                height: 18px;
                color: #9499A0;
              }
              
              .form-input {
                width: 100%;
                padding: 14px 16px 14px 48px;
                border: 1px solid #E5E6EB;
                border-radius: 8px;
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
              
              .password-toggle {
                position: absolute;
                right: 16px;
                background: transparent;
                border: none;
                cursor: pointer;
                
                .toggle-icon {
                  width: 18px;
                  height: 18px;
                  color: #9499A0;
                }
                
                &:hover .toggle-icon {
                  color: #FB7299;
                }
              }
            }
          }
          
          .error-message {
            padding: 10px 12px;
            background-color: rgba(255, 90, 95, 0.1);
            color: #FF5A5F;
            font-size: 13px;
            border-radius: 6px;
            margin-bottom: 16px;
          }
          
          .form-options {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 24px;
            
            .checkbox-label {
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 13px;
              color: #6D757A;
              cursor: pointer;
              
              .form-checkbox {
                width: 16px;
                height: 16px;
                cursor: pointer;
              }
            }
            
            .forgot-link {
              font-size: 13px;
              color: #FB7299;
              text-decoration: none;
              
              &:hover {
                text-decoration: underline;
              }
            }
          }
          
          .login-btn {
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 100%);
            color: #fff;
            font-size: 16px;
            font-weight: 500;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.2s;
            
            &:hover {
              opacity: 0.9;
            }
            
            .login-icon {
              width: 16px;
              height: 16px;
            }
          }
          
          .divider {
            display: flex;
            align-items: center;
            gap: 16px;
            margin: 24px 0;
            
            &::before, &::after {
              content: '';
              flex: 1;
              height: 1px;
              background-color: #E5E6EB;
            }
            
            .divider-text {
              font-size: 12px;
              color: #9499A0;
            }
          }
          
          .other-login {
            display: flex;
            justify-content: center;
            gap: 24px;
            
            .other-btn {
              width: 48px;
              height: 48px;
              border-radius: 50%;
              border: none;
              cursor: pointer;
              font-size: 12px;
              font-weight: 500;
              transition: all 0.2s;
              
              &.qq {
                background-color: #12B7F5;
                color: #fff;
              }
              
              &.wechat {
                background-color: #07C160;
                color: #fff;
              }
              
              &.weibo {
                background-color: #E6162D;
                color: #fff;
              }
              
              &:hover {
                transform: scale(1.1);
              }
            }
          }
        }
        
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid #E5E6EB;
          
          span {
            font-size: 14px;
            color: #6D757A;
          }
          
          .register-link {
            font-size: 14px;
            color: #FB7299;
            font-weight: 500;
            background: transparent;
            border: none;
            cursor: pointer;
            
            &:hover {
              text-decoration: underline;
            }
          }
        }
      }
      
      .qr-login {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        
        .qr-code {
          width: 100px;
          height: 100px;
          background-color: #fff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
          
          .qr-icon {
            width: 100%;
            height: 100%;
            color: #18191C;
          }
        }
        
        .qr-text {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.9);
        }
      }
    }
  }
}
</style>