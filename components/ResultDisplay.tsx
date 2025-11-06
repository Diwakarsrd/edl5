import React from 'react';
import { SimilarityResult } from '../types';

interface ResultDisplayProps {
  result: SimilarityResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const score = result.score;
  const circumference = 2 * Math.PI * 54; // 2 * pi * r
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let colorClass = 'text-green-400';
  if (score < 75) colorClass = 'text-yellow-400';
  if (score < 40) colorClass = 'text-red-400';
  
  let strokeColorClass = 'stroke-green-500';
  if (score < 75) strokeColorClass = 'stroke-yellow-500';
  if (score < 40) strokeColorClass = 'stroke-red-500';


  return (
    <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-gray-700 shadow-lg mt-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-center text-cyan-300 mb-6">Similarity Analysis</h2>
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
        <div className="relative flex items-center justify-center">
          <svg className="transform -rotate-90 w-32 h-32 md:w-36 md:h-36">
            <circle cx="64" cy="64" r="54" stroke="currentColor" strokeWidth="10" className="text-gray-700" fill="transparent" />
            <circle
              cx="64"
              cy="64"
              r="54"
              stroke="currentColor"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className={`transition-all duration-1000 ease-out ${strokeColorClass}`}
            />
          </svg>
          <span className={`absolute text-3xl md:text-4xl font-bold ${colorClass}`}>{score}%</span>
        </div>
        <div className="flex-1 text-center md:text-left">
          <p className="text-lg text-gray-200">
            {result.feedback}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-600 pt-6 flex justify-around text-center">
        <div>
          <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Cosine Similarity</h4>
          <p className="text-xl font-bold text-white mt-1">{result.cosineSimilarity?.toFixed(4)}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Euclidean Distance</h4>
          <p className="text-xl font-bold text-white mt-1">{result.euclideanDistance?.toFixed(4)}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
