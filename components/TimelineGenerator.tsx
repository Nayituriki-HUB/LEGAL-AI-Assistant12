
import React, { useState, useCallback } from 'react';
import { generateTimeline } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { TimelineEvent, ProfileId } from '../types';
import { downloadFile } from '../utils/downloadHelper';
import { Icon } from './common/Icon';

interface TimelineGeneratorProps {
  activeProfile: ProfileId;
}

const TimelineGenerator: React.FC<TimelineGeneratorProps> = ({ activeProfile }) => {
  const [text, setText] = useState('');
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = useCallback(async () => {
    if (!text.trim()) {
      setError('Please enter some text to generate a timeline from.');
      return;
    }
    setIsLoading(true);
    setError('');
    setTimeline([]);
    try {
      const result = await generateTimeline(text, activeProfile);
      setTimeline(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [text, activeProfile]);

  const handleDownloadCSV = () => {
    const header = ['date', 'description'];
    const rows = timeline.map(event => 
        [
            `"${event.date.replace(/"/g, '""')}"`, 
            `"${event.description.replace(/"/g, '""')}"`
        ].join(',')
    );
    const csvContent = [header.join(','), ...rows].join('\n');
    downloadFile(csvContent, 'timeline.csv', 'text/csv;charset=utf-8;');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Timeline Generator</h2>
      <p className="text-slate-400 mb-6">Provide a description of events, and the AI will create a structured, chronological timeline.</p>

      <div className="bg-slate-800 p-4 rounded-lg shadow-inner">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste text containing dates and events here..."
          className="w-full h-60 p-3 bg-slate-900 text-slate-200 rounded-md border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          disabled={isLoading}
        />
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      <div className="mt-6 text-center">
        <button
          onClick={handleGenerate}
          disabled={isLoading || !text.trim()}
          className="bg-blue-600 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Generating...' : 'Generate Timeline'}
        </button>
      </div>
      
      {isLoading && <LoadingSpinner />}
      
      {timeline.length > 0 && (
        <ResultCard 
            title="Generated Timeline"
            actions={
                <button 
                    onClick={handleDownloadCSV}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors flex items-center gap-1.5"
                    aria-label="Download timeline as CSV"
                >
                    <Icon>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </Icon>
                    <span className="text-sm font-medium">CSV</span>
                </button>
            }
        >
          <div className="relative pl-8 border-l-2 border-slate-600">
            {timeline.map((event, index) => (
              <div key={index} className="mb-8 last:mb-0">
                <div className="absolute -left-[11px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-slate-800"></div>
                <p className="font-bold text-blue-400 text-md">{event.date}</p>
                <p className="mt-1 text-slate-300">{event.description}</p>
              </div>
            ))}
          </div>
        </ResultCard>
      )}
    </div>
  );
};

export default TimelineGenerator;
