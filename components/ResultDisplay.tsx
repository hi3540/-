import React from 'react';
import ReactMarkdown from 'react-markdown';
import { RecommendationResult } from '../types';

interface ResultDisplayProps {
  result: RecommendationResult;
  onReset: () => void;
  onMore: () => void;
  isLoading: boolean;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset, onMore, isLoading }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 border border-gray-100">
        <div className="bg-science-800 px-6 py-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">科學實證成分報告</h2>
          <p className="text-science-100 opacity-90">基於最新的實證醫學文獻與您的個人健康狀況分析</p>
        </div>

        <div className="p-8 md:p-10">
          <article className="prose prose-slate prose-lg max-w-none markdown-content">
             <ReactMarkdown>{result.markdownText}</ReactMarkdown>
          </article>
        </div>
      </div>

      {/* Grounding Sources Section */}
      {result.sources.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-science-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            參考資料來源 (Google Grounding)
          </h3>
          <ul className="space-y-2">
            {result.sources.map((source, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-5 text-gray-400 text-sm font-mono mt-0.5">{index + 1}.</span>
                <a 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-science-600 hover:text-science-800 hover:underline text-sm break-all"
                >
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 text-center">
        <button
          onClick={onMore}
          disabled={isLoading}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white shadow-sm transition-all ${
            isLoading 
            ? 'bg-science-400 cursor-not-allowed' 
            : 'bg-science-600 hover:bg-science-700 hover:shadow-lg'
          }`}
        >
           {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                搜尋更多成分...
              </>
            ) : (
              '請推薦更多'
            )}
        </button>

        <button
          onClick={onReset}
          disabled={isLoading}
          className="flex-1 sm:flex-none inline-flex items-center justify-center px-8 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-science-500 transition-colors"
        >
          重新分析
        </button>
      </div>

       <div className="mt-8 p-4 bg-yellow-50 rounded-lg text-xs text-yellow-800 border border-yellow-100">
        <strong>免責聲明：</strong> 本應用程式提供的資訊由 AI 根據網路公開文獻生成，僅供參考，不代表醫療建議、診斷或治療。在使用任何保健食品前，請務必諮詢專業醫師或藥師，特別是如果您有既有疾病、正在服藥或懷孕中。
      </div>
    </div>
  );
};

export default ResultDisplay;