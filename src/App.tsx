import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { Plus, MessageSquarePlus, Zap } from 'lucide-react';
import { Sidebar, BottomNav, tabs } from './components/Navigation';
import { Header } from './components/Header';
import { HomeFeed, QASection, LearnSection, ChallengesSection, ProfileSection } from './components/Screens';
import { HeaderFeedbackProvider, useHeaderFeedback } from './context/FeedbackContext';
import { Button, cn } from './components/ui/core';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const { headerSubtitle, updateHeaderFeedback } = useHeaderFeedback();
  const [isHomePostModalOpen, setIsHomePostModalOpen] = useState(false);
  const [isQAAskModalOpen, setIsQAAskModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(240);
  const [isResizing, setIsResizing] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      toast("BNMIL Hub Node Active", {
        description: "Secure technical workspace initialized. Welcome, Abdullah.",
        icon: <Zap className="text-blue-600 animate-pulse" size={20} />,
        duration: 5000,
      });
    }, 1000);
    
    return () => {
      window.removeEventListener('resize', checkIsDesktop);
      clearTimeout(timer);
    };
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const tab = tabs.find(t => t.id === tabId);
    if (tab) {
      updateHeaderFeedback(tab.purpose);
    }
    const mainContainer = document.getElementById('main-scroll-container');
    if (mainContainer) {
      mainContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeFeed isCreateModalOpen={isHomePostModalOpen} setIsCreateModalOpen={setIsHomePostModalOpen} />;
      case 'qa': return <QASection isAskModalOpen={isQAAskModalOpen} setIsAskModalOpen={setIsQAAskModalOpen} />;
      case 'learn': return <LearnSection onNavigate={handleTabChange} />;
      case 'challenges': return <ChallengesSection />;
      case 'profile': return <ProfileSection onActivityClick={handleTabChange} />;
      default: return <HomeFeed isCreateModalOpen={isHomePostModalOpen} setIsCreateModalOpen={setIsHomePostModalOpen} />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'home': return 'Hub Stream';
      case 'qa': return 'Technical Q&A';
      case 'learn': return 'Tech Academy';
      case 'challenges': return 'Sprint Board';
      case 'profile': return 'Expert Matrix';
      default: return 'BNMIL Tech Hub';
    }
  };

  const renderHeaderAction = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Button 
            size="sm" 
            className="rounded-2xl gap-2 px-6 h-10 shadow-xl shadow-blue-200 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 animate-in fade-in zoom-in duration-300 font-black uppercase tracking-widest text-[10px]"
            onClick={() => setIsHomePostModalOpen(true)}
            purpose="Broadcast new technical post"
          >
            <Plus size={16} strokeWidth={3} /> <span className="hidden sm:inline">Post</span>
          </Button>
        );
      case 'qa':
        return (
          <Button 
            size="sm" 
            className="rounded-2xl gap-2 px-6 h-10 shadow-xl shadow-blue-200 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 animate-in fade-in zoom-in duration-300 font-black uppercase tracking-widest text-[10px]"
            onClick={() => setIsQAAskModalOpen(true)}
            purpose="Open new technical inquiry"
          >
            <MessageSquarePlus size={16} strokeWidth={3} /> <span className="hidden sm:inline">Ask Hub</span>
          </Button>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-white">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1], 
            rotate: [0, 90, 0],
            borderRadius: ["20%", "50%", "20%"]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-16 w-16 bg-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-2xl shadow-blue-200"
        >
          B
        </motion.div>
        <p className="mt-8 text-xs font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Initializing Hub Node...</p>
      </div>
    );
  }

  const currentSidebarWidth = isSidebarCollapsed ? 88 : sidebarWidth;

  return (
    <div className="h-screen w-full bg-[#fcfdfe] font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-700 overflow-hidden relative flex">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
         <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-50/40 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-5%] left-[-5%] w-[30%] h-[30%] bg-blue-100/30 rounded-full blur-[100px]" />
      </div>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed}
        sidebarWidth={sidebarWidth}
        setSidebarWidth={setSidebarWidth}
        isResizing={isResizing}
        setIsResizing={setIsResizing}
      />

      <div 
        id="main-content-area"
        className={cn(
          "relative z-10 bg-[#fcfdfe]/80 backdrop-blur-[2px] h-full flex flex-col flex-1 min-w-0",
          !isResizing && "transition-[margin-left] duration-300"
        )}
        style={{
          marginLeft: isDesktop ? currentSidebarWidth : 0
        }}
      >
        <Header 
          title={getTitle()} 
          subtitle={headerSubtitle} 
          onNavigate={handleTabChange}
          action={renderHeaderAction()}
        />
        
        <main 
          id="main-scroll-container"
          className="flex-1 relative overflow-y-auto overscroll-contain scroll-smooth pb-24 md:pb-8 touch-pan-y"
        >
          <div className="w-full mx-auto px-1 md:px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.99, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.99, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full relative"
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
      </div>

      <Toaster 
        position="top-center" 
        expand={false} 
        richColors 
        closeButton
        toastOptions={{
          className: 'md:!top-6 md:!right-6 md:!left-auto md:!bottom-auto md:!transform-none rounded-3xl border-2 border-blue-50 shadow-2xl',
          style: { 
            borderRadius: '1.5rem', 
            border: '2px solid #eff6ff', 
            boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)',
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '-0.01em',
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <HeaderFeedbackProvider>
      <AppContent />
    </HeaderFeedbackProvider>
  );
}