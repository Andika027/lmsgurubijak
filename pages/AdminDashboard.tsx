import React, { useState } from 'react';
import { Course, Module, Lesson, LessonType } from '../types';
import { Card, Button } from '../components/ui';
import { Plus, Edit2, Trash2, Video, FileText, HelpCircle, Save, X, Clock, Check } from 'lucide-react';

interface AdminDashboardProps {
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onUpdateCourse: (course: Course) => void;
  onDeleteCourse: (courseId: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ courses, onAddCourse, onUpdateCourse, onDeleteCourse }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Partial<Course>>({});
  const [activeLessonEdit, setActiveLessonEdit] = useState<{ mIdx: number, lIdx: number, data: Lesson } | null>(null);

  const startNewCourse = () => {
    setEditingCourse({
      id: `c${Date.now()}`,
      title: '',
      description: '',
      category: 'Umum',
      thumbnail: 'https://picsum.photos/800/600',
      totalPoints: 0,
      modules: []
    });
    setIsEditing(true);
  };

  const startEditCourse = (course: Course) => {
    setEditingCourse({ ...course });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editingCourse.title || !editingCourse.description) return;
    
    if (courses.some(c => c.id === editingCourse.id)) {
      onUpdateCourse(editingCourse as Course);
    } else {
      onAddCourse(editingCourse as Course);
    }
    setIsEditing(false);
    setEditingCourse({});
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus kursus ini?')) {
      onDeleteCourse(id);
    }
  };

  const openLessonEdit = (mIdx: number, lIdx: number) => {
    if (!editingCourse.modules) return;
    const lesson = editingCourse.modules[mIdx].lessons[lIdx];
    setActiveLessonEdit({ mIdx, lIdx, data: { ...lesson } });
  };

  const updateLessonField = (field: keyof Lesson, value: any) => {
    if (!activeLessonEdit) return;
    setActiveLessonEdit({
      ...activeLessonEdit,
      data: { ...activeLessonEdit.data, [field]: value }
    });
  };

  const saveLesson = () => {
    if (!activeLessonEdit || !editingCourse.modules) return;
    
    const updatedModules = [...editingCourse.modules];
    // Create shallow copy of the specific module and its lessons array to avoid direct mutation
    updatedModules[activeLessonEdit.mIdx] = {
      ...updatedModules[activeLessonEdit.mIdx],
      lessons: [...updatedModules[activeLessonEdit.mIdx].lessons]
    };
    
    updatedModules[activeLessonEdit.mIdx].lessons[activeLessonEdit.lIdx] = activeLessonEdit.data;
    
    setEditingCourse({ ...editingCourse, modules: updatedModules });
    setActiveLessonEdit(null);
  };

  // Render Form for Adding/Editing Course
  if (isEditing) {
    return (
      <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300 relative">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            {courses.some(c => c.id === editingCourse.id) ? 'Edit Kursus' : 'Tambah Kursus Baru'}
          </h2>
          <Button variant="outline" onClick={() => setIsEditing(false)} className="flex items-center gap-2">
            <X size={16} /> Batal
          </Button>
        </div>

        <Card className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Judul Kursus</label>
            <input 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={editingCourse.title}
              onChange={e => setEditingCourse({...editingCourse, title: e.target.value})}
              placeholder="Contoh: Strategi Pembelajaran Abad 21"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kategori</label>
            <select 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={editingCourse.category}
              onChange={e => setEditingCourse({...editingCourse, category: e.target.value})}
            >
              <option value="Pedagogi">Pedagogi</option>
              <option value="Teknologi">Teknologi</option>
              <option value="Manajemen">Manajemen Kelas</option>
              <option value="Umum">Umum</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi</label>
            <textarea 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none h-32"
              value={editingCourse.description}
              onChange={e => setEditingCourse({...editingCourse, description: e.target.value})}
              placeholder="Jelaskan secara singkat apa yang akan dipelajari..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Thumbnail URL</label>
            <input 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={editingCourse.thumbnail}
              onChange={e => setEditingCourse({...editingCourse, thumbnail: e.target.value})}
              placeholder="https://..."
            />
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Struktur Materi</h3>
            
            {editingCourse.modules && editingCourse.modules.length > 0 ? (
              <div className="space-y-4">
                {editingCourse.modules.map((module, mIdx) => (
                  <div key={module.id || mIdx} className="border border-slate-200 rounded-lg overflow-hidden">
                    <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                      <span className="font-semibold text-slate-700">Modul {mIdx + 1}: {module.title}</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {module.lessons.map((lesson, lIdx) => (
                        <div key={lesson.id || lIdx} className="px-4 py-3 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors group">
                           <div className="flex items-center gap-3">
                              <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-500 font-medium shrink-0">
                                {lIdx + 1}
                              </span>
                              <div>
                                <div className="text-sm font-medium text-slate-800">{lesson.title}</div>
                                <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                                   <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                                     lesson.type === 'VIDEO' ? 'bg-red-50 text-red-600 border-red-100' :
                                     lesson.type === 'QUIZ' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                     'bg-blue-50 text-blue-600 border-blue-100'
                                   }`}>
                                     {lesson.type}
                                   </span>
                                   <span className="text-slate-300">•</span>
                                   <span className="flex items-center gap-1">
                                     <Clock size={10} />
                                     {lesson.duration}
                                   </span>
                                   <span className="text-slate-300">•</span>
                                   <span className="text-slate-500 text-[10px] font-medium">{lesson.points} XP</span>
                                </div>
                              </div>
                           </div>
                           <Button 
                             variant="outline" 
                             className="opacity-0 group-hover:opacity-100 transition-opacity p-2 h-8 w-8 flex items-center justify-center"
                             onClick={() => openLessonEdit(mIdx, lIdx)}
                             title="Edit Lesson"
                           >
                             <Edit2 size={14} />
                           </Button>
                        </div>
                      ))}
                      {module.lessons.length === 0 && (
                        <div className="px-4 py-3 text-sm text-slate-400 italic">Belum ada lesson.</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300 text-slate-500">
                Belum ada modul yang ditambahkan.
              </div>
            )}
          </div>
          
          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0 bg-white pb-2">
             <Button onClick={handleSave} className="flex items-center gap-2">
               <Save size={18} /> Simpan Kursus
             </Button>
          </div>
        </Card>

        {/* Lesson Edit Modal */}
        {activeLessonEdit && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
             <Card className="w-full max-w-lg p-0 shadow-2xl relative">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-xl">
                  <h3 className="font-bold text-lg text-slate-800">Edit Materi Lesson</h3>
                  <button onClick={() => setActiveLessonEdit(null)} className="text-slate-400 hover:text-slate-600 transition-colors"><X size={20}/></button>
                </div>
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                   <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Judul Lesson</label>
                     <input 
                       className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                       value={activeLessonEdit.data.title}
                       onChange={e => updateLessonField('title', e.target.value)}
                     />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Tipe</label>
                       <select 
                         className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                         value={activeLessonEdit.data.type}
                         onChange={e => updateLessonField('type', e.target.value)}
                       >
                         <option value="VIDEO">Video</option>
                         <option value="TEXT">Teks</option>
                         <option value="QUIZ">Kuis</option>
                       </select>
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Durasi</label>
                       <input 
                         className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                         value={activeLessonEdit.data.duration}
                         onChange={e => updateLessonField('duration', e.target.value)}
                         placeholder="e.g. 10 min"
                       />
                     </div>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Poin (XP)</label>
                      <input 
                         type="number"
                         className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                         value={activeLessonEdit.data.points}
                         onChange={e => updateLessonField('points', parseInt(e.target.value) || 0)}
                       />
                   </div>

                   {activeLessonEdit.data.type === 'VIDEO' && (
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Link Video (YouTube / Vimeo / MP4)</label>
                       <input 
                         className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                         value={activeLessonEdit.data.videoUrl || ''}
                         onChange={e => {
                           const val = e.target.value;
                           // Only attempt to clean strict YouTube URLs, otherwise leave as-is for Vimeo/MP4
                           const ytRegExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
                           const match = val.match(ytRegExp);
                           const cleanValue = (match && match[2].length === 11) ? match[2] : val;
                           updateLessonField('videoUrl', cleanValue);
                         }}
                         placeholder="https://youtu.be/... atau https://vimeo.com/..."
                       />
                       <p className="text-xs text-slate-500 mt-1">Dukung YouTube, Vimeo, atau link file .mp4 langsung.</p>
                     </div>
                   )}

                   {activeLessonEdit.data.type === 'TEXT' && (
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Konten Teks</label>
                       <textarea 
                         className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm h-32"
                         value={activeLessonEdit.data.content || ''}
                         onChange={e => updateLessonField('content', e.target.value)}
                       />
                     </div>
                   )}
                   
                   {activeLessonEdit.data.type === 'QUIZ' && (
                      <div className="p-3 bg-amber-50 rounded text-amber-800 text-xs border border-amber-100 flex items-center gap-2">
                        <HelpCircle size={14} /> Editor soal kuis belum tersedia di versi ini.
                      </div>
                   )}

                </div>
                <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2 bg-slate-50 rounded-b-xl">
                  <Button variant="outline" onClick={() => setActiveLessonEdit(null)}>Batal</Button>
                  <Button onClick={saveLesson}>Simpan Perubahan</Button>
                </div>
             </Card>
          </div>
        )}
      </div>
    );
  }

  // Render Dashboard List
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manajemen Kursus</h1>
          <p className="text-slate-500">Kelola materi pelatihan untuk guru.</p>
        </div>
        <Button onClick={startNewCourse} className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white shadow-slate-200">
          <Plus size={18} /> Tambah Kursus
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {courses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500">Belum ada kursus yang tersedia.</p>
          </div>
        ) : (
          courses.map(course => (
            <div key={course.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
              <div className="w-full md:w-32 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100">
                <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                    {course.category}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                     <Video size={12} /> {course.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.type === 'VIDEO').length, 0)} Video
                  </span>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">{course.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-1">{course.description}</p>
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto mt-4 md:mt-0">
                <Button variant="outline" className="flex-1 md:flex-none justify-center px-3" onClick={() => startEditCourse(course)}>
                  <Edit2 size={16} />
                </Button>
                <Button variant="outline" className="flex-1 md:flex-none justify-center px-3 text-red-600 hover:text-red-700 hover:border-red-200" onClick={() => handleDelete(course.id)}>
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;