import React, { useState, useMemo } from 'react';
import { ChevronRight, Bookmark, Search, Clock, Award, PlayCircle, BookOpen, Sparkles, Filter, X, Eye, BookmarkCheck, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Card, Badge, Modal, cn } from '../ui/core';
import { mockResources as initialResources } from '../../data/mock';
import { useHeaderFeedback } from '../../context/FeedbackContext';
import { Resource } from '../../types';

interface LearnSectionProps {
  onNavigate?: (tab: string) => void;
}

export const LearnSection = ({ onNavigate }: LearnSectionProps) => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  const categories = ['All', 'AI', 'Robotics', 'Web Dev', 'Mobile', 'Data Science', 'Beginner'];

  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      // Logic for filtering by category or "Beginner" (which matches the level)
      const matchesCat = activeCategory === 'All' || 
                         res.category === activeCategory || 
                         (activeCategory === 'Beginner' && res.level === 'Beginner');
      
      const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          res.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [resources, activeCategory, searchQuery]);

  const handleBookmark = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setResources(prev => prev.map(res => {
      if (res.id === id) {
        const isBookmarked = !res.isBookmarked;
        if (isBookmarked) {
          toast.success("Tutorial bookmarked!", {
            description: "Access this later in your profile bookmarks.",
            icon: <BookmarkCheck className="text-blue-600" size={16} />
          });
          updateHeaderFeedback(`Bookmarked: ${res.title}`);
        } else {
          toast.info("Removed from bookmarks", {
             description: "This tutorial is no longer in your saved list."
          });
          updateHeaderFeedback(`Removed bookmark: ${res.title}`);
        }
        return { ...res, isBookmarked };
      }
      return res;
    }));
  };

  const handleReadTutorial = (res: Resource) => {
    setSelectedResource(res);
    updateHeaderFeedback(`Opening Tutorial: ${res.title}`);
  };

  const handleDomainClick = (category: string) => {
    setActiveCategory(category);
    updateHeaderFeedback(`Filtering by Domain: ${category}`);
    // Scroll to repository section
    const element = document.getElementById('knowledge-repository');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const domains = [
    { label: 'Programming', category: 'Web Dev', color: 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100 shadow-emerald-100/20', icon: '💻', count: initialResources.filter(r => r.category === 'Web Dev').length + ' Courses' },
    { label: 'AI & ML', category: 'AI', color: 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100 shadow-indigo-100/20', icon: '🧠', count: initialResources.filter(r => r.category === 'AI').length + ' Courses' },
    { label: 'Robotics', category: 'Robotics', color: 'bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100 shadow-orange-100/20', icon: '🤖', count: initialResources.filter(r => r.category === 'Robotics').length + ' Courses' },
    { label: 'Data Science', category: 'Data Science', color: 'bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100 shadow-rose-100/20', icon: '📊', count: initialResources.filter(r => r.category === 'Data Science').length + ' Courses' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-10 pb-24 md:pb-8 relative">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-64 md:h-80 w-full overflow-hidden rounded-[2.5rem] bg-slate-900 shadow-2xl shadow-blue-200 group cursor-pointer active:scale-[0.99] transition-all"
        onClick={() => updateHeaderFeedback("Starting AI & Robotics masterclass sequence...")}
      >
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ec59a8a5-1bd0-4589-aca9-a31b8e2bfae9/learning-section-hero-dd38a2ab-1773833287657.webp" 
          className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 ease-out"
          alt="Master AI & Robotics"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-8 md:p-14 space-y-4">
          <div className="flex items-center gap-3">
            <Badge className="bg-blue-600 text-white border-none shadow-xl px-4 py-2 font-black tracking-[0.2em] rounded-xl flex items-center gap-2">
              <Sparkles size={14} /> NEW PATHWAY
            </Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-white opacity-40" />
            <span className="text-xs font-black text-blue-100 uppercase tracking-widest opacity-80">Join 2,400+ students from Bahir Dar University</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight max-w-2xl tracking-tighter">
            Master AI & <span className="text-blue-400 underline decoration-blue-500 underline-offset-8">Robotics</span>
          </h2>
          <p className="text-sm md:text-lg font-bold text-blue-100/90 mt-2 max-w-xl leading-relaxed">
            Build the future of technology with our expert-led pathways and hands-on laboratory modules.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Search and Tabs Section */}
          <div id="knowledge-repository" className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
              <div className="space-y-1.5">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Popular Resources</h3>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Expert-led technical tutorials</p>
              </div>
              <div className="relative w-full md:w-80 group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search resources..." 
                  className="h-13 w-full pl-12 pr-4 rounded-2xl bg-slate-100/80 border-2 border-transparent focus:border-blue-400 focus:bg-white focus:outline-none transition-all font-bold text-sm text-slate-700 shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { 
                    setActiveCategory(cat); 
                    updateHeaderFeedback(`Filtering library: ${cat}`); 
                  }}
                  className={cn(
                    "px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.1em] transition-all border-2 whitespace-nowrap shadow-sm hover:shadow-lg hover:translate-y-[-2px] active:scale-95",
                    activeCategory === cat ? "bg-blue-600 text-white border-blue-600 shadow-blue-100" : "bg-white text-slate-500 border-slate-100 hover:border-blue-300 hover:text-blue-600"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Resource List */}
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredResources.map((res) => (
                <motion.div
                  key={res.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card 
                    className="flex flex-col md:flex-row gap-6 p-6 hover:border-blue-300 group transition-all shadow-lg hover:shadow-2xl border-slate-100 relative overflow-hidden"
                  >
                    <div className="relative h-44 md:h-36 md:w-56 flex-shrink-0 overflow-hidden rounded-3xl bg-slate-100 border-4 border-white shadow-xl">
                      <img src={res.thumbnail} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" alt={res.title} />
                      <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors" />
                      <div className="absolute bottom-3 left-3">
                        <Badge className="bg-white/95 text-[9px] px-3 py-1.5 shadow-xl text-blue-600 font-black rounded-lg backdrop-blur-sm">{res.level}</Badge>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em] px-1">{res.category}</span>
                          <button 
                            title={res.isBookmarked ? "Remove from bookmarks" : "Bookmark tutorial"}
                            onClick={(e) => handleBookmark(res.id, e)}
                            className={cn(
                              "p-2.5 rounded-2xl transition-all active:scale-125 border-2",
                              res.isBookmarked ? "text-white bg-blue-600 border-blue-600 shadow-xl shadow-blue-100" : "text-slate-300 border-slate-100 hover:border-blue-200 hover:text-blue-500"
                            )}
                          >
                            <Bookmark size={18} fill={res.isBookmarked ? 'currentColor' : 'none'} strokeWidth={2.5} />
                          </button>
                        </div>
                        <h4 className="font-black text-slate-900 text-xl leading-snug group-hover:text-blue-600 transition-colors line-clamp-1 pr-4">
                           {res.title}
                        </h4>
                        <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">
                          {res.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-50">
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="rounded-xl h-10 px-6 font-black uppercase tracking-widest text-[10px] group/btn hover:bg-blue-600 hover:text-white transition-all shadow-none"
                          onClick={() => handleReadTutorial(res)}
                        >
                          Read Tutorial <ChevronRight size={14} className="ml-2 transition-transform group-hover/btn:translate-x-1" strokeWidth={3} />
                        </Button>
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                            <Clock size={12} strokeWidth={2.5} /> {res.readTime}
                          </span>
                          <span className="hidden sm:flex text-[10px] text-slate-400 font-black uppercase tracking-widest items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                            <Award size={12} strokeWidth={2.5} /> {res.level}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredResources.length === 0 && (
              <div className="py-24 text-center space-y-6">
                <div className="h-24 w-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto ring-4 ring-slate-100">
                  <BookOpen size={40} className="text-slate-200" />
                </div>
                <p className="text-slate-500 text-lg font-black">No resources matching your criteria</p>
                <Button variant="outline" className="rounded-2xl px-10" onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}>Reset Filters</Button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-10">
          {/* Learning Domains */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900 px-1">Learning Domains</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {domains.map((c) => (
                <div 
                  key={c.label} 
                  title={`Explore ${c.label}`}
                  className={cn(
                    'flex items-center gap-5 rounded-[2.5rem] p-6 border-2 transition-all active:scale-95 cursor-pointer hover:shadow-2xl hover:translate-y-[-4px]', 
                    c.color,
                    activeCategory === c.category && "ring-4 ring-blue-500/20 border-blue-400"
                  )}
                  onClick={() => handleDomainClick(c.category)}
                >
                  <div className="h-14 w-14 rounded-3xl bg-white flex items-center justify-center text-3xl shadow-sm">
                    {c.icon}
                  </div>
                  <div className="flex-1">
                    <span className="text-[13px] font-black uppercase tracking-wider block">{c.label}</span>
                    <span className="text-[10px] font-bold opacity-70 uppercase tracking-widest mt-1 block">{c.count}</span>
                  </div>
                  <ChevronRight size={20} strokeWidth={3} className="opacity-30" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Stats Card */}
          <Card className="bg-slate-900 text-white border-none p-8 space-y-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-blue-600 rounded-full blur-[80px] opacity-40" />
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <Award size={80} strokeWidth={1} />
            </div>
            
            <div className="flex items-center gap-3 relative z-10">
              <div className="h-12 w-12 bg-amber-400 rounded-2xl flex items-center justify-center text-slate-900 shadow-xl shadow-amber-400/20">
                <LayoutDashboard size={24} />
              </div>
              <div>
                <h4 className="font-black text-[12px] uppercase tracking-[0.2em]">Your Learning Stats</h4>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Global Ranking Matrix</p>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div className="space-y-1">
                   <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Courses Finished</span>
                   <p className="text-xs text-blue-400 font-bold">Top 5% this month</p>
                </div>
                <span className="text-3xl font-black tracking-tighter">12 <span className="text-sm text-slate-500">/ 20</span></span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <div className="space-y-1">
                   <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Time Spent</span>
                   <p className="text-xs text-blue-400 font-bold">Continuous Learning</p>
                </div>
                <span className="text-3xl font-black tracking-tighter">48.5h</span>
              </div>
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                   <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Member Rank</span>
                   <p className="text-xs text-amber-400/80 font-bold">Ascending Elite</p>
                </div>
                <span className="text-3xl font-black text-amber-400 tracking-tighter italic">Expert-II</span>
              </div>
            </div>

            <Button 
              className="w-full h-14 bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/40 mt-6 font-black uppercase tracking-widest rounded-2xl border-none gap-3 active:scale-95" 
              onClick={() => {
                updateHeaderFeedback("Accessing technical matrix dashboard...");
                toast.success("Navigating to Dashboard", { description: "Opening your professional profile and stats." });
                if (onNavigate) onNavigate('profile');
              }}
            >
              <LayoutDashboard size={18} /> View Dashboard
            </Button>
          </Card>
        </div>
      </div>

      {/* Tutorial Modal */}
      <Modal 
        isOpen={!!selectedResource} 
        onClose={() => setSelectedResource(null)} 
        title={selectedResource?.title || 'Technical Tutorial'}
      >
        {selectedResource && (
          <div className="space-y-8">
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-2xl group border-4 border-slate-50">
              <img src={selectedResource.thumbnail} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" alt={selectedResource.title} />
              <div className="absolute inset-0 bg-blue-900/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  className="h-24 w-24 bg-white/30 backdrop-blur-xl rounded-full flex items-center justify-center text-white hover:scale-110 hover:bg-white/50 transition-all shadow-2xl ring-8 ring-white/10"
                  onClick={() => {
                    updateHeaderFeedback(`Streaming technical lecture: ${selectedResource.title}`);
                    toast.info("Video player initialized", { description: "Secure technical stream starting now." });
                  }}
                >
                  <PlayCircle size={56} fill="currentColor" className="ml-1 text-white" />
                </button>
              </div>
              <div className="absolute top-6 right-6">
                <Badge className="bg-black/60 backdrop-blur-md text-white border-none px-4 py-2 font-black tracking-widest text-[9px]">{selectedResource.level}</Badge>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge className="bg-blue-600 px-4 py-2 font-black tracking-widest">{selectedResource.category}</Badge>
              <div className="flex items-center gap-4 ml-auto">
                 <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                   <Clock size={14} strokeWidth={2.5} /> {selectedResource.readTime}
                 </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="h-1.5 w-8 bg-blue-600 rounded-full" />
                 <h3 className="text-2xl font-black text-slate-900 tracking-tight">Technical Syllabus</h3>
              </div>
              <p className="text-base text-slate-600 leading-relaxed font-medium">
                {selectedResource.description}
              </p>
              <div className="bg-blue-50/50 p-8 rounded-[2rem] border-2 border-blue-100/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles size={48} className="text-blue-600" />
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-bold relative z-10">
                  In this comprehensive technical guide, we'll dive deep into the professional implementation of {selectedResource.category.toLowerCase()}. 
                  You'll master core theoretical foundations as well as practical, production-ready methodologies used at labs like BNMIL.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-100">
              <Button 
                className="flex-[2] h-16 rounded-[1.5rem] gap-3 font-black uppercase tracking-[0.1em] shadow-2xl shadow-blue-200 active:scale-95" 
                onClick={() => {
                  updateHeaderFeedback(`Starting: ${selectedResource.title}`);
                  toast.success("Course Enrollment Confirmed", { description: "You have been added to the student roster." });
                }}
              >
                <BookOpen size={20} strokeWidth={2.5} /> Enroll Now
              </Button>
              <Button 
                variant="outline" 
                className={cn(
                  "flex-1 h-16 rounded-[1.5rem] transition-all font-black uppercase tracking-[0.1em] gap-2 active:scale-95 border-2",
                  selectedResource.isBookmarked && "bg-blue-50 border-blue-300 text-blue-600"
                )}
                onClick={() => handleBookmark(selectedResource.id)}
              >
                <Bookmark size={20} fill={selectedResource.isBookmarked ? 'currentColor' : 'none'} strokeWidth={2.5} />
                {selectedResource.isBookmarked ? 'Saved' : 'Save'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};