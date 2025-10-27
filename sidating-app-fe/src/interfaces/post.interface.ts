export interface Post {
  id: string;
  userProfileId: string;
   userProfileName?: string
  imageUrl: string;
  caption: string;
  createdAt: string | Date;
  likes: string[];
}

export interface PostRequest {
  id?: string
  userProfileId?: string
  imageUrl: string
  caption?: string
  isActive?: boolean
}

export interface PostResponse {
  id: string
  userProfileId: string
  userProfileName: string
  imageUrl: string
  caption: string
  createdAt: string
  likeCount: number
  likes: string[]
  timeAgo: string
}