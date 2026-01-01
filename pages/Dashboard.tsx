import React from 'react';
import { Course, UserProgress, User, Badge } from '../types';
import { Card, Button, ProgressBar, BadgeIcon } from '../components/ui';
import { Play, Award, Zap } from 'lucide-react';
import { BADGES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  user: User;
  progress: UserProgress;
  courses: Course[];
  onNavigateToCourse: (courseId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, progress, courses, onNavigateToCourse }) => {
  // Calculate stats
  const activeCourses = courses.filter(c => progress.courseProgress[c.id] > 0 && progress.courseProgress[c.id] < 100);
  const completedCourses = courses.filter(c => progress.courseProgress[c.id] === 100);
  
  // Mock data for chart
  const chartData = [
    { name: 'Sen', hours: 1.5 },
    { name: 'Sel', hours: 2.0 },
    { name: 'Rab', hours: 0.5 },
    { name: 'Kam', hours: 3.0 },
    { name: 'Jum', hours: 1.0 },
    { name: 'Sab', hours: 4.0 },
    { name: 'Min', hours: 2.5 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Selamat Datang, {user.name}! 👋</h1>
          <p className="text-slate-500">Siap untuk melanjutkan perjalanan belajar hari ini?</p>
        </div>
        <div className="flex items-center gap-4 bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100">
          <div className="flex items-center gap-2 text-indigo-700">
            <Zap className="w-5 h-5 fill-indigo-500" />
            <span className="font-bold">{progress.totalPoints} XP</span>
          </div>
          <div className="h-6 w-px bg-indigo-200"></div>
          <div className="text-sm font-medium text-slate-600">Level {progress.level}</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <h3 className="text-lg font-semibold mb-4 text-slate-800">Aktivitas Belajar Mingguan</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? '#4f46e5' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Pencapaian</h3>
            <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">Lihat Semua</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {BADGES.map(badge => {
              const unlocked = progress.badges.includes(badge.id);
              return (
                <div key={badge.id} className="flex flex-col items-center text-center gap-1 group relative">
                  <BadgeIcon icon={badge.icon} locked={!unlocked} />
                  <span className="text-[10px] text-slate-600 truncate w-full">{badge.name}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Course List Section */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-6">Kursus Anda</h2>
        
        {activeCourses.length === 0 && courses.length > 0 && (
           <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300">
             <p className="text-slate-500 mb-4">Belum ada kursus yang aktif.</p>
             <Button onClick={() => onNavigateToCourse(courses[0].id)}>Mulai Belajar Sekarang</Button>
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => {
            const courseProg = progress.courseProgress[course.id] || 0;
            return (
              <div key={course.id} className="group bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all">
                <div className="relative h-40 overflow-hidden">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-slate-700">
                    {course.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-slate-800 mb-2 line-clamp-1">{course.title}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium text-slate-600">
                      <span>Progres</span>
                      <span>{courseProg}%</span>
                    </div>
                    <ProgressBar progress={courseProg} />
                  </div>

                  <div className="mt-6 flex gap-2">
                    <Button 
                      className="w-full justify-center flex items-center gap-2"
                      onClick={() => onNavigateToCourse(course.id)}
                      variant={courseProg > 0 ? 'primary' : 'outline'}
                    >
                      {courseProg === 0 ? 'Mulai' : courseProg === 100 ? 'Ulangi' : 'Lanjutkan'}
                      {courseProg > 0 && <Play size={16} />}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;