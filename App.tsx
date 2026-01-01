import React, { useState, useEffect } from 'react';
import { Course, User, UserProgress, Lesson } from './types';
import { MOCK_COURSES, BADGES } from './constants';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import LessonView from './pages/LessonView';
import AdminDashboard from './pages/AdminDashboard';

// Initial State
const INITIAL_PROGRESS: UserProgress = {
  completedLessonIds: [],
  courseProgress: {},
  totalPoints: 0,
  level: 1,
  badges: []
};

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  
  // Navigation View State
  const [view, setView] = useState<'auth' | 'dashboard' | 'courses' | 'course_detail' | 'lesson' | 'profile' | 'admin_dashboard' | 'admin_users' | 'settings'>('auth');
  
  // Navigation Parameter State
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'admin') {
      setView('admin_dashboard');
    } else {
      setView('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('auth');
    setProgress(INITIAL_PROGRESS);
    setActiveCourseId(null);
    setActiveLessonId(null);
  };

  // Helper to find a lesson
  const findLesson = (courseId: string, lessonId: string): { lesson: Lesson, course: Course } | null => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;
    
    for (const module of course.modules) {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) return { lesson, course };
    }
    return null;
  };

  const navigateToCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setView('course_detail');
  };

  const navigateToLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setView('lesson');
  };

  const handleCompleteLesson = (lessonId: string, score: number) => {
    if (!activeCourseId || progress.completedLessonIds.includes(lessonId)) {
      setView('course_detail');
      return;
    }

    const { lesson, course } = findLesson(activeCourseId, lessonId) || {};
    if (!lesson || !course) return;

    let pointsEarned = lesson.points;
    if (lesson.type === 'QUIZ' && score === 0) pointsEarned = 0; 

    const newCompleted = [...progress.completedLessonIds, lessonId];
    
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedInCourse = newCompleted.filter(id => {
       return course.modules.some(m => m.lessons.some(l => l.id === id));
    }).length;
    
    const newPercentage = Math.round((completedInCourse / totalLessons) * 100);
    
    const newTotalPoints = progress.totalPoints + pointsEarned;
    const newLevel = Math.floor(newTotalPoints / 100) + 1;

    const newBadges = [...progress.badges];
    BADGES.forEach(b => {
      if (!newBadges.includes(b.id) && newTotalPoints >= b.minPoints) {
        newBadges.push(b.id);
      }
    });

    setProgress({
      ...progress,
      completedLessonIds: newCompleted,
      courseProgress: {
        ...progress.courseProgress,
        [course.id]: newPercentage
      },
      totalPoints: newTotalPoints,
      level: newLevel,
      badges: newBadges
    });

    setView('course_detail');
  };

  // Admin Actions
  const handleAddCourse = (newCourse: Course) => {
    setCourses([...courses, newCourse]);
  };

  const handleUpdateCourse = (updatedCourse: Course) => {
    setCourses(courses.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };

  const handleDeleteCourse = (courseId: string) => {
    setCourses(courses.filter(c => c.id !== courseId));
  };

  if (!user || view === 'auth') {
    return <Auth onLogin={handleLogin} />;
  }

  // View Routing
  let content;

  if (user.role === 'admin') {
    switch (view) {
      case 'admin_dashboard':
        content = (
          <AdminDashboard 
            courses={courses} 
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        );
        break;
      case 'admin_users':
        content = <div className="p-10 text-center text-slate-500">Fitur Manajemen Pengguna (Segera Hadir)</div>;
        break;
      case 'settings':
        content = <div className="p-10 text-center text-slate-500">Pengaturan Sistem (Segera Hadir)</div>;
        break;
      default:
        content = (
          <AdminDashboard 
            courses={courses} 
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        );
    }
  } else {
    // Teacher Views
    if (view === 'lesson' && activeLessonId && activeCourseId) {
      const data = findLesson(activeCourseId, activeLessonId);
      if (data) {
        return (
          <LessonView 
            lesson={data.lesson} 
            course={data.course}
            onComplete={handleCompleteLesson} 
            onBack={() => setView('course_detail')}
            isCompleted={progress.completedLessonIds.includes(activeLessonId)}
          />
        );
      }
    }

    switch (view) {
      case 'course_detail':
        const course = courses.find(c => c.id === activeCourseId);
        if (course) {
          content = (
            <CourseDetail 
              course={course} 
              progress={progress} 
              onBack={() => setView('dashboard')}
              onSelectLesson={navigateToLesson}
            />
          );
        } else {
          setView('dashboard'); // Fallback if course not found (e.g. deleted by admin)
        }
        break;
      case 'courses':
         content = <Dashboard user={user} progress={progress} courses={courses} onNavigateToCourse={navigateToCourse} />;
         break;
      case 'dashboard':
      default:
        content = <Dashboard user={user} progress={progress} courses={courses} onNavigateToCourse={navigateToCourse} />;
        break;
    }
  }

  return (
    <Layout user={user} activeTab={view} onNavigate={(tab: any) => setView(tab)} onLogout={handleLogout}>
      {content}
    </Layout>
  );
};

export default App;