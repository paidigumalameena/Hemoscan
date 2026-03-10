import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Analyzer } from './components/Analyzer';
import { Results } from './components/Results';
import { AnalysisResult } from './types';

export default function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {!isAnalyzing && !result && (
          <Hero />
        )}
        
        <div className="mt-8">
          <Analyzer 
            isAnalyzing={isAnalyzing} 
            setIsAnalyzing={setIsAnalyzing} 
            setResult={setResult} 
            setError={setError} 
          />
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <p className="font-medium">Analysis Error</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {result && !isAnalyzing && (
          <div className="mt-8">
            <Results result={result} onReset={() => setResult(null)} />
          </div>
        )}
      </main>
    </div>
  );
}
