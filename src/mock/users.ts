export interface User {
  id: string
  username: string
  avatar: string
  signature: string
  followers: number
  following: number
  likes: number
}

export const users: User[] = [
  {
    id: '1',
    username: 'B站小助手',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    signature: '分享快乐，传递正能量！',
    followers: 1258000,
    following: 320,
    likes: 5680000,
  },
  {
    id: '2',
    username: '科技前沿',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    signature: '带你探索科技的无限可能',
    followers: 890000,
    following: 156,
    likes: 3200000,
  },
  {
    id: '3',
    username: '美食探店',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bailey',
    signature: '用味蕾环游世界',
    followers: 675000,
    following: 89,
    likes: 2890000,
  },
  {
    id: '4',
    username: '游戏达人',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie',
    signature: '专注游戏攻略与技巧分享',
    followers: 1560000,
    following: 445,
    likes: 8900000,
  },
  {
    id: '5',
    username: '动漫社',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana',
    signature: '二次元爱好者聚集地',
    followers: 2340000,
    following: 876,
    likes: 12500000,
  },
  {
    id: '6',
    username: '生活vlog',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan',
    signature: '记录美好生活的点点滴滴',
    followers: 456000,
    following: 234,
    likes: 1890000,
  },
]

export const currentUser: User = {
  id: '0',
  username: '访客用户',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
  signature: '',
  followers: 0,
  following: 0,
  likes: 0,
}
