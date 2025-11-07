import React, { useState, useRef } from 'react';

const Lamp = ({ isOn, onToggle }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [pullPosition, setPullPosition] = useState({ x: 0, y: 0 });
  const [colorTheme, setColorTheme] = useState(0);
  const startPos = useRef({ x: 0, y: 0 });
  const stringStartPos = useRef({ x: 0, y: 0 });

  // Pastel color themes
  const themes = [
    { 
      name: 'pastel-yellow', 
      glow: 'bg-yellow-200/30',
      glowBlur: 'bg-yellow-100/20',
      lightBeam: 'bg-gradient-to-b from-yellow-200/50 via-yellow-100/30 to-transparent',
      bulb: 'from-yellow-100 to-yellow-200',
      pageAccent: 'yellow',
    },
    { 
      name: 'pastel-mint', 
      glow: 'bg-emerald-200/30',
      glowBlur: 'bg-emerald-100/20',
      lightBeam: 'bg-gradient-to-b from-emerald-200/50 via-emerald-100/30 to-transparent',
      bulb: 'from-emerald-100 to-emerald-200',
      pageAccent: 'green',
    },
    { 
      name: 'pastel-peach', 
      glow: 'bg-orange-200/30',
      glowBlur: 'bg-orange-100/20',
      lightBeam: 'bg-gradient-to-b from-orange-200/50 via-orange-100/30 to-transparent',
      bulb: 'from-orange-100 to-orange-200',
      pageAccent: 'orange',
    },
    { 
      name: 'pastel-lavender', 
      glow: 'bg-purple-200/30',
      glowBlur: 'bg-purple-100/20',
      lightBeam: 'bg-gradient-to-b from-purple-200/50 via-purple-100/30 to-transparent',
      bulb: 'from-purple-100 to-purple-200',
      pageAccent: 'purple',
    },
    { 
      name: 'pastel-blue', 
      glow: 'bg-blue-200/30',
      glowBlur: 'bg-blue-100/20',
      lightBeam: 'bg-gradient-to-b from-blue-200/50 via-blue-100/30 to-transparent',
      bulb: 'from-blue-100 to-blue-200',
      pageAccent: 'blue',
    },
  ];

  const currentTheme = themes[colorTheme];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY };
    stringStartPos.current = { ...pullPosition };
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    startPos.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    stringStartPos.current = { ...pullPosition };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startPos.current.x;
    const deltaY = e.clientY - startPos.current.y;
    
    const newX = stringStartPos.current.x + deltaX;
    const newY = stringStartPos.current.y + deltaY;
    const distance = Math.sqrt(newX * newX + newY * newY);
    
    if (distance <= 80) {
      setPullPosition({ x: newX, y: newY });
    } else {
      const angle = Math.atan2(newY, newX);
      setPullPosition({
        x: Math.cos(angle) * 80,
        y: Math.sin(angle) * 80,
      });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startPos.current.x;
    const deltaY = e.touches[0].clientY - startPos.current.y;
    
    const newX = stringStartPos.current.x + deltaX;
    const newY = stringStartPos.current.y + deltaY;
    const distance = Math.sqrt(newX * newX + newY * newY);
    
    if (distance <= 80) {
      setPullPosition({ x: newX, y: newY });
    } else {
      const angle = Math.atan2(newY, newX);
      setPullPosition({
        x: Math.cos(angle) * 80,
        y: Math.sin(angle) * 80,
      });
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      const distance = Math.sqrt(pullPosition.x ** 2 + pullPosition.y ** 2);
      if (distance > 30) {
        onToggle();
        setColorTheme((prev) => (prev + 1) % themes.length);
      }
    }
    setIsDragging(false);
    setPullPosition({ x: 0, y: 0 });
  };

  const handleTouchEnd = () => {
    if (isDragging) {
      const distance = Math.sqrt(pullPosition.x ** 2 + pullPosition.y ** 2);
      if (distance > 30) {
        onToggle();
        setColorTheme((prev) => (prev + 1) % themes.length);
      }
    }
    setIsDragging(false);
    setPullPosition({ x: 0, y: 0 });
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleTouchEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, pullPosition]);

  return (
    <div className="flex items-center justify-center h-full">
      <div 
        className={`relative transition-all duration-700 ease-in-out ${
          isOn ? '-translate-x-32' : 'translate-x-0'
        }`}
      >
        {/* Lamp */}
        <div className="flex flex-col items-center relative">
          
          {/* Lamp Shade */}
          <div className="relative">
            {/* Glow */}
            {isOn && (
              <>
                <div className={`absolute -inset-16 ${currentTheme.glow} blur-3xl rounded-full animate-pulse`} />
                <div className={`absolute -inset-24 ${currentTheme.glowBlur} blur-[100px] rounded-full`} />
              </>
            )}
            
            {/* Shade Body - Beautiful Modern Design */}
            <div 
              className="relative w-56 h-40 transition-all duration-500"
              style={{
                background: isOn 
                  ? 'linear-gradient(180deg, #fafafa 0%, #f0f0f0 20%, #e8e8e8 50%, #dcdcdc 100%)' 
                  : 'linear-gradient(180deg, #454e5f 0%, #3a4252 30%, #2a3140 60%, #1c2230 100%)',
                clipPath: 'polygon(15% 0%, 85% 0%, 98% 100%, 2% 100%)',
                borderRadius: '16px 16px 0 0',
                boxShadow: isOn 
                  ? '0 25px 80px rgba(0,0,0,0.6), inset 0 4px 12px rgba(255,255,255,0.6), inset 0 -16px 32px rgba(0,0,0,0.18), 0 0 60px rgba(255,255,255,0.1)'
                  : '0 20px 50px rgba(0,0,0,0.8), inset 0 3px 6px rgba(255,255,255,0.08), inset 0 -12px 24px rgba(0,0,0,0.5)',
              }}
            >
              {/* Top rim - Elegant Decorative */}
              <div 
                className="absolute top-0 left-0 right-0 h-4"
                style={{
                  background: isOn 
                    ? 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 50%, #d0d0d0 100%)' 
                    : 'linear-gradient(180deg, #5a6270 0%, #4a5260 50%, #3d4451 100%)',
                  clipPath: 'polygon(15% 0%, 85% 0%, 80% 100%, 20% 100%)',
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -1px 2px rgba(0,0,0,0.2), 0 3px 6px rgba(0,0,0,0.25)',
                }}
              />
              
              {/* Decorative band with metallic effect */}
              <div 
                className="absolute top-4 left-0 right-0 h-1.5 opacity-40"
                style={{
                  background: isOn 
                    ? 'linear-gradient(90deg, transparent 0%, #888 10%, #aaa 30%, #999 50%, #aaa 70%, #888 90%, transparent 100%)' 
                    : 'linear-gradient(90deg, transparent 0%, #444 10%, #666 30%, #555 50%, #666 70%, #444 90%, transparent 100%)',
                  borderRadius: '2px',
                }}
              />
              
              {/* Extra detail line */}
              <div 
                className="absolute top-6 left-0 right-0 h-0.5 opacity-20"
                style={{
                  background: isOn 
                    ? 'linear-gradient(90deg, transparent 0%, #666 20%, #666 80%, transparent 100%)' 
                    : 'linear-gradient(90deg, transparent 0%, #888 20%, #888 80%, transparent 100%)',
                }}
              />
              
              {/* Simple Clean Face */}
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                {/* Eyes */}
                <div className="flex space-x-12 mb-3">
                  <svg width="20" height="16" viewBox="0 0 20 16">
                    <path d="M 2 4 Q 10 11, 18 4" stroke={isOn ? "#333333" : "#7a8899"} strokeWidth="3" fill="none" strokeLinecap="round"/>
                  </svg>
                  <svg width="20" height="16" viewBox="0 0 20 16">
                    <path d="M 2 4 Q 10 11, 18 4" stroke={isOn ? "#333333" : "#7a8899"} strokeWidth="3" fill="none" strokeLinecap="round"/>
                  </svg>
                </div>
                
                {/* Nose - small line */}
                <div className="mb-2">
                  <svg width="8" height="12" viewBox="0 0 8 12">
                    <line x1="4" y1="0" x2="4" y2="10" stroke={isOn ? "#333333" : "#7a8899"} strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                
                {/* Mouth - Smile when on, horizontal line when off */}
                <div>
                  {isOn ? (
                    <svg width="32" height="18" viewBox="0 0 32 18">
                      <path d="M 4 6 Q 16 14, 28 6" stroke="#333333" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    </svg>
                  ) : (
                    <svg width="28" height="8" viewBox="0 0 28 8">
                      <line x1="2" y1="4" x2="26" y2="4" stroke="#7a8899" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                  )}
                </div>
              </div>
              
              {/* Light glow inside - Clean & Beautiful */}
              {isOn && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-b from-yellow-50 via-white/90 to-white opacity-90 animate-pulse" />
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-48 bg-yellow-50/70 blur-3xl rounded-full" />
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-36 h-36 bg-white/50 blur-2xl rounded-full" />
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white/80 blur-xl rounded-full animate-pulse" />
                </>
              )}
            </div>

            {/* LIGHT BEAM */}
            {isOn && (
              <div 
                className="absolute top-full left-1/2 transform -translate-x-1/2 pointer-events-none"
                style={{
                  width: '160px',
                  height: '250px',
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)',
                }}
              >
                <div 
                  className={`w-full h-full ${currentTheme.lightBeam} animate-pulse`}
                  style={{ filter: 'blur(20px)' }}
                />
              </div>
            )}
          </div>

          {/* Stand with pull string BESIDE it */}
          <div className="relative flex items-center justify-center z-10">
            {/* Lamp pole - Elegant Metallic */}
            <div 
              className="w-4 h-32 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #4a5360 0%, #6a7585 20%, #8a95a8 40%, #a8b3c5 50%, #8a95a8 60%, #6a7585 80%, #4a5360 100%)',
                boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.4), inset 3px 0 6px rgba(255,255,255,0.25), 3px 0 12px rgba(0,0,0,0.35), inset 0 0 20px rgba(255,255,255,0.05)',
              }}
            />
            
            {/* Pull string BESIDE the pole (offset to the left) */}
            <div className="absolute -left-4 top-1">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-600 shadow-inner" />
              
              {/* Draggable string - no ball, just string end */}
              <svg 
                className="absolute top-0 left-0"
                width="200" 
                height="200" 
                style={{ 
                  transform: 'translate(-100px, -100px)',
                  pointerEvents: 'none'
                }}
              >
                <line
                  x1="100"
                  y1="100"
                  x2={100 + pullPosition.x}
                  y2={100 + pullPosition.y + 48}
                  stroke={isDragging ? "#fbbf24" : "#9ca3af"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              
              {/* Invisible draggable area at string end */}
              <div
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                className="absolute cursor-grab active:cursor-grabbing"
                style={{
                  left: `${pullPosition.x}px`,
                  top: `${48 + pullPosition.y}px`,
                  transform: 'translate(-50%, -50%)',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                }}
              />
            </div>
          </div>

          {/* Base - Elegant & Substantial */}
          <div className="relative mt-3 z-10">
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-36 h-3 bg-black/60 blur-2xl rounded-full" />
            <div 
              className="w-32 h-9 rounded-full"
              style={{
                background: 'linear-gradient(180deg, #a8b3c0 0%, #8a95a8 20%, #6a7585 50%, #4a5360 80%, #3a4350 100%)',
                boxShadow: '0 10px 24px rgba(0,0,0,0.6), inset 0 4px 8px rgba(255,255,255,0.25), inset 0 -3px 6px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.1)',
              }}
            >
              <div 
                className="w-full h-4 rounded-full"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
                }}
              />
              {/* Base ring detail - Upper */}
              <div 
                className="absolute top-1.5 left-1/2 transform -translate-x-1/2 w-28 h-0.5 rounded-full opacity-30"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #fff 50%, transparent 100%)',
                }}
              />
              {/* Base ring detail - Lower */}
              <div 
                className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-28 h-1 rounded-full opacity-50"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #000 50%, transparent 100%)',
                }}
              />
              {/* Decorative grooves */}
              <div 
                className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-0.5 rounded-full opacity-25"
                style={{
                  background: 'linear-gradient(90deg, transparent 0%, #222 50%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Lamp;
