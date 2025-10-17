// frontend/src/App.jsx
import React, { useState } from 'react';
import axios from 'axios';

const ResultDisplay = ({ result }) => {
  const emotionColor = {
    Joy: 'text-yellow-400',
    Optimism: 'text-green-400',
    Anger: 'text-red-400',
    Sadness: 'text-blue-400',
    Fear: 'text-purple-400',
  }[result.emotion];

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 mt-8 text-center animate-fadeIn">
      <div className="text-7xl mb-4">{result.emoji}</div>
      <h2 className={`text-3xl font-bold ${emotionColor} mb-2`}>{result.emotion}</h2>
      <p className="text-gray-400">Confidence Score: {result.confidence}</p>
    </div>
  );
};

function App() {
  const [text, setText] = useState("I am so happy and excited about this new opportunity!");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!text) {
      setError('Please enter some text to analyze.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError('');

    try {
      const response = await axios.post('https://sentiment-analyzer-demo.onrender.com/analyze', { text });
      setResult(response.data);
    } catch (err) {
      setError('Failed to connect to the analysis server. Please ensure it is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Emotion Analyzer</h1>
          <p className="text-gray-400">Enter a phrase to classify its emotion using a Python-powered AI model.</p>
        </header>

        <main>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-2 shadow-inner">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g., I feel so sad today..."
              className="w-full h-24 bg-transparent text-gray-200 focus:outline-none p-2 resize-none"
            />
          </div>
          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="w-full mt-4 bg-indigo-600 text-white font-bold py-3 rounded-md transition hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-wait"
          >
            {isLoading ? 'Analyzing...' : 'Analyze Emotion'}
          </button>
          
          {error && <p className="text-red-400 text-center mt-4">{error}</p>}
          {result && <ResultDisplay result={result} />}
        </main>
      </div>
      
      {/* --- NEW FOOTER SECTION --- */}
      <footer className="text-center text-gray-600 text-sm mt-12">
        <p>Built by Kevin Bedon to demonstrate full-stack development with Python and React.</p>
      </footer>
    </div>
  );
}

export default App;