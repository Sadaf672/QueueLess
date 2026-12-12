"use client";

import { type Category } from "@/lib/mockData";

const illustrations: Record<Category, React.ReactNode> = {
  Hospital: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="25" y="35" width="70" height="60" rx="8" fill="url(#hGrad1)" />
      <rect x="30" y="30" width="60" height="10" rx="3" fill="url(#hGrad2)" />
      <rect x="50" y="45" width="20" height="40" rx="2" fill="white" fillOpacity="0.9" />
      <rect x="40" y="55" width="40" height="20" rx="2" fill="white" fillOpacity="0.9" />
      <circle cx="60" cy="25" r="12" fill="#ef4444" />
      <rect x="56" y="19" width="8" height="12" rx="1" fill="white" />
      <rect x="54" y="21" width="12" height="8" rx="1" fill="white" />
      <rect x="35" y="70" width="12" height="15" rx="2" fill="#60a5fa" fillOpacity="0.5" />
      <rect x="73" y="70" width="12" height="15" rx="2" fill="#60a5fa" fillOpacity="0.5" />
      <defs>
        <linearGradient id="hGrad1" x1="25" y1="35" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="hGrad2" x1="30" y1="30" x2="90" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Clinic: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="20" y="40" width="80" height="55" rx="10" fill="url(#cGrad1)" />
      <rect x="30" y="35" width="60" height="12" rx="4" fill="url(#cGrad2)" />
      <circle cx="60" cy="25" r="14" fill="#10b981" />
      <path d="M54 25h12M60 19v12" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <rect x="35" y="55" width="50" height="8" rx="2" fill="white" fillOpacity="0.3" />
      <rect x="40" y="68" width="16" height="20" rx="4" fill="white" fillOpacity="0.8" />
      <rect x="64" y="68" width="16" height="20" rx="4" fill="white" fillOpacity="0.8" />
      <circle cx="48" cy="78" r="3" fill="#10b981" />
      <circle cx="72" cy="78" r="3" fill="#10b981" />
      <defs>
        <linearGradient id="cGrad1" x1="20" y1="40" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="cGrad2" x1="30" y1="35" x2="90" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#10b981" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Pharmacy: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="22" y="38" width="76" height="57" rx="10" fill="url(#phGrad1)" />
      <rect x="30" y="32" width="60" height="14" rx="5" fill="url(#phGrad2)" />
      <circle cx="60" cy="22" r="14" fill="#f59e0b" />
      <rect x="55" y="16" width="10" height="12" rx="1" fill="white" />
      <rect x="52" y="19" width="16" height="6" rx="1" fill="white" />
      <rect x="35" y="55" width="50" height="6" rx="2" fill="white" fillOpacity="0.3" />
      <rect x="35" y="65" width="35" height="6" rx="2" fill="white" fillOpacity="0.2" />
      <rect x="35" y="75" width="42" height="6" rx="2" fill="white" fillOpacity="0.2" />
      <circle cx="85" cy="80" r="8" fill="white" fillOpacity="0.9" />
      <path d="M82 80h6M85 77v6" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="phGrad1" x1="22" y1="38" x2="98" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f59e0b" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="phGrad2" x1="30" y1="32" x2="90" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Restaurant: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="20" y="42" width="80" height="53" rx="10" fill="url(#rGrad1)" />
      <path d="M20 50h80" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
      <rect x="35" y="36" width="50" height="14" rx="5" fill="url(#rGrad2)" />
      <circle cx="60" cy="24" r="14" fill="#ef4444" />
      <ellipse cx="60" cy="24" rx="8" ry="6" fill="white" fillOpacity="0.9" />
      <circle cx="60" cy="24" r="2" fill="#ef4444" />
      <rect x="38" y="58" width="44" height="28" rx="6" fill="white" fillOpacity="0.9" />
      <ellipse cx="60" cy="72" rx="16" ry="10" fill="#fca5a5" fillOpacity="0.5" />
      <path d="M50 68c0-4 4-6 10-6s10 2 10 6" stroke="#ef4444" strokeWidth="1.5" fill="none" />
      <circle cx="45" cy="82" r="2" fill="#fbbf24" />
      <circle cx="55" cy="80" r="1.5" fill="#10b981" />
      <circle cx="65" cy="83" r="2" fill="#f97316" />
      <defs>
        <linearGradient id="rGrad1" x1="20" y1="42" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ef4444" />
          <stop offset="1" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="rGrad2" x1="35" y1="36" x2="85" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f87171" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Bank: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="22" y="50" width="76" height="45" rx="6" fill="url(#bGrad1)" />
      <path d="M18 50h84l4 6v4H14v-4l4-6z" fill="url(#bGrad2)" />
      <path d="M60 20l-40 28h80L60 20z" fill="url(#bGrad3)" />
      <rect x="30" y="55" width="8" height="30" rx="2" fill="white" fillOpacity="0.8" />
      <rect x="46" y="55" width="8" height="30" rx="2" fill="white" fillOpacity="0.8" />
      <rect x="66" y="55" width="8" height="30" rx="2" fill="white" fillOpacity="0.8" />
      <rect x="82" y="55" width="8" height="30" rx="2" fill="white" fillOpacity="0.8" />
      <rect x="22" y="85" width="76" height="8" rx="2" fill="white" fillOpacity="0.3" />
      <circle cx="60" cy="42" r="6" fill="white" fillOpacity="0.9" />
      <text x="57" y="46" fill="#6366f1" fontSize="10" fontWeight="bold">₨</text>
      <defs>
        <linearGradient id="bGrad1" x1="22" y1="50" x2="98" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366f1" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="bGrad2" x1="14" y1="50" x2="106" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="bGrad3" x1="20" y1="20" x2="100" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a5b4fc" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Salon: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="22" y="42" width="76" height="53" rx="10" fill="url(#sGrad1)" />
      <rect x="30" y="36" width="60" height="14" rx="5" fill="url(#sGrad2)" />
      <circle cx="60" cy="22" r="14" fill="#ec4899" />
      <path d="M52 22c0-6 3-10 8-10s8 4 8 10" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M48 22c0-8 5-14 12-14s12 6 12 14" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeOpacity="0.5" />
      <rect x="38" y="58" width="44" height="28" rx="6" fill="white" fillOpacity="0.9" />
      <circle cx="50" cy="72" r="8" fill="#fbcfe8" />
      <circle cx="70" cy="72" r="8" fill="#fbcfe8" />
      <path d="M44 68l4 4-4 4" stroke="#ec4899" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M76 68l-4 4 4 4" stroke="#ec4899" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <defs>
        <linearGradient id="sGrad1" x1="22" y1="42" x2="98" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ec4899" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
        <linearGradient id="sGrad2" x1="30" y1="36" x2="90" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f472b6" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  ),

  Office: (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="25" y="38" width="70" height="57" rx="8" fill="url(#oGrad1)" />
      <rect x="30" y="32" width="60" height="14" rx="4" fill="url(#oGrad2)" />
      <circle cx="60" cy="22" r="14" fill="#8b5cf6" />
      <rect x="52" y="16" width="16" height="12" rx="2" fill="white" fillOpacity="0.9" />
      <line x1="56" y1="20" x2="64" y2="20" stroke="#8b5cf6" strokeWidth="1.5" />
      <line x1="56" y1="24" x2="62" y2="24" stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="35" y="55" width="50" height="30" rx="4" fill="white" fillOpacity="0.9" />
      <rect x="40" y="60" width="40" height="3" rx="1" fill="#c4b5fd" />
      <rect x="40" y="66" width="30" height="3" rx="1" fill="#c4b5fd" />
      <rect x="40" y="72" width="35" height="3" rx="1" fill="#c4b5fd" />
      <rect x="40" y="78" width="20" height="3" rx="1" fill="#c4b5fd" />
      <defs>
        <linearGradient id="oGrad1" x1="25" y1="38" x2="95" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id="oGrad2" x1="30" y1="32" x2="90" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a78bfa" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  ),
};

interface CategoryIllustrationProps {
  category: Category;
  className?: string;
}

export default function CategoryIllustration({ category, className = "" }: CategoryIllustrationProps) {
  return (
    <div className={className}>
      {illustrations[category]}
    </div>
  );
}
