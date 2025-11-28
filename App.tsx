import React, { useState } from 'react';
import Hero from './components/Hero';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { UserProfile, RecommendationResult } from './types';
import { fetchRecommendations } from './services/geminiService';

enum AppView {
  Hero,
  Form,
  Result
}

function App() {
  const [view, setView] = useState<AppView>(AppView.Hero);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const handleStart = () => {
    setView(AppView.Form);
  };

  const handleFormSubmit = async (data: UserProfile) => {
    setIsLoading(true);
    setUserProfile(data);
    try {
      const recommendation = await fetchRecommendations(data);
      setResult(recommendation);
      setView(AppView.Result);
    } catch (error) {
      alert("抱歉，分析時發生錯誤。請檢查您的網路連線或稍後再試。");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecommendMore = async () => {
    if (!userProfile || !result) return;
    
    setIsLoading(true);
    try {
      // Pass the current markdown text as context to exclude existing recommendations
      const newRecommendation = await fetchRecommendations(userProfile, result.markdownText);
      
      // Merge results
      setResult(prev => {
        if (!prev) return newRecommendation;
        
        // Remove duplicate sources
        const combinedSources = [...prev.sources, ...newRecommendation.sources];
        const uniqueSources = combinedSources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

        return {
          markdownText: prev.markdownText + "\n\n---\n\n" + newRecommendation.markdownText,
          sources: uniqueSources
        };
      });
    } catch (error) {
      alert("無法載入更多推薦，請稍後再試。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setUserProfile(null);
    setView(AppView.Hero);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={handleReset}>
              <div className="bg-science-600 p-2 rounded-lg mr-3">
                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-science-900">BioScience Select</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {view === AppView.Hero && <Hero onStart={handleStart} />}
        
        {view === AppView.Form && (
          <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-8 animate-fade-in-up">
              <h2 className="text-3xl font-extrabold text-gray-900">建立您的健康檔案</h2>
              <p className="mt-2 text-lg text-gray-600">讓 AI 了解您的需求，提供最精準的科學建議</p>
            </div>
            <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        )}

        {view === AppView.Result && result && (
          <ResultDisplay 
            result={result} 
            onReset={handleReset} 
            onMore={handleRecommendMore} 
            isLoading={isLoading} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} BioScience Select. Powered by Google Gemini.
          </p>
        </div>
      </footer>
      
      {/* Global utility for animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;