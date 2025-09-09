import React, { useState, useCallback } from 'react';
import { summarizeVideoTranscript } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { ProfileId } from '../types';

const VideoSummarizer: React.FC<{ activeProfile: ProfileId }> = ({ activeProfile }) => {
  const [transcript, setTranscript] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = useCallback(async () => {
    if (!transcript.trim()) {
      setError('Please paste a transcript to summarize.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSummary('');
    try {
      const result = await summarizeVideoTranscript(transcript, activeProfile);
      setSummary(result);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [transcript, activeProfile]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-2">Video Summarizer <span className="text-lg font-semibold text-blue-400 align-middle">PRO</span></h2>
      <p className="text-slate-400 mb-6">Paste the transcript of a video deposition, hearing, or clip to get a concise summary.</p>

      <div className="bg-slate-800 p-4 rounded-lg shadow-inner">
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste video transcript text here..."
          className="w-full h-60 p-3 bg-slate-900 text-slate-200 rounded-md border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          disabled={isLoading}
        />
      </div>
      
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      <div className="mt-6 text-center">
        <button
          onClick={handleSummarize}
          disabled={isLoading || !transcript.trim()}
          className="bg-blue-600 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
        >
          {isLoading ? 'Summarizing...' : 'Summarize Transcript'}
        </button>
      </div>
      
      {isLoading && <LoadingSpinner />}
      
      {summary && (
        <ResultCard title="Generated Summary">
          <p>{summary}</p>
        </ResultCard>
      )}
    </div>
  );
};

export default VideoSummarizer;