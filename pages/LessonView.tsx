import React, { useState, useEffect } from 'react';
import { Lesson, LessonType, Course } from '../types';
import { Button, Card, ProgressBar } from '../components/ui';
import { ChevronLeft, CheckCircle, Bot, Send, Clock, Award, FileText, PlayCircle } from 'lucide-react';
import { askAiTutor } from '../services/geminiService';

interface LessonViewProps {
  lesson: Lesson;
  course: Course;
  onComplete: (lessonId: string, score: number) => void;
  onBack: () => void;
  isCompleted: boolean;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, course, onComplete, onBack, isCompleted }) => {
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // AI Chat State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Reset states when lesson changes
  useEffect(() => {
    setQuizIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setAiResponse('');
    setAiQuery('');
    setIsAiOpen(false);
  }, [lesson.id]);

  const handleFinishLesson = () => {
    onComplete(lesson.id, score);
  };

  const handleQuizAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const submitAnswer = () => {
    if (selectedOption === null || !lesson.questions) return;
    
    const isCorrect = selectedOption === lesson.questions[quizIndex].correctIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    // Wait a bit to show feedback then move on
    setTimeout(() => {
      if (quizIndex < (lesson.questions?.length || 0) - 1) {
        setQuizIndex(prev => prev + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    const response = await askAiTutor(aiQuery, `Pelajaran: ${lesson.title}. Konten: ${lesson.content || 'Video pembelajaran'}`);
    setAiResponse(response);
    setIsAiLoading(false);
  };

  // Smart Video Renderer
  const renderVideoContent = () => {
    const videoSrc = lesson.videoUrl || '';
    
    // 1. Check for HTML5 Video (MP4, WebM, OGG)
    if (videoSrc.match(/\.(mp4|webm|ogg)$/i)) {
      return (
        <video 
          controls 
          className="w-full h-full object-contain bg-black"
          src={videoSrc}
        >
          Browser Anda tidak mendukung tag video.
        </video>
      );
    }

    // 2. Check for Vimeo
    const vimeoMatch = videoSrc.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
    if (vimeoMatch) {
       const vimeoId = vimeoMatch[1];
       return (
          <iframe
            src={`https://player.vimeo.com/video/${vimeoId}`}
            className="w-full h-full border-0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={lesson.title}
          ></iframe>
       );
    }

    // 3. Default: YouTube (Extract ID or use as is)
    const ytRegExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = videoSrc.match(ytRegExp);
    // If regex matches and extracted ID is 11 chars, use it. Otherwise use original string (assuming it's already an ID)
    const videoId = (match && match[2].length === 11) ? match[2] : videoSrc;
    
    return (
      <iframe 
        width="100%" 
        height="100%" 
        src={`https://www.youtube.com/embed/${videoId}`}
        title={lesson.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowFullScreen
        className="border-0"
      ></iframe>
    );
  };

  // Render Video Layout
  const renderVideo = () => (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Video Player Container */}
      <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-900/5 relative z-0">
        {renderVideoContent()}
      </div>

      {/* Video Meta & Description */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8 border-b border-slate-100 pb-8">
          <div className="flex-1">
             <div className="flex items-center gap-2 mb-3">
                <span className="bg-red-50 text-red-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-red-100 flex items-center gap-1">
                  <PlayCircle size={12} /> Video
                </span>
                <span className="text-slate-400 text-xs">•</span>
                <span className="text-slate-500 text-xs font-medium flex items-center gap-1">
                  <Clock size={12} /> {lesson.duration}
                </span>
             </div>
             <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">{lesson.title}</h1>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0">
             <div className="text-right hidden md:block">
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Nilai</div>
                <div className="font-bold text-indigo-600 text-lg">+{lesson.points} XP</div>
             </div>
             <Button onClick={handleFinishLesson} className="flex items-center gap-2 py-3 px-6 rounded-xl shadow-indigo-200">
                <span>Selesai Menonton</span> 
                <CheckCircle size={18} />
             </Button>
          </div>
        </div>

        <div>
           <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Tentang Materi Ini</h3>
           <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed">
             <p>{lesson.content}</p>
           </div>
        </div>
      </div>
    </div>
  );

  // Render Text Layout
  const renderText = () => (
    <div className="max-w-3xl mx-auto">
      <Card className="p-8 md:p-12 shadow-md border-t-4 border-t-indigo-500">
        <div className="mb-8 border-b border-slate-100 pb-8">
          <div className="flex justify-between items-start mb-4">
             <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-indigo-100 flex items-center gap-1 w-fit">
               <FileText size={12} /> Bacaan
             </span>
             <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <Clock size={14} />
                <span>{lesson.duration}</span>
             </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">{lesson.title}</h1>
          
          <div className="flex items-center gap-2">
             <span className="flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 text-yellow-600">
               <Award size={14} />
             </span>
             <span className="text-sm font-medium text-slate-600">Menyelesaikan ini memberi Anda <span className="text-indigo-600 font-bold">{lesson.points} XP</span></span>
          </div>
        </div>

        <div className="prose prose-slate prose-lg prose-indigo max-w-none text-slate-700 leading-loose">
          <div className="whitespace-pre-line">
            {lesson.content}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm italic">
            Apakah Anda sudah memahami materi di atas?
          </p>
          <Button onClick={handleFinishLesson} className="w-full md:w-auto px-8 py-3 text-base flex items-center justify-center gap-2">
             <CheckCircle size={18} /> Tandai Selesai Dibaca
          </Button>
        </div>
      </Card>
    </div>
  );

  // Render Quiz
  const renderQuiz = () => {
    if (!lesson.questions) return <div>No questions</div>;

    if (showResult) {
      const percentage = Math.round((score / lesson.questions.length) * 100);
      const passed = percentage >= 70;
      
      return (
        <Card className="max-w-xl mx-auto text-center py-12 px-8 shadow-lg">
          <div className="mb-6 flex justify-center">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl shadow-inner ${passed ? 'bg-green-100 animate-bounce' : 'bg-red-100'}`}>
              {passed ? '🎉' : '📚'}
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            {passed ? 'Selamat! Anda Lulus Kuis' : 'Belum Mencapai Target'}
          </h2>
          <p className="text-slate-500 mb-8">
            Anda menjawab <span className="font-bold text-slate-900">{score}</span> dari {lesson.questions.length} pertanyaan dengan benar.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-4 mb-8 overflow-hidden">
             <div 
               className={`h-full ${passed ? 'bg-green-500' : 'bg-red-500'} transition-all duration-1000`} 
               style={{width: `${percentage}%`}}
             />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {!passed && (
              <Button variant="outline" onClick={() => {
                setQuizIndex(0);
                setScore(0);
                setShowResult(false);
                setSelectedOption(null);
              }} className="w-full sm:w-auto">Coba Lagi</Button>
            )}
            <Button onClick={handleFinishLesson} className="w-full sm:w-auto">
              {passed ? 'Lanjut ke Materi Berikutnya' : 'Kembali ke Materi'}
            </Button>
          </div>
        </Card>
      );
    }

    const currentQ = lesson.questions[quizIndex];

    return (
      <Card className="max-w-2xl mx-auto p-6 md:p-10 shadow-md">
        <div className="mb-8">
          <div className="flex justify-between items-end mb-3">
             <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Kuis Interaktif</span>
             <span className="text-sm font-medium text-slate-500">{quizIndex + 1} / {lesson.questions.length}</span>
          </div>
          <ProgressBar progress={(quizIndex / lesson.questions.length) * 100} className="h-2" />
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-snug">{currentQ.question}</h3>

        <div className="space-y-4 mb-10">
          {currentQ.options.map((opt, idx) => (
            <div 
              key={idx}
              onClick={() => selectedOption === null && handleQuizAnswer(idx)}
              className={`p-5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 group ${
                selectedOption === idx 
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-900 shadow-md' 
                  : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
              } ${selectedOption !== null && idx === currentQ.correctIndex ? '!border-green-500 !bg-green-50 !text-green-800' : ''}
                ${selectedOption !== null && selectedOption === idx && idx !== currentQ.correctIndex ? '!border-red-500 !bg-red-50 !text-red-800' : ''}
              `}
            >
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${
                 selectedOption === idx ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-300 text-slate-400 group-hover:border-indigo-400 group-hover:text-indigo-400'
              } ${selectedOption !== null && idx === currentQ.correctIndex ? '!border-green-500 !bg-green-500 !text-white' : ''}
              `}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span className="font-medium">{opt}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100">
          <Button 
            disabled={selectedOption === null} 
            onClick={submitAnswer}
            className="w-full md:w-auto px-8"
          >
            {quizIndex === lesson.questions.length - 1 ? 'Lihat Hasil' : 'Pertanyaan Selanjutnya'}
          </Button>
        </div>
      </Card>
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      {/* Top Navigation for Lesson */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4 overflow-hidden">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0" title="Kembali">
            <ChevronLeft className="text-slate-600" />
          </button>
          <div className="min-w-0">
            <h1 className="font-bold text-slate-800 text-base md:text-lg leading-none truncate">{lesson.title}</h1>
            <span className="text-xs text-slate-500 truncate block mt-1">{course.title}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 ml-4">
           <Button variant="secondary" onClick={() => setIsAiOpen(!isAiOpen)} className="flex items-center gap-2 text-sm px-3 md:px-4">
             <Bot size={18} /> <span className="hidden md:inline">Tanya Guru AI</span>
           </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto relative">
        <div className="w-full p-4 md:p-8 pb-32">
          {lesson.type === LessonType.VIDEO && renderVideo()}
          {lesson.type === LessonType.TEXT && renderText()}
          {lesson.type === LessonType.QUIZ && renderQuiz()}
        </div>
      </div>

      {/* AI Assistant Drawer/Popup */}
      {isAiOpen && (
        <div className="fixed bottom-6 right-6 w-[calc(100vw-3rem)] md:w-96 bg-white rounded-2xl shadow-2xl border border-indigo-100 overflow-hidden z-50 flex flex-col max-h-[500px] animate-in slide-in-from-bottom-5 ring-1 ring-black/5">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-bold">Asisten Guru</span>
            </div>
            <button onClick={() => setIsAiOpen(false)} className="text-white/80 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1"><CheckCircle className="rotate-45" size={16}/></button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto min-h-[250px] bg-slate-50/50">
             {aiResponse ? (
               <div className="flex gap-3 items-start">
                 <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-1">
                   <Bot size={16} className="text-indigo-600"/>
                 </div>
                 <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-sm text-slate-700 leading-relaxed border border-slate-200">
                   {aiResponse}
                 </div>
               </div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-4">
                 <Bot size={32} className="mb-2 opacity-50"/>
                 <p className="text-sm">Tanyakan apa saja tentang materi ini.<br/>Saya siap membantu Anda belajar.</p>
               </div>
             )}
          </div>
          <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="Contoh: Jelaskan poin utama..." 
              className="flex-1 border border-slate-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              onKeyPress={(e) => e.key === 'Enter' && handleAiAsk()}
            />
            <Button onClick={handleAiAsk} disabled={isAiLoading} className="px-3 rounded-xl aspect-square flex items-center justify-center">
              {isAiLoading ? <span className="animate-spin">⟳</span> : <Send size={18} />}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonView;