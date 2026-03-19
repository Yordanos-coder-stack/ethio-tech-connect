import React, { useCallback, useEffect } from 'react';
import { Home, MessageSquare, BookOpen, Trophy, User, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './ui/core';
import { useHeaderFeedback } from '../context/FeedbackContext';

export const tabs = [
  { id: 'home', icon: Home, label: 'Feed', purpose: 'Exploring Community Knowledge' },
  { id: 'qa', icon: MessageSquare, label: 'Q&A Hub', purpose: 'Collaborating on Technical Solutions' },
  { id: 'learn', icon: BookOpen, label: 'Learn', purpose: 'Accessing Technical Academy' },
  { id: 'challenges', icon: Trophy, label: 'Sprint', purpose: 'Participating in Hub Competitions' },
  { id: 'profile', icon: User, label: 'Matrix', purpose: 'Managing your Developer Identity' },
];

export const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) => {
  const { updateHeaderFeedback } = useHeaderFeedback();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] border-t-2 border-slate-50 bg-white/95 backdrop-blur-2xl pb-safe pt-2 md:hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-end px-4 max-w-lg mx-auto h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              title={tab.purpose}
              onClick={() => {
                setActiveTab(tab.id);
                updateHeaderFeedback(tab.purpose);
              }}
              className={cn(
                'flex flex-col items-center justify-center gap-1.5 rounded-[1.5rem] px-4 py-2 transition-all duration-300 relative group active:scale-90',
                isActive ? 'text-blue-600 scale-110 -translate-y-1' : 'text-slate-400 hover:text-slate-600'
              )}
            >
              <div className={cn(
                "p-2 rounded-2xl transition-all",
                isActive && "bg-blue-600 text-white shadow-xl shadow-blue-200 ring-4 ring-blue-50/50"
              )}>
                <Icon size={isActive ? 20 : 22} strokeWidth={isActive ? 3 : 2} />
              </div>
              <span className={cn(
                "text-[9px] font-black uppercase tracking-[0.1em] leading-none transition-all",
                isActive ? "opacity-100" : "opacity-40"
              )}>{tab.label}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="activeTabMobile" 
                  className="absolute -bottom-1 h-1.5 w-6 rounded-full bg-blue-600"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  isCollapsed, 
  setIsCollapsed,
  sidebarWidth,
  setSidebarWidth,
  isResizing,
  setIsResizing
}: { 
  activeTab: string; 
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
  sidebarWidth: number;
  setSidebarWidth: (w: number) => void;
  isResizing: boolean;
  setIsResizing: (r: boolean) => void;
}) => {
  const { updateHeaderFeedback } = useHeaderFeedback();

  const startResizing = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
  }, [setIsResizing]);

  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, [setIsResizing]);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizing) {
      const newWidth = e.clientX;
      if (newWidth >= 200 && newWidth <= 400) {
        setSidebarWidth(newWidth);
      }
    }
  }, [isResizing, setSidebarWidth]);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', resize);
      window.addEventListener('mouseup', stopResizing);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    }
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [isResizing, resize, stopResizing]);

  return (
    <aside 
      className={cn(
        "hidden md:flex flex-col h-full fixed left-0 top-0 border-r-2 border-slate-100 bg-white z-[60] group/sidebar shadow-sm",
        !isResizing && "transition-[width] duration-300"
      )}
      style={{
        width: isCollapsed ? 88 : sidebarWidth
      }}
    >
      <div 
        className={cn(
          "flex flex-col h-full w-full overflow-y-auto overscroll-contain p-6 relative scroll-smooth touch-pan-y",
          "scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent hover:scrollbar-thumb-slate-300"
        )}
      >
        <div className="flex items-center gap-4 mb-14 relative h-12 flex-shrink-0">
          <div 
            className={cn(
              "flex items-center gap-4 group cursor-pointer transition-all duration-300",
              isCollapsed ? "opacity-0 invisible w-0 translate-x-[-20px]" : "opacity-100 visible w-full translate-x-0"
            )} 
            onClick={() => setActiveTab('home')}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-[1.25rem] bg-blue-600 font-black text-white shadow-2xl shadow-blue-200 flex-shrink-0 transition-all group-hover:rotate-6 group-active:scale-90 group-active:bg-blue-700">
              B
            </div>
            <div className="flex-shrink-0">
              <h1 className="text-xl font-black text-slate-900 leading-none tracking-tighter">BNMIL Hub</h1>
              <div className="flex items-center gap-2 mt-2">
                 <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.25em]">Node Active</p>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {isCollapsed && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
                onClick={() => setActiveTab('home')}
              >
                 <div className="flex h-12 w-12 items-center justify-center rounded-[1.25rem] bg-blue-600 font-black text-white shadow-2xl shadow-blue-200 flex-shrink-0 hover:rotate-6 transition-all active:scale-90 active:bg-blue-700">
                  B
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-4 flex-shrink-0 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                title={isCollapsed ? tab.label : tab.purpose}
                onClick={() => {
                  setActiveTab(tab.id);
                  updateHeaderFeedback(tab.purpose);
                }}
                className={cn(
                  'flex w-full items-center transition-all duration-300 relative border-2 active:scale-95 active:shadow-inner',
                  isActive 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                    : 'bg-white border-transparent text-slate-400 hover:bg-slate-50 hover:text-slate-900',
                  isCollapsed 
                    ? "rounded-2xl h-12 w-12 mx-auto justify-center px-0" 
                    : "rounded-[1.5rem] px-5 py-4 gap-4"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 3 : 2} className={cn("transition-transform flex-shrink-0", isActive && "scale-110")} />
                <span 
                  className={cn(
                    "text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-300",
                    isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-8 mt-auto flex flex-col gap-6 flex-shrink-0 pb-4">
          {!isCollapsed ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 rounded-[2rem] p-6 border-2 border-slate-800 cursor-pointer hover:bg-black transition-all group relative overflow-hidden shadow-2xl active:scale-95 active:bg-black/80"
              onClick={() => updateHeaderFeedback("Daily progress analytics")}
            >
              <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-blue-600/20 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-center">
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Sprint Progress</p>
                   <Sparkles size={14} className="text-amber-400" />
                </div>
                <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden shadow-inner">
                  <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 1.5 }} className="h-full bg-gradient-to-r from-blue-600 to-blue-400" />
                </div>
                <div className="flex justify-between items-end">
                   <p className="text-xl font-black text-white tracking-tighter">650 <span className="text-[10px] text-slate-500">/ 1000</span></p>
                   <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Rank Up</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex justify-center">
              <div 
                className="h-12 w-12 rounded-2xl bg-slate-900 flex items-center justify-center text-amber-400 shadow-lg cursor-pointer hover:bg-black active:scale-90 active:bg-black/80 transition-all border border-slate-800" 
                onClick={() => updateHeaderFeedback("Analytics")}
              >
                <Sparkles size={18} />
              </div>
            </div>
          )}

          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              "flex items-center rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-95 active:shadow-inner group/btn border border-transparent hover:border-blue-100",
              isCollapsed ? "h-12 w-12 justify-center mx-auto" : "h-11 px-4 justify-center gap-2"
            )}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <><ChevronLeft size={18} /><span className="text-[10px] font-black uppercase tracking-widest">Collapse</span></>}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <div 
          onMouseDown={startResizing}
          className={cn(
            "absolute top-0 right-[-6px] w-[12px] h-full cursor-col-resize z-[70] transition-colors group/resizer hover:bg-blue-600/5 flex items-center justify-center",
            isResizing && "bg-blue-600/10"
          )}
        >
          <div className={cn(
            "w-[2px] h-24 rounded-full bg-slate-200 transition-all group-hover/resizer:bg-blue-400 group-hover/resizer:h-32",
            isResizing && "bg-blue-600 h-full opacity-100"
          )} />
        </div>
      )}
    </aside>
  );
};