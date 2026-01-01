import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }> = ({ 
  className, 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200",
    secondary: "bg-teal-500 text-white hover:bg-teal-600 shadow-md shadow-teal-200",
    outline: "border-2 border-slate-300 text-slate-700 hover:border-indigo-500 hover:text-indigo-600 bg-white"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className || ''}`} {...props}>
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 ${className || ''}`}>
    {children}
  </div>
);

export const ProgressBar: React.FC<{ progress: number; className?: string }> = ({ progress, className }) => (
  <div className={`w-full bg-slate-200 rounded-full h-2.5 ${className || ''}`}>
    <div 
      className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out" 
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
    ></div>
  </div>
);

export const BadgeIcon: React.FC<{ icon: string; locked?: boolean }> = ({ icon, locked }) => (
  <div className={`w-12 h-12 flex items-center justify-center rounded-full text-2xl border-2 ${locked ? 'bg-slate-100 border-slate-200 grayscale opacity-50' : 'bg-yellow-50 border-yellow-200'}`}>
    {icon}
  </div>
);