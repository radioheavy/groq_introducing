'use client';

import { useEffect, useState } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
  duration?: number;
}

interface ToastProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

const Toast = ({ toast, onRemove }: ToastProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // Animate in
    const timer = setTimeout(() => setIsVisible(true), 10);

    // Progress bar animation
    const duration = toast.duration || 4000;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          onRemove(toast.id);
          return 0;
        }
        return prev - (100 / (duration / 100));
      });
    }, 100);

    // Auto remove
    const removeTimer = setTimeout(() => {
      onRemove(toast.id);
    }, duration);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
      clearTimeout(removeTimer);
    };
  }, [toast.id, toast.duration, onRemove]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return (
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur opacity-30"></div>
          </div>
        );
      case 'error':
        return (
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-gradient-to-r from-red-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-full blur opacity-30"></div>
          </div>
        );
      case 'info':
        return (
          <div className="flex-shrink-0 relative">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full blur opacity-30"></div>
          </div>
        );
      default:
        return null;
    }
  };

  const getBgColor = () => {
    switch (toast.type) {
      case 'success':
        return 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-emerald-200/50 backdrop-blur-md';
      case 'error':
        return 'bg-gradient-to-r from-red-500/10 to-pink-500/10 border-red-200/50 backdrop-blur-md';
      case 'info':
        return 'bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-blue-200/50 backdrop-blur-md';
      default:
        return 'bg-gradient-to-r from-gray-500/10 to-slate-500/10 border-gray-200/50 backdrop-blur-md';
    }
  };

  return (
    <div
      className={`fixed top-4 right-4 z-[9999] max-w-sm w-full transform transition-all duration-500 ease-out ${
        isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-full opacity-0 scale-95'
      }`}
    >
      <div className={`${getBgColor()} border rounded-2xl shadow-2xl shadow-black/5 p-5 backdrop-blur-xl`}>
        <div className="flex items-start">
          {getIcon()}
          <div className="ml-4 flex-1">
            <p className="text-sm font-semibold text-gray-900 tracking-wide">
              {toast.title}
            </p>
            <p className="mt-1 text-sm text-gray-700 font-light leading-relaxed">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => onRemove(toast.id)}
            className="flex-shrink-0 ml-4 w-8 h-8 bg-gray-100/50 hover:bg-gray-200/50 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700 transition-all duration-200 hover:scale-110"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Enhanced Progress bar */}
        <div className="mt-4 relative">
          <div className="bg-gray-200/50 rounded-full h-1.5 overflow-hidden backdrop-blur-sm">
            <div
              className={`h-full rounded-full transition-all duration-100 ease-linear ${
                toast.type === 'success'
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-400'
                  : toast.type === 'error'
                  ? 'bg-gradient-to-r from-red-400 to-pink-400'
                  : 'bg-gradient-to-r from-blue-400 to-indigo-400'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full h-1.5 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Toast;
