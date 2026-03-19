import React, { useState } from 'react';
import { Filter, Plus, MoreHorizontal, Heart, MessageCircle, Share2, Send, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Card, Badge, Modal, Input, Textarea, cn } from '../ui/core';
import { mockPosts as initialPosts, currentUser, mockComments as initialComments } from '../../data/mock';
import { useHeaderFeedback } from '../../context/FeedbackContext';
import { Post, Comment } from '../../types';

interface HomeFeedProps {
  isCreateModalOpen: boolean;
  setIsCreateModalOpen: (open: boolean) => void;
}

export const HomeFeed = ({ isCreateModalOpen, setIsCreateModalOpen }: HomeFeedProps) => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.post_id === postId) {
        const isLiked = !post.isLiked;
        if (isLiked) {
          toast.success("Post liked!", {
            icon: <Heart className="text-red-500" fill="currentColor" size={16} />
          });
          updateHeaderFeedback(`You liked a post by ${post.author.displayName}`);
        }
        return { 
          ...post, 
          likes: isLiked ? post.likes + 1 : post.likes - 1,
          isLiked 
        };
      }
      return post;
    }));
  };

  const handleShare = async (post: Post) => {
    updateHeaderFeedback(`Sharing post by ${post.author.displayName}...`);
    const shareData = {
      title: 'BNMIL Tech Hub Post',
      text: post.content,
      url: window.location.href,
    };

    const copyToClipboard = async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        return true;
      } catch (err) {
        console.warn('Clipboard write failed:', err);
        return false;
      }
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        const copied = await copyToClipboard();
        if (copied) {
          toast.info("Copied link to clipboard!");
        }
      }
    } else {
      const copied = await copyToClipboard();
      if (copied) {
        toast.success("Link copied!");
      }
    }
  };

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    
    const newPost: Post = {
      post_id: `post_${Date.now()}`,
      user_id: currentUser.id,
      author: currentUser,
      content: newPostContent,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      isLiked: false
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setIsCreateModalOpen(false);
    toast.success("Post published!");
    updateHeaderFeedback("Community Feed updated");
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      comment_id: `comment_${Date.now()}`,
      post_id: postId,
      user_id: currentUser.id,
      author: currentUser,
      comment_text: newCommentText,
      timestamp: 'Just now'
    };

    setComments([newComment, ...comments]);
    setPosts(prev => prev.map(post => 
      post.post_id === postId ? { ...post, comments: post.comments + 1 } : post
    ));
    setNewCommentText('');
    toast.success("Comment added!");
    // The UI automatically updates because comments state is updated
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.post_id !== postId));
    toast.error("Post deleted");
  };

  const trendingTags = ['#React19', '#EthiopiaAI', '#RoboticsBDU', '#EthioOpenSource', '#FinTechEth'];
  const filteredPosts = activeTag 
    ? posts.filter(p => p.content.toLowerCase().includes(activeTag.toLowerCase())) 
    : posts;

  const selectedPost = posts.find(p => p.post_id === selectedPostId);
  const postComments = comments.filter(c => c.post_id === selectedPostId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 md:p-8 relative">
      <div className="lg:col-span-2 space-y-6">
        <Card className="flex items-center gap-4 border-2 border-dashed hover:border-blue-400 hover:bg-blue-50/20 transition-all cursor-pointer group shadow-sm" onClick={() => setIsCreateModalOpen(true)}>
          <div className="relative">
            <img src={currentUser.avatar} className="h-11 w-11 rounded-2xl border-2 border-white shadow-md flex-shrink-0 group-hover:scale-105 transition-transform object-cover" />
            <span className="absolute -bottom-1 -right-1 h-3 w-3 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div className="flex-1 rounded-2xl bg-slate-100/50 px-5 py-2.5 text-left text-sm text-slate-500 font-bold group-hover:bg-white group-hover:shadow-inner transition-all">
            Share something technical, Abdullah...
          </div>
          <Button 
            variant="secondary" 
            size="icon" 
            className="rounded-2xl bg-blue-50 text-blue-600 active:scale-95"
            onClick={(e) => { e.stopPropagation(); setIsCreateModalOpen(true); }}
          >
            <Plus size={22} strokeWidth={2.5} />
          </Button>
        </Card>

        <div className="flex items-center justify-between px-1 sticky top-16 z-10 bg-slate-50/80 backdrop-blur-md py-2 -mx-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Recent Activity</h2>
            {activeTag && (
              <Badge variant="primary" className="normal-case" onClick={() => setActiveTag(null)}>
                {activeTag} <X size={10} className="ml-1" />
              </Badge>
            )}
          </div>
          <button 
            className="text-[11px] text-blue-600 font-black uppercase tracking-wider flex items-center gap-1.5 hover:bg-blue-50 px-3 py-1.5 rounded-full transition-all active:scale-95"
            onClick={() => updateHeaderFeedback("Filtering content...")}
          >
            <Filter size={14} /> Refine Feed
          </button>
        </div>

        <div className="space-y-6">
          <AnimatePresence initial={false} mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.post_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                layout
                transition={{ duration: 0.3 }}
              >
                <Card className="p-0 overflow-hidden shadow-md hover:shadow-xl transition-all border-slate-100 group">
                  <div className="flex items-center justify-between p-5 pb-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <img src={post.author.avatar} className="h-12 w-12 rounded-2xl border-2 border-white shadow-md object-cover flex-shrink-0 group-hover:rotate-3 transition-transform" />
                        {post.author.id === currentUser.id && <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 border-2 border-white rounded-full" />}
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-900 leading-none group-hover:text-blue-600 transition-colors">{post.author.displayName}</h3>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1.5">@{post.author.username} • {post.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {post.author.id === currentUser.id && (
                        <button 
                          className="text-slate-300 p-2 hover:bg-red-50 hover:text-red-500 rounded-xl active:scale-90 transition-all"
                          onClick={() => handleDeletePost(post.post_id)}
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                      <button className="text-slate-300 p-2 hover:bg-slate-100 rounded-xl transition-all active:scale-90">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="px-5 py-3 text-[15px] text-slate-700 leading-relaxed font-medium">
                    {post.content}
                  </div>
                  
                  {post.image && (
                    <div className="mt-2 px-5">
                      <div className="h-[300px] w-full overflow-hidden rounded-3xl bg-slate-100 border border-slate-100 shadow-inner group-hover:shadow-lg transition-shadow">
                        <img src={post.image} className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between px-5 py-4 border-t border-slate-50 mt-4">
                    <div className="flex items-center gap-5">
                      <button 
                        className={cn(
                          "flex items-center gap-2 transition-all p-2 px-4 rounded-2xl active:scale-95",
                          post.isLiked ? 'bg-red-50 text-red-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'
                        )} 
                        onClick={() => handleLike(post.post_id)}
                      >
                        <Heart size={18} fill={post.isLiked ? 'currentColor' : 'none'} className={cn("transition-transform", post.isLiked && "scale-110")} />
                        <span className="text-xs font-black">{post.likes}</span>
                      </button>
                      
                      <button 
                        className="flex items-center gap-2 text-slate-500 hover:bg-slate-50 p-2 px-4 rounded-2xl active:scale-95 transition-all"
                        onClick={() => setSelectedPostId(post.post_id)}
                      >
                        <MessageCircle size={18} />
                        <span className="text-xs font-black">{post.comments}</span>
                      </button>
                    </div>

                    <button className="p-2.5 rounded-2xl text-slate-500 hover:bg-blue-50 active:scale-90 transition-all" onClick={() => handleShare(post)}>
                      <Share2 size={18} />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="hidden lg:block space-y-6">
        <Card className="bg-gradient-to-br from-blue-700 to-blue-900 text-white border-none shadow-2xl relative active:scale-[0.98] transition-all">
          <div className="absolute -top-10 -right-10 h-32 w-32 bg-white/10 rounded-full blur-3xl" />
          <h3 className="font-black text-xl mb-3 tracking-tight">Hub Spotlight 🌟</h3>
          <p className="text-sm text-blue-100 mb-6 font-bold leading-relaxed">Samrawit Bekele just published a new dataset for Amharic LLM training!</p>
          <Button variant="secondary" className="w-full bg-white/15 text-white active:scale-95" onClick={() => updateHeaderFeedback("Viewing contribution...")}>
            View Contribution
          </Button>
        </Card>

        <Card className="border-slate-100">
          <h3 className="font-black text-slate-900 mb-5 text-[11px] uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Trending Tags
          </h3>
          <div className="space-y-4">
            {trendingTags.map((tag) => (
              <div 
                key={tag} 
                className="flex justify-between items-center group cursor-pointer active:scale-95 transition-transform" 
                onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              >
                <span className={cn(
                  "text-sm font-black transition-all",
                  activeTag === tag ? "text-blue-600 scale-105" : "text-slate-500 group-hover:text-slate-900"
                )}>{tag}</span>
                <Badge className={cn("font-black", activeTag === tag ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-400")}>
                  {(Math.random() * 50 + 5).toFixed(0)}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Broadcast Insight">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img src={currentUser.avatar} className="h-10 w-10 rounded-2xl border shadow-sm" />
            <p className="text-sm font-black">{currentUser.displayName}</p>
          </div>
          <Textarea 
            placeholder="What's on your mind? #AI #Dev"
            className="min-h-[180px] text-lg font-bold"
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
          />
          <div className="flex items-center justify-between pt-6 border-t">
            <Button onClick={handleCreatePost} disabled={!newPostContent.trim()} className="rounded-2xl px-10 shadow-xl shadow-blue-200 active:scale-95">
              Publish Post
            </Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!selectedPostId} onClose={() => setSelectedPostId(null)} title="Technical Discussion">
        {selectedPost && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-sm text-slate-700 font-medium leading-relaxed">{selectedPost.content}</p>
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Peer Review ({postComments.length})</h4>
              {postComments.map((comment) => (
                <div key={comment.comment_id} className="flex gap-3 group animate-in slide-in-from-bottom-2 duration-300">
                  <img src={comment.author.avatar} className="h-9 w-9 rounded-xl object-cover shadow-sm" />
                  <div className="flex-1 bg-white border border-slate-100 rounded-2xl p-3">
                    <p className="text-xs font-black text-slate-900 mb-1">{comment.author.displayName}</p>
                    <p className="text-sm text-slate-600 font-medium">{comment.comment_text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t flex items-center gap-3">
              <input 
                placeholder="Write a response..."
                className="bg-slate-50 rounded-2xl border border-slate-100 px-4 py-2.5 text-sm font-bold flex-1 outline-none focus:bg-white transition-all"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(selectedPost.post_id)}
              />
              <Button size="icon" disabled={!newCommentText.trim()} onClick={() => handleAddComment(selectedPost.post_id)} className="active:scale-95">
                <Send size={14} />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};