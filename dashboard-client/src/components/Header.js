import React, { useState, useEffect } from 'react';

function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">مرحباً بك! 👋</h2>
          <p className="text-sm text-gray-500">إليك نظرة عامة على نظامك</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-left">
            <p className="text-sm text-gray-500">الوقت الحالي</p>
            <p className="font-semibold text-gray-800">
              {currentTime.toLocaleTimeString('ar-EG')}
            </p>
          </div>
          
          <div className="relative">
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <span className="text-2xl">🔔</span>
              <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

