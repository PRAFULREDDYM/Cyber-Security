import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sparkles, RefreshCw, Copy, CheckCircle, Lock } from 'lucide-react';

const PasswordGenerator = () => {
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    generatePassword();
  }, []);

  const generatePassword = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5002/api/suggest-password');
      setSuggestion(response.data);
    } catch (error) {
      console.error('Error generating password:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (password) => {
    try {
      // Copy to clipboard
      await navigator.clipboard.writeText(password);
      
      // Mark password as used in backend (never to be generated again)
      try {
        await axios.post('http://localhost:5002/api/mark-used', { password });
        console.log('✓ Password marked as used and will never be generated again');
      } catch (error) {
        console.error('Error marking password as used:', error);
      }
      
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      // Auto-generate a new password after copying
      setTimeout(() => {
        generatePassword();
      }, 500);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  };

  const getStrengthBadge = (strength) => {
    const colors = {
      'excellent': 'bg-green-500/20 text-green-400 border-green-500/30',
      'strong': 'bg-green-500/20 text-green-400 border-green-500/30',
      'moderate': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'weak': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[strength] || colors['moderate'];
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="mb-3">
        <h2 className="text-sm font-medium text-gray-300">
          Password Generator
        </h2>
      </div>

      {suggestion && (
        <div className="space-y-2">
          {/* Password Card - Dark Theme */}
          <div className="p-3 bg-gray-700/50 rounded-lg border-2 border-indigo-500/30">
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs font-semibold border border-green-500/30 capitalize">
                {suggestion.strength.strength} • {suggestion.strength.score}/100
              </span>
              <button
                onClick={() => copyToClipboard(suggestion.password)}
                className="px-3 py-1.5 rounded-lg bg-gray-600 hover:bg-gray-500 transition-colors flex items-center space-x-1.5"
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

            {/* Password Display */}
            <div className="font-mono text-sm text-gray-100 bg-gray-900/50 px-3 py-2.5 rounded-lg border border-gray-600 break-all text-center">
              {suggestion.password}
            </div>

            {/* Compact Stats */}
            <div className="grid grid-cols-3 gap-2 mt-2">
              <div className="text-center p-1.5 bg-gray-600/50 rounded border border-gray-500">
                <div className="text-xs text-gray-400 mb-0.5">Length</div>
                <div className="text-sm font-bold text-gray-200">{suggestion.strength.length}</div>
              </div>
              <div className="text-center p-1.5 bg-gray-600/50 rounded border border-gray-500">
                <div className="text-xs text-gray-400 mb-0.5">Entropy</div>
                <div className="text-sm font-bold text-gray-200">{suggestion.strength.entropy}</div>
              </div>
              <div className="text-center p-1.5 bg-gray-600/50 rounded border border-gray-500">
                <div className="text-xs text-gray-400 mb-0.5">Crack</div>
                <div className="text-xs font-bold text-gray-200">{suggestion.strength.timeToCrack}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generate New Button - Darker Theme */}
      <button
        onClick={generatePassword}
        disabled={loading}
        className="w-full px-3 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 text-sm shadow-lg"
      >
        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        <span>{loading ? 'Generating...' : 'Generate New Password'}</span>
        <Sparkles className="w-4 h-4" />
      </button>
    </div>
  );
};

export default PasswordGenerator;

