export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  skills: string[];
  points: number;
}

export interface Post {
  post_id: string;
  user_id: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked?: boolean;
}

export interface Comment {
  comment_id: string;
  post_id: string;
  user_id: string;
  author: User;
  comment_text: string;
  timestamp: string;
}

export interface Question {
  question_id: string;
  user_id: string;
  author: User;
  title: string;
  content: string;
  category: 'AI' | 'Web Dev' | 'Mobile' | 'Data Science' | 'Robotics';
  upvotes: number;
  answersCount: number;
  timestamp: string;
  isUpvoted?: boolean;
}

export interface Answer {
  answer_id: string;
  question_id: string;
  user_id: string;
  author: User;
  answer_text: string;
  upvotes: number;
  isAccepted: boolean;
  timestamp: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  readTime: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  isBookmarked?: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  participants: number;
  deadline: string;
  rewardPoints: number;
  isJoined?: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'post' | 'question' | 'challenge' | 'reward';
  targetId: string;
}