import React from 'react';
import { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  delay?: number;
}

export const InfoCard: React.FC<InfoCardProps> = ({ icon: Icon, title, subtitle, delay = 0 }) => {
  return (
    <div 
      className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-3 rounded-full bg-brand-orange/10 text-brand-orange group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} strokeWidth={2.5} />
      </div>
      <div>
        <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
        <p className="text-gray-400 text-sm font-medium">{subtitle}</p>
      </div>
    </div>
  );
};