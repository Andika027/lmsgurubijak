import React from 'react';
import { Course, UserProgress, Lesson, LessonType } from '../types';
import { Card, Button, ProgressBar } from '../components/ui';
import { PlayCircle, FileText, CheckCircle2, Lock, ChevronLeft, HelpCircle } from 'lucide-react';

interface CourseDetailProps {
  course: Course;
  progress: UserProgress;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, progress, onBack, onSelectLesson }) => {
  const courseProg = progress.courseProgress[course.id] || 0;

  const isLessonLocked = (lessonIndex: number, moduleIndex: number) => {
    // Logic: Previous lesson must be completed. 
    // Simplified: Just check if previous lesson ID is in completed list
    // For demo, we leave everything unlocked to make testing easier
    return false; 
  };

  const isCompleted = (lessonId: string) => progress.completedLessonIds.includes(lessonId);

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-right duration-300">
      <Button variant="outline" onClick={onBack} className="mb-6 flex items-center gap-2 border-none pl-0 hover:bg-transparent shadow-none">
        <ChevronLeft size={20} /> Kembali ke Dashboard
      </Button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        <div className="md:flex">
          <div className="md:w-1/3 h-48 md:h-auto relative">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="p-8 md:w-2/3 flex flex-col justify-center">
            <div className="uppercase tracking-wide text-sm text-indigo-600 font-semibold mb-1">{course.category}</div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">{course.title}</h1>
            <p className="text-slate-600 mb-6">{course.description}</p>
            
            <div className="flex items-center gap-4">
              <div className="flex-1 max-w-xs">
                 <div className="flex justify-between text-xs mb-1">
                   <span className="font-semibold text-slate-700">Kemajuan Anda</span>
                   <span className="text-slate-500">{courseProg}%</span>
                 </div>
                 <ProgressBar progress={courseProg} />
              </div>
              {courseProg === 100 && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <CheckCircle2 size={16} /> Selesai
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Materi Kursus</h2>
        {course.modules.length === 0 ? (
           <Card className="p-10 text-center text-slate-500">Materi belum tersedia.</Card>
        ) : (
          course.modules.map((module, mIdx) => (
            <Card key={module.id} className="overflow-hidden p-0 border-l-4 border-l-indigo-500">
              <div className="bg-slate-50 p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Modul {mIdx + 1}: {module.title}</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {module.lessons.map((lesson, lIdx) => {
                  const completed = isCompleted(lesson.id);
                  const locked = isLessonLocked(lIdx, mIdx);
                  
                  let Icon = PlayCircle;
                  if (lesson.type === LessonType.TEXT) Icon = FileText;
                  if (lesson.type === LessonType.QUIZ) Icon = HelpCircle;

                  return (
                    <div 
                      key={lesson.id} 
                      className={`p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer ${locked ? 'opacity-50 pointer-events-none' : ''}`}
                      onClick={() => !locked && onSelectLesson(lesson.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${completed ? 'bg-green-100 text-green-600' : 'bg-indigo-50 text-indigo-600'}`}>
                          {completed ? <CheckCircle2 size={20} /> : <Icon size={20} />}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{lesson.title}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-2">
                            <span>{lesson.type}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span>{lesson.duration}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            <span className="text-indigo-600 font-medium">+{lesson.points} XP</span>
                          </div>
                        </div>
                      </div>
                      <div className="pr-2">
                        {locked ? (
                          <Lock size={18} className="text-slate-400" />
                        ) : (
                          <Button variant={completed ? "outline" : "primary"} className="text-xs py-1 px-3">
                            {completed ? "Ulangi" : "Mulai"}
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseDetail;