import React, { useState } from 'react';
import Lamp from './components/JellyCharacter';
import PasswordChecker from './components/PasswordChecker';
import PasswordGenerator from './components/PasswordGenerator';
import CustomPasswordGenerator from './components/CustomPasswordGenerator';
import { Shield, Lock, Info, X, Sparkles } from 'lucide-react';

function App() {
  const [strengthData, setStrengthData] = useState({
    score: 0,
    strength: 'none',
    color: '#6b7280'
  });
  
  const [lampOn, setLampOn] = useState(false);
  const [themeColor, setThemeColor] = useState('gray');
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showCustomGenerator, setShowCustomGenerator] = useState(false);

  const toggleLamp = () => {
    setLampOn(!lampOn);
    // Cycle through theme colors
    const colors = ['pink', 'green', 'orange', 'cyan', 'blue'];
    const currentIndex = colors.indexOf(themeColor);
    const nextColor = colors[(currentIndex + 1) % colors.length];
    setThemeColor(nextColor);
  };

  // Darker, richer colors with dark blackish shades
  const themeStyles = {
    pink: {
      bg: 'bg-gray-900',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-pink-400',
      accentBg: 'bg-pink-500',
      accentBgHover: 'hover:bg-pink-400',
      border: 'border-pink-500/30',
      glowBorder: 'border-pink-500/50',
      shadow: 'shadow-pink-500/40',
      cardBg: 'bg-[#1a1a1a]/90',
    },
    green: {
      bg: 'bg-gray-900',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-emerald-400',
      accentBg: 'bg-emerald-500',
      accentBgHover: 'hover:bg-emerald-400',
      border: 'border-emerald-500/30',
      glowBorder: 'border-emerald-500/50',
      shadow: 'shadow-emerald-500/40',
      cardBg: 'bg-[#1a1a1a]/90',
    },
    orange: {
      bg: 'bg-gray-900',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-orange-400',
      accentBg: 'bg-orange-500',
      accentBgHover: 'hover:bg-orange-400',
      border: 'border-orange-500/30',
      glowBorder: 'border-orange-500/50',
      shadow: 'shadow-orange-500/40',
      cardBg: 'bg-[#1a1a1a]/90',
    },
    cyan: {
      bg: 'bg-gray-900',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-cyan-400',
      accentBg: 'bg-cyan-500',
      accentBgHover: 'hover:bg-cyan-400',
      border: 'border-cyan-500/30',
      glowBorder: 'border-cyan-500/50',
      shadow: 'shadow-cyan-500/40',
      cardBg: 'bg-[#1a1a1a]/90',
    },
    blue: {
      bg: 'bg-gray-900',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-blue-400',
      accentBg: 'bg-blue-500',
      accentBgHover: 'hover:bg-blue-400',
      border: 'border-blue-500/30',
      glowBorder: 'border-blue-500/50',
      shadow: 'shadow-blue-500/40',
      cardBg: 'bg-[#1a1a1a]/90',
    },
    gray: {
      bg: 'bg-[#0a0a0a]',
      headerBg: 'bg-[#1a1a1a]',
      accentText: 'text-gray-400',
      accentBg: 'bg-gray-600',
      accentBgHover: 'hover:bg-gray-500',
      border: 'border-gray-700/30',
      glowBorder: 'border-gray-600/40',
      shadow: 'shadow-gray-500/20',
      cardBg: 'bg-[#1a1a1a]/80',
    },
  };

  const currentTheme = themeStyles[lampOn ? themeColor : 'gray'];

  return (
    <div className={`min-h-screen transition-colors duration-700 ${currentTheme.bg} flex flex-col`}>
      {/* Header - Minimal */}
      <header className={`${currentTheme.headerBg} border-b transition-colors duration-700 ${lampOn ? currentTheme.border : 'border-gray-800/50'} backdrop-blur-sm`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-3">
            <Shield className={`w-6 h-6 transition-colors duration-700 ${lampOn ? currentTheme.accentText : 'text-gray-500'}`} />
            <h1 className="text-base font-semibold text-gray-300">Password Security Center</h1>
          </div>
        </div>
      </header>

      {/* Main Content - Centered Horizontally */}
      <main className="container mx-auto px-6 flex-1 flex items-center justify-center">
        <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
          {/* Lamp - Centered */}
          <div className="flex items-center justify-center transition-all duration-700">
            <Lamp 
              isOn={lampOn}
              onToggle={toggleLamp}
            />
          </div>

          {/* Password Tools - Centered at same level */}
          <div 
            className={`transition-all duration-700 ${
              lampOn 
                ? 'opacity-100 translate-x-0' 
                : 'w-0 opacity-0 translate-x-full overflow-hidden'
            }`}
          >
            {lampOn && (
              <div className="flex flex-col gap-4 animate-fade-in">
                {/* Box 1 - Password Strength Checker */}
                <div 
                  className={`${currentTheme.cardBg} backdrop-blur-xl rounded-lg shadow-2xl border-2 p-4 hover:shadow-2xl transition-all duration-700 ${currentTheme.glowBorder}`}
                  style={{
                    boxShadow: `0 15px 40px rgba(0,0,0,0.5), 0 0 30px ${currentTheme.shadow}`,
                  }}
                >
                  <PasswordChecker onStrengthChange={setStrengthData} />
                </div>

                {/* Box 2 - Password Generator */}
                <div 
                  className={`${currentTheme.cardBg} backdrop-blur-xl rounded-lg shadow-2xl border-2 p-4 hover:shadow-2xl transition-all duration-700 ${currentTheme.glowBorder}`}
                  style={{
                    boxShadow: `0 15px 40px rgba(0,0,0,0.5), 0 0 30px ${currentTheme.shadow}`,
                  }}
                >
                  <PasswordGenerator />
                </div>

                {/* Box 3 - Custom Password with Your Details */}
                <div 
                  className={`${currentTheme.cardBg} backdrop-blur-xl rounded-lg shadow-2xl border-2 p-4 hover:shadow-2xl transition-all duration-700 ${currentTheme.glowBorder}`}
                  style={{
                    boxShadow: `0 15px 40px rgba(0,0,0,0.5), 0 0 30px ${currentTheme.shadow}`,
                  }}
                >
                  <div className="space-y-3">
                    <div className="mb-3">
                      <h2 className="text-sm font-medium text-gray-300">
                        Custom Password
                      </h2>
                    </div>
                    
                    <button
                      onClick={() => setShowCustomGenerator(true)}
                      className={`w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 text-gray-900 shadow-lg ${currentTheme.accentBg} ${currentTheme.accentBgHover}`}
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Create with Your Details</span>
                    </button>

                    <p className="text-xs text-gray-400 text-center">
                      Use your name, dates, or favorite things
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer - Fixed to Bottom */}
      <footer className={`border-t ${currentTheme.headerBg} transition-colors duration-700 ${lampOn ? currentTheme.border : 'border-gray-800/50'} backdrop-blur-sm mt-auto`}>
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              © 2025
            </div>
            
            {/* Security Info Button */}
            <button
              onClick={() => setShowSecurityModal(true)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                lampOn 
                  ? `${currentTheme.accentBg} ${currentTheme.accentBgHover} text-gray-900 shadow-lg` 
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-400'
              }`}
              title="Security Information"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Security Info Modal/Popup */}
      {showSecurityModal && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowSecurityModal(false)}
        >
          <div 
            className="bg-[#1a1a1a] rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto border-2 border-emerald-200/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-emerald-200/20 rounded-full">
                  <svg className="w-6 h-6 text-emerald-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold text-emerald-200">Security Features</h2>
              </div>
            </div>

            {/* Modal Content - Pastel themed */}
            <div className="p-6 space-y-3">
              <div className="space-y-3">
                {/* Brute Force */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">Brute Force Attacks</h3>
                      <p className="text-gray-400 text-xs">
                        20-24 characters = 10<sup>30</sup>+ combinations. Centuries to crack.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dictionary */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">Dictionary Attacks</h3>
                      <p className="text-gray-400 text-xs">
                        No common words or predictable patterns.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Credential Stuffing */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">Credential Stuffing</h3>
                      <p className="text-gray-400 text-xs">
                        100% unique, never reused.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pattern Attacks */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">Pattern Attacks</h3>
                      <p className="text-gray-400 text-xs">
                        Cryptographically random with Fisher-Yates shuffling.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Keyloggers */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">Keyloggers</h3>
                      <p className="text-gray-400 text-xs">
                        Too complex to remember. Requires password manager.
                      </p>
                    </div>
                  </div>
                </div>

                {/* MITM */}
                <div className="p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <div className="flex items-start space-x-2">
                    <span className="text-emerald-200 font-bold">✓</span>
                    <div>
                      <h3 className="text-emerald-200 font-medium text-sm mb-0.5">MITM Attacks</h3>
                      <p className="text-gray-400 text-xs">
                        Secure with HTTPS/TLS encryption.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tip Box - Pastel Blue */}
              <div className="p-3 bg-blue-200/10 rounded-lg border border-blue-200/20 mt-4">
                <div className="flex items-start space-x-2">
                  <span className="text-lg">💡</span>
                  <p className="text-blue-200 text-xs">
                    Store in password manager: Bitwarden, 1Password, or LastPass.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer with Close Button */}
            <div className="p-4 border-t border-gray-800">
              <button
                onClick={() => setShowSecurityModal(false)}
                className="w-full px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Password Generator Modal */}
      <CustomPasswordGenerator 
        isOpen={showCustomGenerator}
        onClose={() => setShowCustomGenerator(false)}
      />
    </div>
  );
}

export default App;


