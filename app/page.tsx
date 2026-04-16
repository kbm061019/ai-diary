'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Loader2 } from 'lucide-react';

// 감성 데이터 정의
const EMOTIONS = [
  { id: 0, emoji: '😊', label: '행복', color: 'bg-yellow-100 text-yellow-600' },
  { id: 1, emoji: '😟', label: '슬픔/걱정', color: 'bg-blue-100 text-blue-600' },
  { id: 2, emoji: '😡', label: '분노', color: 'bg-red-100 text-red-600' },
  { id: 3, emoji: '😲', label: '놀람', color: 'bg-purple-100 text-purple-600' },
  { id: 4, emoji: '😌', label: '평온', color: 'bg-green-100 text-green-600' },
];

export default function Home() {
  const [diaryContent, setDiaryContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{ sentimentIndex: number; analysisResult: string; diaryTitle: string } | null>(null);
  const [currentDate, setCurrentDate] = useState({ date: '', day: '', time: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' };
      const dayOptions: Intl.DateTimeFormatOptions = { weekday: 'long' };
      const timeOptions: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };

      setCurrentDate({
        date: now.toLocaleDateString('ko-KR', options),
        day: now.toLocaleDateString('ko-KR', dayOptions),
        time: now.toLocaleTimeString('ko-KR', timeOptions),
      });
    };

    updateDateTime();
    const timer = setInterval(updateDateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleAnalyze = async () => {
    if (!diaryContent.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: diaryContent }),
      });

      if (!response.ok) throw new Error('분석 실패');

      const data = await response.json();
      setAnalysisResult(data);
    } catch (error) {
      console.error(error);
      alert('AI 분석 중 오류가 발생했습니다.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRestart = () => {
    if (confirm('일기를 새로 작성하시겠습니까? 작성 중인 내용은 사라집니다.')) {
      setDiaryContent('');
      setAnalysisResult(null);
    }
  };

  const handleSave = async () => {
    if (!analysisResult || isSaving) return;

    setIsSaving(true);
    try {
      const now = new Date();
      const formattedDate = now.toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          datetime: formattedDate,
          diary: diaryContent,
        }),
      });

      const data = await response.json();
      if (data.status === 'success') {
        alert('일기가 Google 시트에 저장되었습니다!');
        setDiaryContent('');
        setAnalysisResult(null);
      } else {
        throw new Error(data.message || '저장 실패');
      }
    } catch (error) {
      console.error(error);
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="max-w-2xl w-full flex flex-col gap-6">
        
        {/* 상단 헤더 영역 */}
        <header className="flex justify-between items-end w-full mb-2">
          <div className="flex flex-col">
            <h1 className="text-6xl font-black text-[#1e293b] tracking-tight">
              {currentDate.date}
            </h1>
            <div className="flex items-center gap-2 text-[#64748b] font-bold mt-2">
              <span>{currentDate.day}</span>
              <span className="w-1.5 h-1.5 bg-[#cbd5e1] rounded-full"></span>
              <span>{currentDate.time}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <button className="flex items-center gap-2 px-5 py-2 bg-white border border-[#e2e8f0] rounded-2xl text-[#475569] font-bold text-sm shadow-sm hover:bg-[#f8fafc] transition-all">
              <BookOpen className="w-4 h-4 text-[#6366f1]" />
              일기 목록
            </button>
            <h2 className="text-2xl font-black text-[#1e293b]">오늘의 일기 회고</h2>
          </div>
        </header>

        {/* 일기 작성 영역 */}
        <div className="bg-white rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.04)] p-10 relative min-h-[420px] flex flex-col border border-[#f1f5f9]">
          <textarea
            className="flex-1 w-full bg-transparent border-none focus:ring-0 focus:outline-none text-xl font-medium text-[#475569] placeholder-[#94a3b8] resize-none overflow-y-auto custom-scrollbar leading-relaxed"
            placeholder="오늘 하루는 어떠셨나요? 당신의 마음을 들려주세요."
            value={diaryContent}
            onChange={(e) => setDiaryContent(e.target.value)}
          />
          
          <div className="flex justify-between items-center mt-4">
            <div className="flex gap-2">
              <button
                onClick={handleRestart}
                className="px-6 py-3 rounded-2xl font-bold text-[#64748b] bg-[#f1f5f9] hover:bg-[#e2e8f0] transition-all"
              >
                재시작
              </button>
              <button
                onClick={handleSave}
                disabled={!analysisResult || isSaving}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-white bg-[#1e293b] hover:bg-[#0f172a] transition-all disabled:opacity-30"
              >
                {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSaving ? '저장 중...' : '저장'}
              </button>
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !diaryContent.trim()}
              className={`flex items-center gap-2 px-8 py-4 rounded-3xl font-bold text-white transition-all shadow-lg active:scale-95 disabled:opacity-50 ${
                isAnalyzing ? 'bg-[#818cf8] cursor-not-allowed' : 'bg-gradient-to-r from-[#6366f1] to-[#818cf8] hover:shadow-[#6366f1]/30'
              }`}
            >
              {isAnalyzing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {isAnalyzing ? 'AI 분석 중...' : 'AI 분석하기'}
            </button>
          </div>
        </div>

        {/* AI 생성 제목 영역 */}
        <AnimatePresence>
          {analysisResult?.diaryTitle && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex justify-center -mb-2"
            >
              <div className="bg-white px-6 py-2 rounded-full border border-[#e2e8f0] shadow-sm">
                <span className="text-sm font-black text-[#6366f1] mr-2">TITLE</span>
                <span className="text-lg font-bold text-[#1e293b]">{analysisResult.diaryTitle}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 감성 이모지 영역 */}
        <div className="bg-white/60 backdrop-blur-xl rounded-[40px] p-8 border border-white shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center gap-2">
            {EMOTIONS.map((emotion) => {
              const isSelected = analysisResult?.sentimentIndex === emotion.id;
              return (
                <div key={emotion.id} className="relative flex flex-col items-center">
                  <motion.div
                    animate={{
                      scale: isSelected ? 1.3 : 1,
                      filter: isSelected ? 'grayscale(0%)' : 'grayscale(100%)',
                      opacity: isSelected ? 1 : 0.4,
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl shadow-inner bg-[#f8fafc] cursor-default`}
                  >
                    {emotion.emoji}
                  </motion.div>
                  {isSelected && (
                    <motion.span
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-bold text-[#6366f1] mt-2 absolute -bottom-6"
                    >
                      {emotion.label}
                    </motion.span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* AI 일기 감성 분석 결과 영역 */}
        <AnimatePresence>
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#6366f1] to-[#818cf8] rounded-[40px] p-1 shadow-xl"
            >
              <div className="bg-white rounded-[38px] p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-[#f5f3ff] rounded-xl">
                    <Sparkles className="w-5 h-5 text-[#6366f1]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1e293b]">AI 일기 감성 분석 결과</h3>
                </div>
                <p className="text-lg text-[#475569] leading-relaxed font-medium">
                  {analysisResult.analysisResult}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
}
