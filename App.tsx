
import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import Spinner from './components/Spinner';
import ResultDisplay from './components/ResultDisplay';
import { compareFaces } from './services/geminiService';
import { ImageData, SimilarityResult } from './types';

function App() {
  const [imageOne, setImageOne] = useState<ImageData | null>(null);
  const [imageTwo, setImageTwo] = useState<ImageData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SimilarityResult | null>(null);

  const handleCompare = useCallback(async () => {
    if (!imageOne || !imageTwo) {
      setError("Please upload both images before comparing.");
      return;
    }
    setError(null);
    setResult(null);
    setIsLoading(true);

    try {
      const apiResult = await compareFaces(imageOne, imageTwo);
      setResult(apiResult);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [imageOne, imageTwo]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 selection:bg-cyan-500 selection:text-white">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 pb-2">
            AI Face Similarity Checker
          </h1>
          <p className="text-gray-400 mt-2 text-md md:text-lg max-w-2xl mx-auto">
            Upload two photos, and our AI will analyze the facial features to determine how similar they are.
          </p>
        </header>

        <main className="flex flex-col items-center">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
            <ImageUploader title="Photo 1" onImageUpload={setImageOne} />
            <ImageUploader title="Photo 2" onImageUpload={setImageTwo} />
          </div>

          <button
            onClick={handleCompare}
            disabled={!imageOne || !imageTwo || isLoading}
            className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Spinner />
                <span className="ml-2">Analyzing...</span>
              </>
            ) : (
              "Compare Faces"
            )}
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              {error}
            </div>
          )}
          
          {result && !isLoading && <ResultDisplay result={result} />}
        </main>
      </div>
    </div>
  );
}

export default App;
