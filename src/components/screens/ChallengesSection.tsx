import React, { useState } from 'react';
import { Award, ExternalLink, Trophy, Users, Clock, Send, Eye, Sparkles, ChevronRight, X, Github, Monitor, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Card, Badge, Modal, Input, Textarea, cn } from '../ui/core';
import { mockChallenges as initialChallenges, currentUser } from '../../data/mock';
import { useHeaderFeedback } from '../../context/FeedbackContext';
import { Challenge } from '../../types';

export const ChallengesSection = () => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showSubmissions, setShowSubmissions] = useState<Challenge | null>(null);
  const [isJoining, setIsJoining] = useState<string | null>(null);
  const [submissionForm, setSubmissionForm] = useState({ url: '', notes: '' });

  const handleJoin = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsJoining(id);
    updateHeaderFeedback(`Preparing submission vault for technical entry...`);
  };

  const handleFinishJoin = (id: string) => {
    if (!submissionForm.url.trim()) {
      toast.error("Submission URL required", { description: "Please provide a GitHub or live link." });
      return;
    }
    setChallenges(prev => prev.map(c => 
      c.id === id ? { ...c, participants: c.participants + 1, isJoined: true } : c
    ));
    setIsJoining(null);
    setSubmissionForm({ url: '', notes: '' });
    toast.success("Submission received!", {
      description: "Your technical entry has been queued for expert review.",
      icon: <CheckCircle2 className="text-emerald-500" size={16} />
    });
    updateHeaderFeedback("Project submission received. Results in 5 days.");
  };

  const handleViewSubmissions = (challenge: Challenge, e: React.MouseEvent) => {
    e.stopPropagation();
    setShowSubmissions(challenge);
    updateHeaderFeedback(`Viewing ${challenge.participants} other submissions...`);
  };

  const handleChallengeItemClick = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    updateHeaderFeedback(`Challenge: ${challenge.title}`);
  };

  return (
    <div className="p-4 md:p-8 space-y-10 pb-24 md:pb-8 relative">
      <div className="flex flex-col sm:flex-row items-center gap-8 rounded-[2.5rem] bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 p-10 md:p-14 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 h-64 w-64 bg-white/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10" />
        
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-xl flex-shrink-0 shadow-2xl ring-4 ring-white/10">
          <Award size={48} strokeWidth={2.5} className="text-amber-300 drop-shadow-lg" />
        </div>
        
        <div className="relative flex-1 text-center sm:text-left space-y-3">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Badge className="bg-amber-400 text-slate-900 border-none px-4 font-black tracking-widest">SEASON 4</Badge>
            <span className="text-xs font-black text-blue-100 uppercase tracking-widest opacity-80">Week 2 Live</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">
            BNMIL Hub <span className="text-amber-300">Leaderboard</span>
          </h2>
          <p className="text-base md:text-lg font-bold text-blue-100 leading-relaxed max-w-xl opacity-90">
            You are in the top 15% this week! Join more challenges to climb higher.
          </p>
        </div>
        
        <button 
          title="View full leaderboard externally"
          className="relative rounded-2xl bg-white text-blue-600 p-5 hover:bg-blue-50 transition-all active:scale-90 shadow-xl shadow-blue-900/20 group"
          onClick={() => updateHeaderFeedback("Opening global hub leaderboards...")}
        >
          <ExternalLink size={28} strokeWidth={2.5} className="group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
        <div className="space-y-1.5">
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
             Hub Competitions <Sparkles className="text-amber-500 animate-pulse" size={20} />
          </h3>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest opacity-80">
            Prove your technical skills & earn XP
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 font-black border-2 border-emerald-100 px-6 py-2.5 rounded-2xl shadow-sm text-xs tracking-[0.1em]">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" /> LIVE SPRINT
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence initial={false} mode="popLayout">
          {challenges.map((challenge) => (
            <motion.div 
              key={challenge.id} 
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Card 
                className="group relative overflow-hidden border-l-[12px] border-l-blue-600 p-8 hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)] transition-all h-full flex flex-col cursor-pointer active:scale-[0.99] border-slate-100/50"
                onClick={() => handleChallengeItemClick(challenge)}
              >
                <div className="flex justify-between items-start mb-6">
                  <Badge className={cn(
                    "font-black px-4 py-2 rounded-xl text-[10px] tracking-widest border-none",
                    challenge.difficulty === 'Hard' ? 'bg-red-50 text-red-600 shadow-sm shadow-red-100' : 'bg-amber-50 text-amber-600 shadow-sm shadow-amber-100'
                  )}>
                    {challenge.difficulty} SPRINT
                  </Badge>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-black text-blue-600 tracking-tighter group-hover:scale-110 transition-transform">+{challenge.rewardPoints} XP</span>
                    <span className="text-[10px] text-slate-400 font-black mt-1 tracking-[0.2em] uppercase">Reward Capacity</span>
                  </div>
                </div>

                <h4 className="font-black text-slate-900 mb-4 text-2xl tracking-tight leading-tight group-hover:text-blue-600 transition-colors">{challenge.title}</h4>
                <p className="text-sm text-slate-500 font-bold leading-relaxed mb-8 flex-1 line-clamp-2 pr-4">{challenge.description}</p>
                
                <div className="flex gap-3 mb-8">
                   <button 
                    className="flex items-center gap-2.5 text-[11px] font-black text-slate-400 hover:text-blue-600 transition-all uppercase tracking-widest p-3 px-5 rounded-2xl bg-slate-50/80 hover:bg-blue-50 active:scale-95"
                    onClick={(e) => handleViewSubmissions(challenge, e)}
                  >
                    <Eye size={16} strokeWidth={2.5} /> Peer Submissions
                  </button>
                </div>

                <div className="flex items-center justify-between border-t-2 border-slate-50 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {[1,2,3].map(i => (
                        <motion.img 
                          key={i} 
                          whileHover={{ y: -4, zIndex: 10 }}
                          src={`https://i.pravatar.cc/100?u=${i+25}`} 
                          className="h-9 w-9 rounded-xl border-4 border-white shadow-xl cursor-pointer object-cover flex-shrink-0" 
                          onClick={(e) => { e.stopPropagation(); updateHeaderFeedback("Viewing hub competitor profile"); }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{challenge.participants} Joined</span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-red-500 font-black uppercase tracking-widest flex items-center gap-2 bg-red-50 px-3 py-2 rounded-xl">
                      <Clock size={14} strokeWidth={2.5} className="animate-pulse" /> {challenge.deadline}
                    </span>
                    <Button 
                      size="md" 
                      className={cn(
                        "rounded-2xl px-8 h-12 text-[11px] font-black uppercase tracking-widest shadow-2xl transition-all",
                        challenge.isJoined ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" : "bg-blue-600 shadow-blue-200"
                      )} 
                      onClick={(e) => handleJoin(challenge.id, e)}
                      disabled={challenge.isJoined}
                    >
                      {challenge.isJoined ? (
                        <span className="flex items-center gap-2"><CheckCircle2 size={16} /> Submitted</span>
                      ) : 'Enroll'}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal 
        isOpen={!!selectedChallenge} 
        onClose={() => setSelectedChallenge(null)} 
        title="Competition Briefing"
      >
        {selectedChallenge && (
          <div className="space-y-10">
            <div className="flex justify-between items-center bg-slate-50 p-6 rounded-[2rem] border-2 border-slate-100 shadow-inner">
              <div className="space-y-1">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Complexity Level</p>
                 <Badge className="bg-blue-600 text-white border-none px-5 py-2 rounded-xl">{selectedChallenge.difficulty}</Badge>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-blue-600 tracking-tighter">+{selectedChallenge.rewardPoints} XP</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Technical Reward</p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Technical Objectives</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                {selectedChallenge.description}
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-3xl border-2 border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={18} className="text-blue-500" strokeWidth={2.5} />
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Active Hub Competitors</span>
                  </div>
                  <p className="text-2xl font-black">{selectedChallenge.participants}</p>
                </div>
                <div className="bg-red-50 p-5 rounded-3xl border-2 border-red-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={18} className="text-red-500" strokeWidth={2.5} />
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Submission Window</span>
                  </div>
                  <p className="text-2xl font-black text-red-600">{selectedChallenge.deadline}</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
              <Button 
                className="w-full h-14 rounded-2xl gap-3 font-black uppercase tracking-widest shadow-2xl shadow-blue-200"
                disabled={selectedChallenge.isJoined}
                onClick={() => handleJoin(selectedChallenge.id)}
              >
                {selectedChallenge.isJoined ? 'Entry Under Evaluation' : 'Finalize Technical Entry'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal 
        isOpen={!!isJoining} 
        onClose={() => setIsJoining(null)} 
        title="Submit Technical Solution"
        description="Provide your architecture URL or repository link for hub evaluation."
      >
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Solution Link (GitHub / Demo)</label>
            <div className="relative">
              <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <Input 
                placeholder="https://github.com/bnmil-dev/solution"
                className="h-14 pl-12 bg-slate-50/50 font-black shadow-inner focus:bg-white text-blue-600"
                value={submissionForm.url}
                onChange={(e) => setSubmissionForm({...submissionForm, url: e.target.value})}
                autoFocus
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Implementation Notes</label>
            <Textarea 
              placeholder="Explain your algorithms, stack used, and any unique optimizations..."
              className="min-h-[140px] bg-slate-50/50 shadow-inner focus:bg-white text-base font-bold rounded-3xl"
              value={submissionForm.notes}
              onChange={(e) => setSubmissionForm({...submissionForm, notes: e.target.value})}
            />
          </div>

          <Button 
            className="w-full h-14 rounded-2xl gap-3 font-black uppercase tracking-widest shadow-2xl shadow-emerald-200 bg-emerald-600 hover:bg-emerald-700 active:scale-95"
            onClick={() => isJoining && handleFinishJoin(isJoining)}
          >
            <Send size={20} strokeWidth={2.5} /> Deploy Submission
          </Button>
        </div>
      </Modal>

      <Modal 
        isOpen={!!showSubmissions} 
        onClose={() => setShowSubmissions(null)} 
        title="Peer Solution Vault"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Recent Submissions</h4>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-xl">Public Archive</span>
          </div>
          
          <div className="space-y-4">
            {[1,2,3,4].map(i => (
              <div 
                key={i} 
                className="flex items-center gap-5 p-5 rounded-3xl border-2 border-slate-50 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
              >
                <img src={`https://i.pravatar.cc/100?u=${i+30}`} className="h-12 w-12 rounded-2xl flex-shrink-0 shadow-md group-hover:rotate-3 transition-transform object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-black text-slate-900 group-hover:text-blue-600">Solution Entry #{i*124}</p>
                  <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mt-1">@dev_hub_user_{i}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-2xl h-11 w-11 hover:bg-white hover:shadow-lg transition-all active:scale-90"
                  onClick={() => updateHeaderFeedback(`Inspecting peer submission architecture by @dev_hub_user_${i}`)}
                >
                  <Monitor size={18} strokeWidth={2.5} />
                </Button>
              </div>
            ))}
            
            {showSubmissions?.isJoined && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-5 p-6 rounded-[2rem] border-2 border-emerald-500 bg-emerald-50 shadow-xl shadow-emerald-100"
              >
                <img src={currentUser.avatar} className="h-12 w-12 rounded-2xl border-2 border-emerald-500 flex-shrink-0 shadow-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-black text-emerald-900">Your Hub Submission</p>
                  <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mt-1">@{currentUser.username}</p>
                </div>
                <Badge className="bg-emerald-600 text-white border-none px-4 py-2 font-black rounded-xl shadow-md">EVALUATING</Badge>
              </motion.div>
            )}
          </div>
          
          <Button 
            variant="outline" 
            className="w-full h-12 rounded-2xl text-[11px] font-black uppercase tracking-widest border-2 border-slate-100 hover:bg-slate-50 transition-all"
            onClick={() => setShowSubmissions(null)}
          >
            Back to Competition
          </Button>
        </div>
      </Modal>
    </div>
  );
};