import React from 'react';

interface ResultCardProps {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, children, actions }) => {
  return (
    <div className="mt-8 bg-slate-800 rounded-lg shadow-lg">
      <div className="flex justify-between items-center p-4 border-b border-slate-700">
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      <div className="p-6 text-slate-300 whitespace-pre-wrap leading-relaxed">
        {children}
      </div>
    </div>
  );
};
