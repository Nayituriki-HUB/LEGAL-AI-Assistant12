
import React, { useState, useCallback } from 'react';
import { draftDocument } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { downloadFile } from '../utils/downloadHelper';
import { Icon } from './common/Icon';
import { ProfileId } from '../types';

interface DocumentDrafterProps {
  activeProfile: ProfileId;
}

const DocumentDrafter: React.FC<DocumentDrafterProps> = ({ activeProfile }) => {
  const [request, setRequest] = useState('');
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDraft = useCallback(async () => {
    if (!request.trim()) {
      setError('Please enter a request for the document draft.');
      return;
    }
    setIsLoading(true);
    setError('');
    setDraft('');
    try {
      const result = await draftDocument(request, activeProfile);
      setDraft(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [request, activeProfile]);

  const handleDownload = () => {
    downloadFile(draft, 'document-draft.txt', 'text/plain;charset=utf-8');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Document Drafter</h2>
      <p className="text-slate-400 mb-6">Describe the document you need, and the AI will generate a professional draft.</p>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          placeholder="e.g., 'Draft a motion to compel discovery...'"
          className="flex-grow p-3 bg-slate-800 text-slate-200 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition shadow-inner"
          disabled={isLoading}
          onKeyUp={(e) => e.key === 'Enter' && handleDraft()}
        />
        <button
          onClick={handleDraft}
          disabled={isLoading || !request.trim()}
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Drafting...' : 'Draft Document'}
        </button>
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      
      {isLoading && <LoadingSpinner />}
      
      {draft && (
        <ResultCard 
          title="Generated Draft"
          actions={
            <button 
              onClick={handleDownload}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors"
              aria-label="Download draft"
            >
              <Icon>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </Icon>
            </button>
          }
        >
          <p>{draft}</p>
        </ResultCard>
      )}
    </div>
  );
};

export default DocumentDrafter;
