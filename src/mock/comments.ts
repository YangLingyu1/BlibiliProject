import type { User } from './users'
import { users } from './users'

export interface Reply {
  id: string
  user: User
  content: string
  likeCount: number
  pubDate: string
}

export interface Comment {
  id: string
  videoId: string
  user: User
  content: string
  likeCount: number
  replyCount: number
  pubDate: string
  replies: Reply[]
}

const randomUser = () => users[Math.floor(Math.random() * users.length)]

export const comments: Comment[] = [
  {
    id: 'c1',
    videoId: '1',
    user: users[0],
    content: '太期待了！希望能早点看到实机演示',
    likeCount: 2340,
    replyCount: 56,
    pubDate: '2024-01-15 10:30',
    replies: [
      {
        id: 'r1',
        user: users[2],
        content: '同期待！',
        likeCount: 123,
        pubDate: '2024-01-15 10:35',
      },
    ],
  },
  {
    id: 'c2',
    videoId: '1',
    user: users[1],
    content: '这个功能看起来很强大，价格应该不便宜吧',
    likeCount: 1890,
    replyCount: 89,
    pubDate: '2024-01-15 11:20',
    replies: [],
  },
  {
    id: 'c3',
    videoId: '1',
    user: users[3],
    content: '支持国产科技！',
    likeCount: 5670,
    replyCount: 23,
    pubDate: '2024-01-15 12:00',
    replies: [],
  },
  {
    id: 'c4',
    videoId: '2',
    user: users[4],
    content: '草神永远滴神！',
    likeCount: 8900,
    replyCount: 156,
    pubDate: '2024-01-14 09:15',
    replies: [
      {
        id: 'r2',
        user: users[3],
        content: '确实，草神配队太灵活了',
        likeCount: 456,
        pubDate: '2024-01-14 09:20',
      },
      {
        id: 'r3',
        user: users[0],
        content: '萌新求带',
        likeCount: 78,
        pubDate: '2024-01-14 09:25',
      },
    ],
  },
  {
    id: 'c5',
    videoId: '2',
    user: users[0],
    content: '感谢UP主的详细攻略！',
    likeCount: 6780,
    replyCount: 34,
    pubDate: '2024-01-14 10:00',
    replies: [],
  },
  {
    id: 'c6',
    videoId: '3',
    user: users[2],
    content: '太可爱了！吸猫吸猫',
    likeCount: 12300,
    replyCount: 234,
    pubDate: '2024-01-13 14:30',
    replies: [],
  },
  {
    id: 'c7',
    videoId: '3',
    user: users[5],
    content: '请问这是什么品种的猫？',
    likeCount: 890,
    replyCount: 45,
    pubDate: '2024-01-13 15:00',
    replies: [
      {
        id: 'r4',
        user: users[0],
        content: '橘猫',
        likeCount: 567,
        pubDate: '2024-01-13 15:05',
      },
    ],
  },
  {
    id: 'c8',
    videoId: '4',
    user: users[0],
    content: '太震撼了！为祖国骄傲！',
    likeCount: 23400,
    replyCount: 567,
    pubDate: '2024-01-12 20:00',
    replies: [],
  },
  {
    id: 'c9',
    videoId: '5',
    user: users[2],
    content: '收藏了，周末试试做',
    likeCount: 3450,
    replyCount: 67,
    pubDate: '2024-01-11 18:30',
    replies: [],
  },
  {
    id: 'c10',
    videoId: '6',
    user: users[4],
    content: '国创越来越棒了！',
    likeCount: 5670,
    replyCount: 123,
    pubDate: '2024-01-10 16:00',
    replies: [],
  },
]

export const getCommentsByVideoId = (videoId: string): Comment[] => {
  return comments.filter(c => c.videoId === videoId)
}

export const addComment = (videoId: string, user: User, content: string): Comment => {
  const newComment: Comment = {
    id: `c${Date.now()}`,
    videoId,
    user,
    content,
    likeCount: 0,
    replyCount: 0,
    pubDate: new Date().toLocaleString('zh-CN'),
    replies: [],
  }
  comments.push(newComment)
  return newComment
}

export const addReply = (commentId: string, user: User, content: string): Reply | null => {
  const comment = comments.find(c => c.id === commentId)
  if (!comment) return null
  const newReply: Reply = {
    id: `r${Date.now()}`,
    user,
    content,
    likeCount: 0,
    pubDate: new Date().toLocaleString('zh-CN'),
  }
  comment.replies.push(newReply)
  comment.replyCount++
  return newReply
}

export const likeComment = (commentId: string): void => {
  const comment = comments.find(c => c.id === commentId)
  if (comment) {
    comment.likeCount++
  }
}

export const likeReply = (commentId: string, replyId: string): void => {
  const comment = comments.find(c => c.id === commentId)
  if (comment) {
    const reply = comment.replies.find(r => r.id === replyId)
    if (reply) {
      reply.likeCount++
    }
  }
}
