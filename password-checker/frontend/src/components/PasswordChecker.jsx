import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Eye, EyeOff, Lock, Check, X, AlertCircle, Copy, CheckCircle } from 'lucide-react';

const PasswordChecker = ({ onStrengthChange }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const checkPassword = async () => {
      if (!password) {
        setResult(null);
        onStrengthChange({ score: 0, strength: 'none', color: '#6b7280' });
        return;
      }

      setIsChecking(true);
      try {
        const response = await axios.post('http://localhost:5002/api/check-password', {
          password
        });
        setResult(response.data);
        onStrengthChange(response.data);
      } catch (error) {
        console.error('Error checking password:', error);
      } finally {
        setIsChecking(false);
      }
    };

    const debounce = setTimeout(checkPassword, 300);
    return () => clearTimeout(debounce);
  }, [password, onStrengthChange]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrengthColor = () => {
    if (!result) return '#6b7280';
    return result.color;
  };

  const getStrengthWidth = () => {
    if (!result) return '0%';
    return `${result.score}%`;
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="mb-3">
        <h2 className="text-sm font-medium text-gray-300">
          Password Strength Checker
        </h2>
      </div>

      {/* Password Input */}
      <div className="relative">
        <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          className="w-full px-3 py-2 border-2 border-gray-600 rounded-lg text-gray-100 placeholder-gray-500 bg-gray-700/50 focus:outline-none focus:border-indigo-400 transition-all duration-200 text-sm"
          style={{
            borderColor: result && result.score > 0 ? getStrengthColor() : '#4b5563',
          }}
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-[26px] text-gray-400 hover:text-gray-200 transition-colors"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {/* Strength Bar */}
      <div className="relative h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="strength-bar h-full rounded-full transition-all duration-300"
          style={{
            width: getStrengthWidth(),
            backgroundColor: getStrengthColor(),
          }}
        />
      </div>

      {/* Strength Info */}
      {result && (
        <div className="space-y-2">
          {/* Score and Strength */}
          <div className="flex items-center justify-between p-2.5 bg-gray-700/50 rounded-lg border border-gray-600">
            <div>
              <div className="text-xs text-gray-400 font-medium">Strength</div>
              <div 
                className="text-base font-bold capitalize mt-0.5"
                style={{ color: getStrengthColor() }}
              >
                {result.strength}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400 font-medium">Score</div>
              <div 
                className="text-base font-bold mt-0.5"
                style={{ color: getStrengthColor() }}
              >
                {result.score}/100
              </div>
            </div>
          </div>

          {/* Feedback Box - What to change */}
          {result.feedback.length > 0 && (
            <div className="p-3 bg-amber-900/20 rounded-lg border border-amber-700/50 space-y-1.5">
              <div className="flex items-center space-x-2 mb-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <div className="text-xs font-bold text-amber-300">What to Change</div>
              </div>
              <div className="space-y-1">
                {result.feedback.map((item, index) => (
                  <div key={index} className="flex items-start space-x-1.5 text-xs">
                    <span className={item.startsWith('✓') ? 'text-green-400' : 'text-amber-400'}>
                      {item.startsWith('✓') ? '✓' : '→'}
                    </span>
                    <span className={item.startsWith('✓') ? 'text-green-300' : 'text-amber-200'}>
                      {item.replace('✓ ', '')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compact Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 bg-gray-700/50 rounded border border-gray-600">
              <div className="text-xs text-gray-400 mb-0.5">Length</div>
              <div className="text-sm font-bold text-gray-200">{result.length}</div>
            </div>
            <div className="p-2 bg-gray-700/50 rounded border border-gray-600">
              <div className="text-xs text-gray-400 mb-0.5">Entropy</div>
              <div className="text-sm font-bold text-gray-200">{result.entropy}</div>
            </div>
            <div className="p-2 bg-gray-700/50 rounded border border-gray-600">
              <div className="text-xs text-gray-400 mb-0.5">Crack Time</div>
              <div className="text-xs font-bold text-gray-200">{result.timeToCrack}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordChecker;

