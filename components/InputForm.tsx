import React, { useState } from 'react';
import { UserProfile, Gender } from '../types';

interface InputFormProps {
  onSubmit: (data: UserProfile) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserProfile>({
    age: 30,
    gender: Gender.Female,
    healthNeeds: '',
    knownHealthIssues: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden my-8 border border-gray-100">
      <div className="bg-science-600 h-2 w-full"></div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">輸入健康資料</h2>
        
        {/* Row 1: Age & Gender */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">年齡</label>
            <input
              type="number"
              min="12"
              max="120"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-science-500 focus:border-transparent outline-none bg-white text-gray-900 placeholder-gray-400"
              style={{ backgroundColor: '#ffffff', color: '#111827' }} 
            />
          </div>
          
          <div>
            <label className="block text-base font-medium text-gray-700 mb-2">性別</label>
            <div className="flex space-x-4 h-[50px] items-center">
              {Object.values(Gender).map((g) => (
                <label key={g} className="flex items-center space-x-2 cursor-pointer bg-white">
                  <input
                    type="radio"
                    name="gender"
                    checked={formData.gender === g}
                    onChange={() => setFormData({...formData, gender: g as Gender})}
                    className="text-science-600 focus:ring-science-500 w-5 h-5 border-gray-300"
                  />
                  <span className="text-gray-900">{g}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Health Needs */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            健康需求與目標 <span className="text-sm text-gray-500 font-normal">(想改善什麼？)</span>
          </label>
          <textarea
            value={formData.healthNeeds}
            onChange={(e) => setFormData({...formData, healthNeeds: e.target.value})}
            placeholder="例如：最近睡眠品質不好、想要增強免疫力、或是想改善關節卡卡的問題..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-science-500 focus:border-transparent outline-none bg-white text-gray-900 placeholder-gray-400"
            style={{ backgroundColor: '#ffffff', color: '#111827' }}
          />
        </div>

        {/* Row 3: Known Health Issues */}
        <div>
          <label className="block text-base font-medium text-gray-700 mb-2">
            已知健康問題或病史 <span className="text-red-500 text-sm font-normal">*重要</span>
          </label>
          <textarea
            value={formData.knownHealthIssues}
            onChange={(e) => setFormData({...formData, knownHealthIssues: e.target.value})}
            placeholder="例如：有高血壓、糖尿病史，或目前正在服用抗凝血劑。若無請填「無」。"
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-science-500 focus:border-transparent outline-none bg-white text-gray-900 placeholder-gray-400"
            style={{ backgroundColor: '#ffffff', color: '#111827' }}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-6 border-t border-gray-100">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-lg text-white font-bold text-lg shadow-md transition-all flex items-center justify-center ${
              isLoading 
                ? 'bg-science-400 cursor-not-allowed' 
                : 'bg-science-600 hover:bg-science-700 hover:shadow-lg'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                正在檢索醫學文獻...
              </>
            ) : (
              '開始分析推薦'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;