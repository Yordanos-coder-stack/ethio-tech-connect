import React, { useState } from 'react';
import { Plus, MessageSquare, Search, ArrowBigUp, Trash2, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { Button, Card, Badge, Modal, Input, Textarea, cn } from '../ui/core';
import { mockQuestions as initialQuestions, currentUser, mockAnswers as initialAnswers } from '../../data/mock';
import { useHeaderFeedback } from '../../context/FeedbackContext';
import { Question, Answer } from '../../types';

interface QASectionProps {
  isAskModalOpen: boolean;
  setIsAskModalOpen: (open: boolean) => void;
}

export const QASection = ({ isAskModalOpen, setIsAskModalOpen }: QASectionProps) => {
  const { updateHeaderFeedback } = useHeaderFeedback();
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [answers, setAnswers] = useState<Answer[]>(initialAnswers);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [newQuestion, setNewQuestion] = useState({ title: '', content: '', category: 'AI' as any });
  const [newAnswerText, setNewAnswerText] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpvote = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setQuestions(prev => prev.map(q => {
      if (q.question_id === id) {
        const isUpvoted = !q.isUpvoted;
        if (isUpvoted) toast.success("Upvoted!");
        return { 
          ...q, 
          upvotes: isUpvoted ? q.upvotes + 1 : q.upvotes - 1,
          isUpvoted 
        };
      }
      return q;
    }));
  };

  const handleAskQuestion = () => {
    if (!newQuestion.title.trim() || !newQuestion.content.trim()) return;
    
    const question: Question = {
      question_id: `question_${Date.now()}`,
      user_id: currentUser.id,
      author: currentUser,
      title: newQuestion.title,
      content: newQuestion.content,
      category: newQuestion.category,
      upvotes: 0,
      answersCount: 0,
      timestamp: 'Just now',
      isUpvoted: false
    };

    setQuestions([question, ...questions]);
    setIsAskModalOpen(false);
    setNewQuestion({ title: '', content: '', category: 'AI' });
    toast.success("Question posted!");
  };

  const handlePostAnswer = (questionId: string) => {
    if (!newAnswerText.trim()) return;
    
    const newAnswer: Answer = {
      answer_id: `answer_${Date.now()}`,
      question_id: questionId,
      user_id: currentUser.id,
      author: currentUser,
      answer_text: newAnswerText,
      upvotes: 0,
      isAccepted: false,
      timestamp: 'Just now'
    };

    setAnswers([newAnswer, ...answers]);
    setQuestions(prev => prev.map(q => 
      q.question_id === questionId ? { ...q, answersCount: q.answersCount + 1 } : q
    ));
    
    if (selectedQuestion?.question_id === questionId) {
      setSelectedQuestion({ ...selectedQuestion, answersCount: selectedQuestion.answersCount + 1 });
    }

    setNewAnswerText('');
    toast.success("Answer submitted!");
  };

  const handleDeleteQuestion = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setQuestions(prev => prev.filter(q => q.question_id !== id));
    toast.error("Question removed");
  };

  const categories = ['All', 'AI', 'Web Dev', 'Robotics', 'Data Science', 'Mobile'];
  const filteredQuestions = questions.filter(q => {
    const matchesCat = activeCategory === 'All' || q.category === activeCategory;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         q.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Correct data display rule: filter answers by question_id
  const questionAnswers = answers.filter(a => a.question_id === selectedQuestion?.question_id);

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            Knowledge Hub 💡
          </h2>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest opacity-80">Collaborative Problem Solving</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input 
              placeholder="Search..." 
              className="pl-11"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button size="lg" className="rounded-2xl px-8 shadow-xl shadow-blue-200 active:scale-95" onClick={() => setIsAskModalOpen(true)}>
            <Plus size={20} strokeWidth={3} /> Ask Question
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide -mx-1 px-1">
        {categories.map((cat) => (
          <Badge 
            key={cat} 
            variant={activeCategory === cat ? 'primary' : 'secondary'}
            className="cursor-pointer whitespace-nowrap px-8 py-3 rounded-2xl active:scale-95"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence initial={false} mode="popLayout">
          {filteredQuestions.map((q) => (
            <motion.div
              key={q.question_id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card 
                className="group h-full flex flex-col p-0 overflow-hidden border-2 border-slate-50 hover:border-blue-300 shadow-lg transition-all active:scale-[0.99]"
                onClick={() => setSelectedQuestion(q)}
              >
                <div className="p-6 flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <Badge className="bg-blue-50 text-blue-600 border-none px-3 py-1.5">{q.category}</Badge>
                    <span className="text-[10px] text-slate-400 font-black uppercase">{q.timestamp}</span>
                  </div>
                  <h3 className="font-black text-slate-900 text-lg group-hover:text-blue-600 transition-colors line-clamp-2">{q.title}</h3>
                  <p className="line-clamp-2 text-sm text-slate-500 font-medium leading-relaxed">{q.content}</p>
                </div>
                <div className="flex items-center justify-between p-5 bg-slate-50/50 border-t mt-auto">
                  <div className="flex items-center gap-4">
                    <button className={cn("flex items-center gap-2 px-3 py-2 rounded-2xl active:scale-150 transition-all", q.isUpvoted ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600')} onClick={(e) => handleUpvote(q.question_id, e)}>
                      <ArrowBigUp size={20} fill={q.isUpvoted ? 'currentColor' : 'none'} />
                      <span className="text-xs font-black">{q.upvotes}</span>
                    </button>
                    <div className="flex items-center gap-2 text-slate-500 font-black text-[11px] uppercase">
                      <MessageSquare size={16} /> {q.answersCount} Answers
                    </div>
                  </div>
                  {q.author.id === currentUser.id && (
                    <button className="p-2.5 text-slate-300 hover:text-red-500 active:scale-90 transition-all" onClick={(e) => handleDeleteQuestion(q.question_id, e)}>
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal isOpen={isAskModalOpen} onClose={() => setIsAskModalOpen(false)} title="New Inquiry">
        <div className="space-y-6">
          <Input 
            placeholder="Inquiry Title"
            className="text-lg font-black h-14"
            value={newQuestion.title}
            onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
          />
          <div className="flex flex-wrap gap-2">
            {['AI', 'Web Dev', 'Robotics', 'Data Science', 'Mobile'].map(cat => (
              <button
                key={cat}
                onClick={() => setNewQuestion({...newQuestion, category: cat as any})}
                className={cn(
                  "px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase transition-all",
                  newQuestion.category === cat ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <Textarea 
            placeholder="Describe the problem..."
            className="min-h-[160px]"
            value={newQuestion.content}
            onChange={(e) => setNewQuestion({...newQuestion, content: e.target.value})}
          />
          <Button className="w-full h-14 active:scale-95 shadow-xl shadow-blue-200" onClick={handleAskQuestion}>
            Broadcast to Hub
          </Button>
        </div>
      </Modal>

      <Modal isOpen={!!selectedQuestion} onClose={() => setSelectedQuestion(null)} title="Discussion">
        {selectedQuestion && (
          <div className="space-y-8">
            <div className="space-y-5">
              <h2 className="text-2xl font-black text-slate-900 leading-tight">{selectedQuestion.title}</h2>
              <div className="bg-slate-50 p-6 rounded-3xl border">
                <p className="text-base text-slate-700 font-medium">{selectedQuestion.content}</p>
              </div>
            </div>
            <div className="border-t pt-8 space-y-6">
              <h3 className="font-black text-[12px] text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                <Award size={16} className="text-amber-500" /> Peer Solutions
              </h3>
              <div className="space-y-5">
                {questionAnswers.map((answer) => (
                  <Card key={answer.answer_id} className={cn("bg-white border-2 p-6 shadow-xl", answer.isAccepted ? "border-emerald-100" : "border-slate-50")}>
                    <p className="text-sm text-slate-700 font-medium">"{answer.answer_text}"</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase mt-3">@{answer.author.username} • {answer.timestamp}</p>
                  </Card>
                ))}
              </div>
              <div className="pt-6 space-y-4">
                <Textarea 
                  placeholder="Share your expertise..."
                  className="min-h-[140px]"
                  value={newAnswerText}
                  onChange={(e) => setNewAnswerText(e.target.value)}
                />
                <Button className="w-full h-14 active:scale-95 shadow-xl shadow-blue-200" onClick={() => handlePostAnswer(selectedQuestion.question_id)} disabled={!newAnswerText.trim()}>
                  Finalize Solution
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};