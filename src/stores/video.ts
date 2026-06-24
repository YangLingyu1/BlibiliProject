import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Video } from '@/mock/videos'
import { videos, categories, getVideoById, getVideosByCategory, searchVideos } from '@/mock/videos'

export const useVideoStore = defineStore('video', () => {
  const videoList = ref<Video[]>(videos)
  const currentVideo = ref<Video | null>(null)
  const currentCategory = ref('hot')

  const filteredVideos = computed(() => {
    return getVideosByCategory(currentCategory.value)
  })

  const setCategory = (categoryId: string) => {
    currentCategory.value = categoryId
  }

  const selectVideo = (video: Video) => {
    currentVideo.value = video
  }

  const getVideo = (id: string): Video | undefined => {
    return getVideoById(id)
  }

  const likeVideo = (videoId: string) => {
    const video = videoList.value.find(v => v.id === videoId)
    if (video) {
      video.likeCount++
      if (currentVideo.value?.id === videoId) {
        currentVideo.value.likeCount++
      }
    }
  }

  const coinVideo = (videoId: string) => {
    const video = videoList.value.find(v => v.id === videoId)
    if (video) {
      video.coinCount++
      if (currentVideo.value?.id === videoId) {
        currentVideo.value.coinCount++
      }
    }
  }

  const favoriteVideo = (videoId: string) => {
    const video = videoList.value.find(v => v.id === videoId)
    if (video) {
      video.favoriteCount++
      if (currentVideo.value?.id === videoId) {
        currentVideo.value.favoriteCount++
      }
    }
  }

  const shareVideo = (videoId: string) => {
    const video = videoList.value.find(v => v.id === videoId)
    if (video) {
      video.shareCount++
      if (currentVideo.value?.id === videoId) {
        currentVideo.value.shareCount++
      }
    }
  }

  const search = (keyword: string): Video[] => {
    return searchVideos(keyword)
  }

  return {
    videoList,
    currentVideo,
    currentCategory,
    categories,
    filteredVideos,
    setCategory,
    selectVideo,
    getVideo,
    likeVideo,
    coinVideo,
    favoriteVideo,
    shareVideo,
    search,
  }
})
