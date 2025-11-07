import React, { useState } from 'react';
import axios from 'axios';
import { X, RefreshCw, Copy, CheckCircle, Sparkles } from 'lucide-react';

const CustomPasswordGenerator = ({ isOpen, onClose }) => {
  const [userInput, setUserInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const generatePassword = async () => {
    if (!userInput.trim()) {
      setError('Please enter some text');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('http://localhost:5002/api/generate-custom', {
        userInput: userInput.trim()
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error generating password');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (password) => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClose = () => {
    setUserInput('');
    setResult(null);
    setError('');
    setCopied(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-[#1a1a1a] rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border-2 border-orange-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-orange-500/20 rounded-full">
                <Sparkles className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-orange-400">Custom Password</h2>
                <p className="text-xs text-gray-400 mt-0.5">Uses only YOUR data (no random characters)</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Input Form */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Enter your details (name, words, numbers, etc.)
            </label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Example: John Smith 1990 Blue&#10;or: Sarah 25 NYC&#10;or: Alex Morgan 42"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              rows="4"
            />
            {error && (
              <p className="text-red-400 text-xs mt-2">{error}</p>
            )}
          </div>

          {/* Generate Button - Darker Theme */}
          <button
            onClick={generatePassword}
            disabled={loading || !userInput.trim()}
            className="w-full px-4 py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
          >
            <Sparkles className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Generating...' : 'Generate Password'}</span>
          </button>

          {/* Result */}
          {result && (
            <div className="space-y-3 animate-fade-in">
              {/* Password Display */}
              <div className="p-4 bg-gray-800/50 rounded-lg border-2 border-emerald-500/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-emerald-400">Generated Password</span>
                  <button
                    onClick={() => copyToClipboard(result.password)}
                    className="px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors flex items-center space-x-1.5"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                        <span className="text-xs font-medium text-green-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-gray-300" />
                        <span className="text-xs font-medium text-gray-200">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="font-mono text-lg text-gray-100 bg-gray-900/50 px-4 py-3 rounded-lg border border-gray-700 break-all text-center">
                  {result.password}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className="text-center p-2 bg-gray-700/50 rounded border border-gray-600">
                    <div className="text-xs text-gray-400">Length</div>
                    <div className="text-sm font-bold text-gray-200">{result.length}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-700/50 rounded border border-gray-600">
                    <div className="text-xs text-gray-400">Components</div>
                    <div className="text-sm font-bold text-gray-200">{result.componentsUsed}</div>
                  </div>
                  <div className="text-center p-2 bg-gray-700/50 rounded border border-gray-600">
                    <div className="text-xs text-gray-400">Strategy</div>
                    <div className="text-xs font-bold text-gray-200">{result.strategy}</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                <h3 className="text-sm font-semibold text-blue-400 mb-2">How it was created:</h3>
                <p className="text-xs text-gray-300 mb-2">{result.description}</p>
                <div className="flex items-center flex-wrap gap-1 mt-2">
                  <span className="text-xs text-gray-400">Used:</span>
                  {result.components.map((comp, i) => (
                    <span key={i} className="px-2 py-0.5 bg-orange-500/30 text-orange-300 rounded text-xs">
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Regenerate Button - Darker Theme */}
              <button
                onClick={generatePassword}
                disabled={loading}
                className="w-full px-4 py-2.5 bg-blue-500 hover:bg-blue-400 text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span>Generate Different Variation</span>
              </button>
            </div>
          )}

          {/* Info Box */}
          <div className="p-3 bg-amber-200/10 rounded-lg border border-amber-200/20">
            <p className="text-xs text-amber-200">
              💡 <strong>Tip:</strong> This password uses ONLY your input. Separate words with spaces.
              Try: name, birth year, favorite things, lucky numbers, etc.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomPasswordGenerator;

