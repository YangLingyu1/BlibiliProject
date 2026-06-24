import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Comment, Reply } from '@/mock/comments'
import type { User } from '@/mock/users'
import { comments, getCommentsByVideoId, addComment, addReply, likeComment, likeReply } from '@/mock/comments'

export const useCommentStore = defineStore('comment', () => {
  const commentList = ref<Comment[]>(comments)
  const currentVideoId = ref('')

  const currentComments = computed(() => {
    return getCommentsByVideoId(currentVideoId.value)
  })

  const setVideoId = (videoId: string) => {
    currentVideoId.value = videoId
  }

  const addNewComment = (videoId: string, user: User, content: string): Comment => {
    return addComment(videoId, user, content)
  }

  const addNewReply = (commentId: string, user: User, content: string): Reply | null => {
    return addReply(commentId, user, content)
  }

  const like = (commentId: string) => {
    likeComment(commentId)
  }

  const likeR = (commentId: string, replyId: string) => {
    likeReply(commentId, replyId)
  }

  return {
    commentList,
    currentVideoId,
    currentComments,
    setVideoId,
    addNewComment,
    addNewReply,
    like,
    likeR,
  }
})
