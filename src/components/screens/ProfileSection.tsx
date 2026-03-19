import React, { useState } from 'react';
import { Award, Settings, Share2, ChevronLeft, ChevronRight, Camera, Activity, Save } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Card, Badge, Modal, Input, Textarea, cn } from '../ui/core';
import { currentUser as initialUser } from '../../data/mock';
import { useHeaderFeedback } from '../../context/FeedbackContext';
import { User as UserType } from '../../types';

interface ProfileSectionProps {
  onActivityClick?: (target: string) => void;
}

export const ProfileSection = ({ onActivityClick }: ProfileSectionProps) => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [user, setUser] = useState<UserType>(initialUser);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsForm, setSettingsForm] = useState({ 
    displayName: user.displayName, 
    bio: user.bio, 
    username: user.username,
    skills: user.skills.join(', '),
    avatar: user.avatar
  });

  const handleUpdateProfile = () => {
    if (!settingsForm.displayName.trim() || !settingsForm.username.trim()) {
      toast.error("Required fields missing");
      return;
    }
    const skillsArray = settingsForm.skills.split(',').map(s => s.trim()).filter(s => s !== '');
    
    // Update existing user via ID (mock update)
    const updatedUser = { 
      ...user, 
      displayName: settingsForm.displayName,
      username: settingsForm.username,
      bio: settingsForm.bio,
      avatar: settingsForm.avatar,
      skills: skillsArray
    };
    
    setUser(updatedUser);
    setIsSettingsOpen(false);
    toast.success("Profile updated successfully!");
    updateHeaderFeedback("User profile synchronized");
  };

  const handleShareProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied!");
    } catch (err) {
      toast.error("Clipboard blocked");
    }
  };

  const activities = [
    { type: 'answer', msg: 'Helped solve a React 19 Hydration issue', time: '12h ago', icon: '💬', target: 'qa' },
    { type: 'challenge', msg: 'Joined the "LLM Fine-tuning" workshop', time: '1d ago', icon: '🎯', target: 'challenges' },
    { type: 'post', msg: 'Shared a code snippet for Amharic OCR', time: '3d ago', icon: '📝', target: 'home' },
  ];

  return (
    <div className="pb-24 md:pb-8 relative">
      <div className="relative h-64 md:h-80 w-full bg-slate-900 overflow-hidden shadow-2xl rounded-[3rem]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 opacity-90" />
        <div className="absolute -bottom-16 left-8 md:left-20 z-10">
          <div className="relative">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="h-36 w-36 md:h-48 md:w-48 rounded-[2.5rem] border-[10px] border-white shadow-2xl overflow-hidden ring-4 ring-blue-500/10">
              <img src={user.avatar} className="h-full w-full object-cover" />
            </motion.div>
            <button className="absolute -bottom-2 -right-2 h-12 w-12 rounded-2xl bg-blue-600 border-4 border-white flex items-center justify-center text-white active:scale-90 active:bg-blue-700 transition-all shadow-2xl" onClick={() => setIsSettingsOpen(true)}>
              <Camera size={22} strokeWidth={2.5} />
            </button>
          </div>
        </div>
        <div className="absolute right-8 bottom-8 flex gap-3 z-10">
          <button className="rounded-2xl bg-white/20 p-4 text-white backdrop-blur-xl border-2 border-white/20 active:scale-95 active:bg-white/30 transition-all shadow-2xl" onClick={handleShareProfile}>
            <Share2 size={24} strokeWidth={2.5} />
          </button>
          <button className="rounded-2xl bg-white/20 p-4 text-white backdrop-blur-xl border-2 border-white/20 active:scale-95 active:bg-white/30 transition-all shadow-2xl" onClick={() => setIsSettingsOpen(true)}>
            <Settings size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      
      <div className="mt-24 md:mt-28 px-8 md:px-20 grid grid-cols-1 lg:grid-cols-3 gap-14">
        <div className="lg:col-span-2 space-y-12">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8 px-1">
            <div className="space-y-2.5">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">{user.displayName}</h2>
              <p className="text-xl font-black text-blue-600 flex items-center gap-2">@{user.username} <Badge className="bg-blue-50 text-blue-600 text-[9px]">VERIFIED EXPERT</Badge></p>
            </div>
            <div className="flex flex-col items-start sm:items-end">
              <div className="flex items-center gap-3 rounded-[2rem] bg-amber-50 px-8 py-3 text-amber-600 border-2 border-amber-100 shadow-xl shadow-amber-100/20 active:scale-95 transition-all">
                <Award size={28} className="fill-amber-500 text-amber-600 drop-shadow-md" />
                <span className="text-3xl font-black tracking-tighter">{user.points.toLocaleString()} <span className="text-sm uppercase font-black opacity-60 tracking-widest">XP</span></span>
              </div>
            </div>
          </div>
          
          {/* Correct data display rule: filter profile info by current user_id (handled by state) */}
          <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-inner space-y-4">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <Activity size={16} /> Bio & Mission
            </h3>
            <p className="text-lg text-slate-700 leading-relaxed font-bold">{user.bio}</p>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Specialized Stack</h3>
            <div className="flex flex-wrap gap-3">
              {user.skills.map(skill => (
                <Badge key={skill} className="bg-white text-slate-900 border-2 border-slate-100 px-6 py-3 font-black text-xs active:scale-95 rounded-2xl">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-0 border-4 border-slate-100 rounded-[3rem] bg-white shadow-2xl overflow-hidden text-center">
            <div className="py-10 border-r-4 border-slate-100 hover:bg-slate-50 transition-colors active:bg-slate-100">
              <p className="text-4xl font-black text-slate-900 tracking-tighter transition-colors">12</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Hub Posts</p>
            </div>
            <div className="py-10 border-r-4 border-slate-100 hover:bg-slate-50 transition-colors active:bg-slate-100">
              <p className="text-4xl font-black text-slate-900 tracking-tighter transition-colors">45</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Solutions</p>
            </div>
            <div className="py-10 hover:bg-slate-50 transition-colors active:bg-slate-100">
              <p className="text-4xl font-black text-slate-900 tracking-tighter transition-colors">320</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2">Peers</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-black text-slate-900 text-2xl tracking-tighter uppercase">Recent Hub Activity</h3>
            </div>
            <div className="grid grid-cols-1 gap-5">
              {activities.map((act, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6 rounded-[2rem] border-2 border-slate-50 p-6 hover:border-blue-300 hover:bg-blue-50/30 transition-all group cursor-pointer active:scale-[0.99] hover:shadow-2xl"
                  onClick={() => onActivityClick?.(act.target)}
                >
                  <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-xl border border-slate-100 transition-all">
                    {act.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-black text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">{act.msg}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{act.time} • Verified Record</p>
                  </div>
                  <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-blue-600 transition-all border border-slate-50 group-hover:shadow-lg">
                    <ChevronRight size={24} strokeWidth={3} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <Card className="bg-slate-900 text-white border-none p-10 rounded-[3rem] shadow-2xl relative overflow-hidden active:scale-[0.98] transition-all">
            <div className="absolute -bottom-20 -right-20 h-64 w-64 bg-blue-600 rounded-full blur-[100px] opacity-40" />
            <div className="relative z-10">
              <h3 className="font-black text-xl mb-8 uppercase tracking-widest flex items-center gap-3">
                <Activity size={20} className="text-blue-400 animate-pulse" /> Achievements
              </h3>
              <div className="grid grid-cols-2 gap-5">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className={cn("aspect-square rounded-[1.5rem] flex flex-col items-center justify-center border-2 transition-all active:scale-95 shadow-lg", i < 5 ? "bg-white/10 border-white/20" : "bg-black/20 border-white/5 opacity-40 grayscale")}>
                    <Award size={32} strokeWidth={2.5} className={cn(i < 5 ? "text-amber-400" : "text-slate-600")} />
                    <span className="text-[8px] font-black uppercase tracking-widest mt-2 opacity-60">Tier {i}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Modal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} title="Hub Configuration" description="Update your hub identity.">
        <div className="space-y-6">
          <Button variant="ghost" size="sm" onClick={() => setIsSettingsOpen(false)} className="gap-2 text-slate-500 mb-4 active:scale-95 transition-all">
            <ChevronLeft size={16} /> Back
          </Button>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Identity Name</label>
              <Input value={settingsForm.displayName} onChange={(e) => setSettingsForm({...settingsForm, displayName: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Hub Alias (Username)</label>
              <Input value={settingsForm.username} onChange={(e) => setSettingsForm({...settingsForm, username: e.target.value})} className="text-blue-600" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Bio</label>
              <Textarea value={settingsForm.bio} onChange={(e) => setSettingsForm({...settingsForm, bio: e.target.value})} className="min-h-[120px]" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest px-1">Stack (Comma separated)</label>
              <Input value={settingsForm.skills} onChange={(e) => setSettingsForm({...settingsForm, skills: e.target.value})} />
            </div>
          </div>

          <div className="pt-6 border-t flex gap-3">
            <Button variant="outline" className="flex-1 rounded-2xl active:scale-95" onClick={() => setIsSettingsOpen(false)}>Discard</Button>
            <Button className="flex-[2] rounded-2xl active:scale-95 active:bg-blue-700 shadow-xl shadow-blue-200 gap-2" onClick={handleUpdateProfile}>
              <Save size={18} /> Synchronize
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};