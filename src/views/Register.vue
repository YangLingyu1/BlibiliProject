<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, Eye, EyeOff, Mail, ArrowRight, Check } from 'lucide-vue-next'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const email = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const agreeTerms = ref(false)
const errorMsg = ref('')

const handleRegister = () => {
  if (!username.value.trim()) {
    errorMsg.value = '请输入用户名'
    return
  }
  
  if (!password.value) {
    errorMsg.value = '请输入密码'
    return
  }
  
  if (password.value !== confirmPassword.value) {
    errorMsg.value = '两次输入的密码不一致'
    return
  }
  
  if (!agreeTerms.value) {
    errorMsg.value = '请同意用户协议和隐私政策'
    return
  }
  
  const success = userStore.register(username.value.trim(), password.value)
  if (success) {
    router.push('/')
  } else {
    errorMsg.value = '该用户名已被注册'
  }
}

const goLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-left">
        <div class="logo-section">
          <div class="logo">
            <div class="logo-icon">
              <span>B</span>
            </div>
            <span class="logo-text">哔哩哔哩</span>
          </div>
          <p class="logo-slogan">开启你的创作之旅</p>
        </div>
        
        <div class="feature-list">
          <div class="feature-item">
            <div class="feature-icon">🎨</div>
            <span>创作分享</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">👥</div>
            <span>社区互动</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🏆</div>
            <span>成长激励</span>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💡</div>
            <span>学习交流</span>
          </div>
        </div>
      </div>
      
      <div class="register-right">
        <div class="register-card">
          <div class="card-header">
            <h2 class="card-title">注册</h2>
            <span class="card-subtitle">创建新账号</span>
          </div>
          
          <div class="register-form">
            <div class="form-item">
              <div class="input-wrap">
                <User class="input-icon" />
                <input 
                  type="text" 
                  v-model="username"
                  class="form-input"
                  placeholder="请输入用户名"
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
                  placeholder="请输入密码"
                />
                <button class="password-toggle" @click="showPassword = !showPassword">
                  <EyeOff v-if="showPassword" class="toggle-icon" />
                  <Eye v-else class="toggle-icon" />
                </button>
              </div>
            </div>
            
            <div class="form-item">
              <div class="input-wrap">
                <Lock class="input-icon" />
                <input 
                  :type="showConfirmPassword ? 'text' : 'password'" 
                  v-model="confirmPassword"
                  class="form-input"
                  placeholder="请再次输入密码"
                />
                <button class="password-toggle" @click="showConfirmPassword = !showConfirmPassword">
                  <EyeOff v-if="showConfirmPassword" class="toggle-icon" />
                  <Eye v-else class="toggle-icon" />
                </button>
              </div>
            </div>
            
            <div v-if="errorMsg" class="error-message">
              {{ errorMsg }}
            </div>
            
            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" v-model="agreeTerms" class="form-checkbox" />
                <span>我已阅读并同意</span>
                <a href="#" class="link">《用户协议》</a>
                <span>和</span>
                <a href="#" class="link">《隐私政策》</a>
              </label>
            </div>
            
            <button class="register-btn" @click="handleRegister">
              <span>注册</span>
              <ArrowRight class="register-icon" />
            </button>
            
            <div class="tips-section">
              <div class="tip-item">
                <Check class="tip-icon" />
                <span>注册即表示同意用户协议和隐私政策</span>
              </div>
              <div class="tip-item">
                <Check class="tip-icon" />
                <span>您的信息将被严格保密</span>
              </div>
            </div>
          </div>
          
          <div class="card-footer">
            <span>已有账号？</span>
            <button class="login-link" @click="goLogin">立即登录</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #FB7299 0%, #FF5C8A 50%, #FF758F 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  
  .register-container {
    display: flex;
    gap: 80px;
    max-width: 900px;
    padding: 40px;
    
    .register-left {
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
    
    .register-right {
      .register-card {
        background-color: #fff;
        border-radius: 16px;
        padding: 32px;
        width: 400px;
        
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
        
        .register-form {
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
            margin-bottom: 24px;
            
            .checkbox-label {
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 12px;
              color: #6D757A;
              cursor: pointer;
              flex-wrap: wrap;
              
              .form-checkbox {
                width: 16px;
                height: 16px;
                cursor: pointer;
              }
              
              .link {
                color: #FB7299;
                text-decoration: none;
                
                &:hover {
                  text-decoration: underline;
                }
              }
            }
          }
          
          .register-btn {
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
            
            .register-icon {
              width: 16px;
              height: 16px;
            }
          }
          
          .tips-section {
            margin-top: 20px;
            
            .tip-item {
              display: flex;
              align-items: center;
              gap: 8px;
              font-size: 12px;
              color: #9499A0;
              margin-bottom: 8px;
              
              &:last-child {
                margin-bottom: 0;
              }
              
              .tip-icon {
                width: 14px;
                height: 14px;
                color: #00A1D6;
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
          
          .login-link {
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
    }
  }
}
</style>