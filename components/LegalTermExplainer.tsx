
import React, { useState, useCallback } from 'react';
import { explainTerm } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { ProfileId } from '../types';

interface LegalTermExplainerProps {
  activeProfile: ProfileId;
}

const LegalTermExplainer: React.FC<LegalTermExplainerProps> = ({ activeProfile }) => {
  const [term, setTerm] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExplain = useCallback(async () => {
    if (!term.trim()) {
      setError('Please enter a term to explain.');
      return;
    }
    setIsLoading(true);
    setError('');
    setExplanation('');
    try {
      const result = await explainTerm(term, activeProfile);
      setExplanation(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [term, activeProfile]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Legal Term Explainer</h2>
      <p className="text-slate-400 mb-6">Enter a legal term or phrase to get a simple, clear explanation.</p>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="e.g., 'Habeas Corpus', 'Res Judicata'"
          className="flex-grow p-3 bg-slate-800 text-slate-200 rounded-lg border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition shadow-inner"
          disabled={isLoading}
          onKeyUp={(e) => e.key === 'Enter' && handleExplain()}
        />
        <button
          onClick={handleExplain}
          disabled={isLoading || !term.trim()}
          className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Thinking...' : 'Explain'}
        </button>
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
      
      {isLoading && <LoadingSpinner />}
      
      {explanation && (
        <ResultCard title={`Explanation for "${term}"`}>
          <p>{explanation}</p>
        </ResultCard>
      )}
    </div>
  );
};

export default LegalTermExplainer;
