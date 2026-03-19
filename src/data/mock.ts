import { User, Post, Question, Resource, Challenge, Comment, Answer } from '../types';

export const currentUser: User = {
  id: 'u1',
  username: 'abdullah_dev',
  displayName: 'Abdullah Mohammed',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  bio: 'Software Engineering student at Bahir Dar University. Passionate about AI and Web Dev.',
  skills: ['React', 'TypeScript', 'Python', 'AI'],
  points: 1250,
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: 'u2',
    username: 'samrawit_ai',
    displayName: 'Samrawit Bekele',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    bio: 'AI Researcher specializing in NLP for Amharic.',
    skills: ['NLP', 'PyTorch', 'Python'],
    points: 3400,
  },
  {
    id: 'u3',
    username: 'kebede_robotics',
    displayName: 'Kebede Alemu',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
    bio: 'Robotics enthusiast and drone pilot.',
    skills: ['ROS', 'Arduino', 'C++'],
    points: 2100,
  },
  {
    id: 'u4',
    username: 'yonatan_codes',
    displayName: 'Yonatan Girma',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    bio: 'Fullstack developer and open source contributor.',
    skills: ['React', 'Go', 'Docker'],
    points: 1850,
  }
];

export const mockPosts: Post[] = [
  {
    post_id: 'p1',
    user_id: 'u2',
    author: mockUsers[1],
    content: 'Just finished my first LLM fine-tuning experiment! The results for Amharic translation are promising. #AI #EthiopiaTech',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/ec59a8a5-1bd0-4589-aca9-a31b8e2bfae9/bnmil-tech-hub-banner-f3709fb3-1773833289313.webp',
    likes: 42,
    comments: 2,
    timestamp: '2 hours ago',
  },
  {
    post_id: 'p2',
    user_id: 'u3',
    author: mockUsers[2],
    content: 'Our robotics team in Bahir Dar is looking for mentors! We are building an autonomous drone for agricultural monitoring.',
    likes: 56,
    comments: 1,
    timestamp: '5 hours ago',
  },
];

export const mockComments: Comment[] = [
  {
    comment_id: 'c1',
    post_id: 'p1',
    user_id: 'u1',
    author: currentUser,
    comment_text: 'This is amazing! Are you planning to release the dataset?',
    timestamp: '1 hour ago'
  },
  {
    comment_id: 'c2',
    post_id: 'p1',
    user_id: 'u4',
    author: mockUsers[3],
    comment_text: 'Great work Samrawit. I would love to see the evaluation metrics.',
    timestamp: '30 mins ago'
  },
  {
    comment_id: 'c3',
    post_id: 'p2',
    user_id: 'u2',
    author: mockUsers[1],
    comment_text: 'I can help with the NLP part for the agricultural monitoring system.',
    timestamp: '2 hours ago'
  }
];

export const mockQuestions: Question[] = [
  {
    question_id: 'q1',
    user_id: 'u4',
    author: mockUsers[3],
    title: 'How to optimize PyTorch models for mobile devices?',
    content: 'I am trying to run a CNN on an Android app but it is too slow. What are the best practices for quantization?',
    category: 'AI',
    upvotes: 15,
    answersCount: 1,
    timestamp: '1 day ago',
  },
  {
    question_id: 'q2',
    user_id: 'u5',
    author: {
      id: 'u5',
      username: 'marta_web',
      displayName: 'Marta Tsegaye',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      bio: '',
      skills: [],
      points: 0
    },
    title: 'React 19 Server Components best practices?',
    content: 'Can anyone explain how hydration works differently in React 19?',
    category: 'Web Dev',
    upvotes: 22,
    answersCount: 0,
    timestamp: '3 hours ago',
  },
];

export const mockAnswers: Answer[] = [
  {
    answer_id: 'a1',
    question_id: 'q1',
    user_id: 'u2',
    author: mockUsers[1],
    answer_text: 'To optimize for mobile, I recommend implementing dynamic quantization via PyTorch Mobile. It significantly reduces memory footprint without sacrificing much accuracy. Check the BNMIL GitHub for a boilerplate implementation.',
    upvotes: 8,
    isAccepted: true,
    timestamp: '12 hours ago'
  }
];

export const mockResources: Resource[] = [
  {
    id: 'r1',
    title: 'Introduction to Deep Learning',
    description: 'Learn the fundamentals of neural networks and backpropagation.',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/ec59a8a5-1bd0-4589-aca9-a31b8e2bfae9/learning-section-hero-dd38a2ab-1773833287657.webp',
    category: 'AI',
    readTime: '15 min',
    level: 'Beginner',
  },
  {
    id: 'r2',
    title: 'Building Autonomous Rovers',
    description: 'A step-by-step guide to assembling your first Arduino-based robot.',
    thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/ec59a8a5-1bd0-4589-aca9-a31b8e2bfae9/robotics-tutorial-thumbnail-b404e6b5-1773833287624.webp',
    category: 'Robotics',
    readTime: '30 min',
    level: 'Intermediate',
  },
  {
    id: 'r3',
    title: 'Advanced React 19 Patterns',
    description: 'Explore the latest features like useActionState and Optimistic Updates.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    category: 'Web Dev',
    readTime: '20 min',
    level: 'Advanced',
  }
];

export const mockChallenges: Challenge[] = [
  {
    id: 'c1',
    title: 'Algorithm Week: Dynamic Programming',
    description: 'Solve 3 DP problems related to resource allocation in power grids.',
    difficulty: 'Hard',
    participants: 124,
    deadline: '2 days left',
    rewardPoints: 500,
  },
  {
    id: 'c2',
    title: 'UI/UX Mobile Challenge',
    description: 'Design a clean dashboard for a local e-commerce app.',
    difficulty: 'Medium',
    participants: 89,
    deadline: '5 days left',
    rewardPoints: 250,
  },
];