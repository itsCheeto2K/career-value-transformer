import React from 'react';
import { AppTab } from '../types';
import { Home, FileText, Target, Edit3, ArrowLeft } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  showNav?: boolean;
  stepTitle?: string;
  stepSubtitle?: string;
  stepIndicator?: string; // e.g., "Bước 1/4"
  onBack?: () => void;
  timeString?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  activeTab,
  onTabChange,
  showNav = true,
  stepIndicator,
  onBack,
  timeString = '9:41'
}) => {
  return (
    <div className="relative mx-auto w-full max-w-[390px] h-[812px] bg-white rounded-[48px] shadow-2xl border-[12px] border-gray-900 flex flex-col overflow-hidden select-none font-sans transition-all duration-300">
      
      {/* Top iOS Status Bar */}
      <div className="bg-white pt-3 px-6 pb-2 flex justify-between items-center z-20 shrink-0">
        <span className="text-sm font-semibold text-gray-900 tracking-tight">{timeString}</span>
        
        {/* Dynamic Island / Notch */}
        <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-900 mr-2 border border-gray-800"></div>
        </div>

        {/* Status Icons */}
        <div className="flex items-center space-x-1">
          <div className="flex space-x-0.5 items-end h-3">
            <div className="w-0.5 h-1.5 bg-gray-900 rounded-xs"></div>
            <div className="w-0.5 h-2 bg-gray-900 rounded-xs"></div>
            <div className="w-0.5 h-2.5 bg-gray-900 rounded-xs"></div>
            <div className="w-0.5 h-3 bg-gray-900 rounded-xs"></div>
          </div>
          <div className="text-xs font-bold text-gray-900 ml-1">••••</div>
        </div>
      </div>

      {/* Header Bar with Back Button & Step Breadcrumb if active */}
      {(onBack || stepIndicator) && (
        <div className="px-5 pt-1 pb-2 bg-white border-b border-gray-100 flex items-center justify-between z-10 shrink-0">
          {onBack ? (
            <button 
              onClick={onBack}
              className="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 text-gray-700 transition-colors"
              aria-label="Quay lại"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-6"></div>
          )}

          {stepIndicator && (
            <div className="flex flex-col items-center">
              {/* Step indicator visual bars */}
              <div className="flex items-center space-x-1.5 mb-1">
                {['1/4', '2/4', '3/4', '4/4', '1/3', '2/3', '3/3', '1/2', '2/2'].includes(stepIndicator) && (
                  <div className="flex space-x-1">
                    <div className={`h-1.5 rounded-full ${stepIndicator.startsWith('1') ? 'w-8 bg-blue-600' : 'w-3 bg-gray-200'}`}></div>
                    <div className={`h-1.5 rounded-full ${stepIndicator.startsWith('2') ? 'w-8 bg-blue-600' : 'w-3 bg-gray-200'}`}></div>
                    <div className={`h-1.5 rounded-full ${stepIndicator.startsWith('3') ? 'w-8 bg-blue-600' : 'w-3 bg-gray-200'}`}></div>
                    {(stepIndicator.endsWith('4')) && (
                      <div className={`h-1.5 rounded-full ${stepIndicator.startsWith('4') ? 'w-8 bg-blue-600' : 'w-3 bg-gray-200'}`}></div>
                    )}
                  </div>
                )}
              </div>
              <span className="text-xs font-medium text-gray-500">{stepIndicator}</span>
            </div>
          )}

          <div className="w-6"></div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-5 py-4 bg-gray-50/50 scrollbar-none">
        {children}
      </div>

      {/* Bottom Navigation Bar */}
      {showNav && (
        <div className="bg-white border-t border-gray-100 px-3 py-2 flex justify-around items-center z-20 shrink-0 shadow-lg">
          <button
            onClick={() => onTabChange('home')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'home' ? 'text-blue-600 font-semibold scale-105' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[11px] mt-1">Trang chủ</span>
          </button>

          <button
            onClick={() => onTabChange('cv')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'cv' ? 'text-blue-600 font-semibold scale-105' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span className="text-[11px] mt-1">Hồ sơ CV</span>
          </button>

          <button
            onClick={() => onTabChange('skills')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'skills' ? 'text-blue-600 font-semibold scale-105' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Target className="w-5 h-5" />
            <span className="text-[11px] mt-1">Kỹ năng</span>
          </button>

          <button
            onClick={() => onTabChange('journal')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'journal' ? 'text-blue-600 font-semibold scale-105' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Edit3 className="w-5 h-5" />
            <span className="text-[11px] mt-1">Nhật ký</span>
          </button>
        </div>
      )}

      {/* Home Indicator Bar */}
      <div className="bg-white pb-1.5 flex justify-center shrink-0">
        <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};
