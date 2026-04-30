import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accent?: string;
}

export const GlassCard: React.FC<CardProps> = ({ children, className = '', onClick, accent }) => {
  return (
    <div 
      onClick={onClick}
      style={accent ? { '--accent': accent } as React.CSSProperties : undefined}
      className={`glass-card p-6 rounded-[1.8rem] transition-all duration-300 hover:translate-y-[-4px] hover:scale-[1.02] cursor-pointer ${className}`}
    >
      {children}
    </div>
  );
};

export const PrimaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...props }) => {
  return (
    <button
      className={`min-h-[2.9rem] px-[1.15rem] py-[0.85rem] rounded-full text-white font-semibold bg-gradient-to-r from-[#a5b4fc] to-[#c084fc] shadow-[0_18px_36px_rgba(165,180,252,0.2)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const GhostButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...props }) => {
  return (
    <button
      className={`min-h-[2.9rem] px-[1.15rem] py-[0.85rem] rounded-full text-indigo-300/90 font-semibold border border-indigo-500/20 bg-indigo-500/10 backdrop-blur-xl hover:bg-indigo-500/20 hover:text-indigo-200 transition-all active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
