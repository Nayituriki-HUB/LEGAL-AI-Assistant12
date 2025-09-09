
import React, { useState, useCallback } from 'react';
import { summarizeText } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { downloadFile } from '../utils/downloadHelper';
import { Icon } from './common/Icon';
import { ProfileId } from '../types';

interface CaseSummarizerProps {
  activeProfile: ProfileId;
}

const CaseSummarizer: React.FC<CaseSummarizerProps> = ({ activeProfile }) => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = useCallback(async () => {
    if (!text.trim()) {
      setError('Please enter some text to summarize.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await summarizeText(text, activeProfile);
      setSummary(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [text, activeProfile]);

  const handleDownload = () => {
    downloadFile(summary, 'case-summary.txt', 'text/plain;charset=utf-8');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Case Summarizer</h2>
      <p className="text-slate-400 mb-6">Paste any legal document, transcript, or case file below to get a concise summary.</p>

      <div className="bg-slate-800 p-4 rounded-lg shadow-inner">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste case text here..."
          className="w-full h-60 p-3 bg-slate-900 text-slate-200 rounded-md border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          disabled={isLoading}
        />
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      <div className="mt-6 text-center">
        <button
          onClick={handleSummarize}
          disabled={isLoading || !text.trim()}
          className="bg-blue-600 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Summarizing...' : 'Generate Summary'}
        </button>
      </div>
      
      {isLoading && <LoadingSpinner />}
      
      {summary && (
        <ResultCard 
          title="Generated Summary"
          actions={
            <button 
              onClick={handleDownload}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
              aria-label="Download summary"
            >
              <Icon>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </Icon>
            </button>
          }
        >
          <p>{summary}</p>
        </ResultCard>
      )}
    </div>
  );
};

export default CaseSummarizer;
