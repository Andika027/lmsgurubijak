import { Badge, Course, LessonType } from './types';

export const BADGES: Badge[] = [
  { id: 'b1', name: 'Pembelajar Mula', icon: '🌱', description: 'Menyelesaikan modul pertama', minPoints: 10 },
  { id: 'b2', name: 'Guru Digital', icon: '💻', description: 'Menyelesaikan kursus teknologi', minPoints: 100 },
  { id: 'b3', name: 'Master Kelas', icon: '🏆', description: 'Mencapai level 5', minPoints: 500 },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Strategi Pembelajaran Kreatif',
    description: 'Pelajari cara membuat suasana kelas yang hidup dan menyenangkan bagi siswa menggunakan metode aktif.',
    category: 'Pedagogi',
    thumbnail: 'https://picsum.photos/800/600?random=1',
    totalPoints: 300,
    modules: [
      {
        id: 'm1',
        title: 'Pengantar Kreativitas',
        lessons: [
          {
            id: 'l1',
            title: 'Apa itu Kelas Kreatif?',
            type: LessonType.VIDEO,
            duration: '5 min',
            videoUrl: 'dQw4w9WgXcQ', // Placeholder YouTube ID
            content: 'Video ini menjelaskan dasar-dasar kreativitas dalam konteks pendidikan modern.',
            points: 10
          },
          {
            id: 'l2',
            title: 'Pentingnya Ice Breaking',
            type: LessonType.TEXT,
            duration: '3 min',
            content: 'Ice breaking bukan sekadar permainan, tapi jembatan emosional antara guru dan siswa sebelum materi dimulai.',
            points: 10
          },
          {
            id: 'l3',
            title: 'Kuis Modul 1',
            type: LessonType.QUIZ,
            duration: '5 min',
            points: 50,
            questions: [
              {
                id: 'q1',
                question: 'Apa tujuan utama dari Ice Breaking?',
                options: ['Membuang waktu', 'Membangun koneksi emosional', 'Membuat siswa lelah', 'Syarat administrasi'],
                correctIndex: 1
              },
              {
                id: 'q2',
                question: 'Kreativitas di kelas berfokus pada...',
                options: ['Guru yang pintar', 'Fasilitas mahal', 'Keterlibatan siswa', 'Buku paket tebal'],
                correctIndex: 2
              }
            ]
          }
        ]
      },
      {
        id: 'm2',
        title: 'Metode Gamifikasi',
        lessons: [
          {
            id: 'l4',
            title: 'Dasar Gamifikasi',
            type: LessonType.VIDEO,
            duration: '8 min',
            videoUrl: 'dQw4w9WgXcQ', // Placeholder valid video ID
            points: 20
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    title: 'Manajemen Kelas Efektif',
    description: 'Teknik mengelola dinamika kelas besar dengan pendekatan psikologi positif.',
    category: 'Manajemen',
    thumbnail: 'https://picsum.photos/800/600?random=2',
    totalPoints: 250,
    modules: [] // Simplified for demo
  },
  {
    id: 'c3',
    title: 'Teknologi untuk Asesmen',
    description: 'Menggunakan tools digital untuk melakukan penilaian yang akurat dan cepat.',
    category: 'Teknologi',
    thumbnail: 'https://picsum.photos/800/600?random=3',
    totalPoints: 400,
    modules: []
  }
];