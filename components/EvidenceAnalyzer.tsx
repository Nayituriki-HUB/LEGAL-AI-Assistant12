import React, { useState, useCallback, useRef } from 'react';
import { analyzeImage } from '../services/geminiService';
import { LoadingSpinner } from './common/LoadingSpinner';
import { ResultCard } from './common/ResultCard';
import { Icon } from './common/Icon';
import { ProfileId } from '../types';

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

const EvidenceAnalyzer: React.FC<{ activeProfile: ProfileId }> = ({ activeProfile }) => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setAnalysis('');
      setError('');
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!image) {
      setError('Please upload an image to analyze.');
      return;
    }
    if (!prompt.trim()) {
        setError('Please enter a prompt to guide the analysis.');
        return;
    }

    setIsLoading(true);
    setError('');
    setAnalysis('');

    try {
        const reader = new FileReader();
        reader.readAsDataURL(image);
        reader.onloadend = async () => {
            const base64Data = (reader.result as string).split(',')[1];
            const result = await analyzeImage(base64Data, image.type, prompt, activeProfile);
            setAnalysis(result);
            setIsLoading(false);
        };
        reader.onerror = () => {
            throw new Error("Failed to read the image file.");
        }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setIsLoading(false);
    }
  }, [image, prompt, activeProfile]);

  return (
    <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">Evidence Analyzer <span className="text-lg font-semibold text-blue-400 align-middle">PRO</span></h2>
        <p className="text-slate-400 mb-6">Upload an image and ask a question to analyze visual evidence.</p>

        <div className="bg-slate-800 p-4 rounded-lg shadow-inner flex flex-col md:flex-row gap-4">
            <div className="flex-1">
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                    className="w-full h-48 border-2 border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center text-slate-400 hover:bg-slate-700/50 hover:border-slate-500 transition-colors"
                >
                    {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="max-h-full max-w-full object-contain rounded-md" />
                    ) : (
                        <>
                        <Icon><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z" /></Icon>
                        <p className="mt-2 font-semibold">Click to upload image</p>
                        <p className="text-xs">PNG, JPG, WEBP</p>
                        </>
                    )}
                </button>
            </div>
            <div className="flex-1 flex flex-col gap-4">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask a question about the image... e.g., 'Is there a weapon in this photo?' or 'Transcribe the text in this document.'"
                    className="w-full flex-grow p-3 bg-slate-900 text-slate-200 rounded-md border border-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                    disabled={isLoading}
                    rows={4}
                />
                <button
                    onClick={handleAnalyze}
                    disabled={isLoading || !image || !prompt.trim()}
                    className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md disabled:shadow-none"
                    >
                    {isLoading ? 'Analyzing...' : 'Analyze Image'}
                </button>
            </div>
        </div>

        {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
        {isLoading && <LoadingSpinner />}

        {analysis && (
            <ResultCard title="Analysis Result">
                <p>{analysis}</p>
            </ResultCard>
        )}
    </div>
  );
};

export default EvidenceAnalyzer;
