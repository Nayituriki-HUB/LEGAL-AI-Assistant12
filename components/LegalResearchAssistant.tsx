import React, { useState, useCallback } from 'react';
import { performLegalResearch } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { Icon } from './common/Icon';
import { ProfileId, Citation } from '../types';

interface LegalResearchAssistantProps {
  activeProfile: ProfileId;
}

const LegalResearchAssistant: React.FC<LegalResearchAssistantProps> = ({ activeProfile }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [citations, setCitations] = useState<Citation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleResearch = useCallback(async () => {
    if (!query.trim()) {
      setError('Please enter a research query.');
      return;
    }
    setIsLoading(true);
    setError('');
    setResult('');
    setCitations([]);
    try {
      const { text, citations } = await performLegalResearch(query, activeProfile);
      setResult(text);
      setCitations(citations);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [query, activeProfile]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Legal Research Assistant <span className="text-lg font-semibold text-blue-400 align-middle">PRO</span></h2>
      <p className="text-slate-400 mb-6">Ask a question to get up-to-date answers from Google Search, complete with sources.</p>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 'What is the standard for summary judgment in the Ninth Circuit?'"
          className="flex-grow p-3 bg-slate-800 text-slate-200 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition shadow-inner"
          disabled={isLoading}
          onKeyUp={(e) => e.key === 'Enter' && handleResearch()}
        />
        <button
          onClick={handleResearch}
          disabled={isLoading || !query.trim()}
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Researching...' : 'Research'}
        </button>
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      
      {isLoading && <LoadingSpinner />}
      
      {result && (
        <ResultCard title="Research Results">
          <p className="mb-6">{result}</p>
          {citations.length > 0 && (
            <div>
                <h4 className="font-semibold text-slate-200 mb-3 border-t border-slate-700 pt-4">Sources</h4>
                <ul className="space-y-2">
                    {citations.map((citation, index) => (
                        <li key={index} className="flex items-start gap-3">
                           <span className="text-blue-400 pt-1"><Icon><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></Icon></span>
                           <a 
                             href={citation.uri} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="text-blue-400 hover:text-blue-300 hover:underline"
                           >
                            {citation.title || citation.uri}
                           </a>
                        </li>
                    ))}
                </ul>
            </div>
          )}
        </ResultCard>
      )}
    </div>
  );
};

export default LegalResearchAssistant;
