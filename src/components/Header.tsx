import React, { useState } from 'react';
import { Search, Bell, X, Check, ArrowRight, MessageSquare, Trophy, Heart } from 'lucide-react';
import { useHeaderFeedback } from '../context/FeedbackContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge, cn } from './ui/core';

interface HeaderProps {
  title: string;
  subtitle: string;
  showNotification?: boolean;
  onNavigate?: (tab: string) => void;
  action?: React.ReactNode;
}

const mockNotifications = [
  { id: 'n1', title: 'New Answer', message: 'Your question about PyTorch has a new answer.', time: '2m ago', type: 'qa', targetId: 'q1', isRead: false },
  { id: 'n2', title: 'New Challenge', message: 'Algorithm Week Season 5 is now live!', time: '1h ago', type: 'challenges', targetId: 'c1', isRead: false },
  { id: 'n3', title: 'Post Liked', message: 'Samrawit liked your post about Amharic OCR.', time: '3h ago', type: 'home', targetId: 'p1', isRead: true },
];

export const Header = ({ title, subtitle, showNotification = true, onNavigate, action }: HeaderProps) => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState(mockNotifications);

  const unreadCount = notifs.filter(n => !n.isRead).length;

  const markAllAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
    updateHeaderFeedback("All notifications marked as read");
  };

  const handleNotifClick = (n: any) => {
    setNotifs(prev => prev.map(item => item.id === n.id ? { ...item, isRead: true } : item));
    setIsNotifOpen(false);
    onNavigate?.(n.type);
    updateHeaderFeedback(`Navigating to notification: ${n.title}`);
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b bg-white/95 px-4 py-3 backdrop-blur-md md:px-8 shadow-sm">
      <div className="flex items-center gap-2.5 md:hidden min-w-0 flex-1 mr-2">
        <div 
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-200 flex-shrink-0 cursor-pointer active:scale-95 transition-transform"
          onClick={() => onNavigate?.('home')}
        >
          B
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-bold text-blue-900 leading-none truncate">{title}</h1>
          <p className="text-[10px] text-blue-500 font-medium mt-1 truncate">{subtitle}</p>
        </div>
      </div>
      
      <div className="hidden md:block">
        <h1 className="text-xl font-black text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500 font-medium">{subtitle}</p>
      </div>

      <div className="flex gap-2 items-center flex-shrink-0">
        {action && (
          <div className="mr-1 animate-in fade-in slide-in-from-right-4 duration-300">
            {action}
          </div>
        )}

        <div className="hidden lg:flex items-center bg-slate-100 rounded-xl px-3 py-2 mr-2 w-64 border-2 border-transparent focus-within:border-blue-400 focus-within:bg-white transition-all shadow-sm">
          <Search size={16} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search BNMIL Hub..." 
            className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full ml-2 text-slate-600 outline-none"
            onFocus={() => updateHeaderFeedback("Search content and members...")}
          />
        </div>
        
        <button 
          title="Search content and members"
          className="rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-all lg:hidden active:scale-90 active:bg-blue-50 active:text-blue-600"
          onClick={() => updateHeaderFeedback("Opening global search...")}
        >
          <Search size={20} />
        </button>

        {showNotification && (
          <div className="relative">
            <button 
              title="View notifications"
              className={cn(
                "rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-all active:scale-90 relative",
                isNotifOpen && "bg-blue-50 text-blue-600"
              )}
              onClick={() => setIsNotifOpen(!isNotifOpen)}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
              )}
            </button>

            <AnimatePresence>
              {isNotifOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsNotifOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10, transformOrigin: 'top right' }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute right-0 mt-4 w-[320px] md:w-[380px] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-20 ring-1 ring-slate-900/5"
                  >
                    <div className="p-4 border-b flex items-center justify-between bg-slate-50/50">
                      <h3 className="font-black text-sm uppercase tracking-tight text-slate-900">Notifications</h3>
                      <button 
                        onClick={markAllAsRead}
                        className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline active:scale-95 transition-transform px-2 py-1"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
                      {notifs.map((n) => (
                        <div 
                          key={n.id} 
                          onClick={() => handleNotifClick(n)}
                          className={cn(
                            "p-4 border-b border-slate-50 cursor-pointer transition-all flex gap-4 hover:bg-blue-50/50 active:bg-blue-100/50",
                            !n.isRead && "bg-blue-50/30"
                          )}
                        >
                          <div className={cn(
                            "h-10 w-10 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform active:scale-90",
                            n.type === 'qa' ? "bg-amber-100 text-amber-600 shadow-sm shadow-amber-100" : 
                            n.type === 'challenges' ? "bg-emerald-100 text-emerald-600 shadow-sm shadow-emerald-100" : "bg-blue-100 text-blue-600 shadow-sm shadow-blue-100"
                          )}>
                            {n.type === 'qa' ? <MessageSquare size={18} /> : 
                             n.type === 'challenges' ? <Trophy size={18} /> : <Heart size={18} />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-xs font-black text-slate-900">{n.title}</p>
                              <span className="text-[10px] font-bold text-slate-400">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-slate-500 font-medium leading-relaxed truncate">{n.message}</p>
                          </div>
                          {!n.isRead && <div className="h-2 w-2 rounded-full bg-blue-600 self-center ring-2 ring-blue-100" />}
                        </div>
                      ))}
                    </div>
                    <button 
                      className="w-full p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 transition-colors border-t"
                      onClick={() => setIsNotifOpen(false)}
                    >
                      Close Notifications
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        )}
        
        <div 
          className="hidden md:flex items-center gap-3 ml-4 pl-4 border-l-2 border-slate-100 cursor-pointer group"
          onClick={() => onNavigate?.('profile')}
        >
          <div className="text-right transition-transform group-active:scale-95">
            <p className="text-xs font-black text-slate-900 leading-none group-hover:text-blue-600">Abdullah M.</p>
            <p className="text-[10px] text-blue-600 font-bold mt-1">Pro Member</p>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" 
              className="h-10 w-10 rounded-2xl border-2 border-white shadow-md ring-1 ring-slate-100 transition-all group-hover:border-blue-400 group-active:scale-90 object-cover" 
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white" />
          </div>
        </div>
      </div>
    </header>
  );
};