import React, { useState } from 'react';
import { UserProfile, MajorType, RoleType, OnboardingStep } from '../types';
import { Check, MapPin } from 'lucide-react';

interface OnboardingFlowProps {
  userProfile: UserProfile;
  onComplete: (updatedProfile: Partial<UserProfile>) => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  userProfile,
  onComplete
}) => {
  const [step, setStep] = useState<OnboardingStep>('major');
  const [selectedMajor, setSelectedMajor] = useState<MajorType>(userProfile.major || 'Marketing');
  const [selectedRole, setSelectedRole] = useState<RoleType>(userProfile.targetRole || 'Marketing Executive');

  const majors: MajorType[] = ['Marketing', 'Tài chính', 'Kinh doanh QT', 'Kế toán', 'Khác'];
  const roles: RoleType[] = ['Marketing Executive', 'Business Analyst', 'Sales Executive', 'Chưa chắc, để sau'];

  const handleNextStep = () => {
    if (step === 'major') {
      setStep('role');
    } else if (step === 'role') {
      setStep('complete');
    } else {
      onComplete({
        major: selectedMajor,
        targetRole: selectedRole,
        isOnboarded: true
      });
    }
  };

  return (
    <div className="flex flex-col h-full justify-between py-2">
      {step === 'major' && (
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">Bạn học ngành gì?</h1>
            <p className="text-gray-500 text-sm mt-1.5">
              Giúp app cá nhân hóa gợi ý phù hợp với bạn
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {majors.map((m) => {
              const isSelected = selectedMajor === m;
              return (
                <button
                  key={m}
                  onClick={() => setSelectedMajor(m)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm scale-102'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center items-center space-x-1.5 pt-12">
            <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      )}

      {step === 'role' && (
        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">Vị trí bạn muốn nhắm tới?</h1>
            <p className="text-gray-500 text-sm mt-1.5">
              App sẽ dùng thông tin này cho cả 3 tính năng
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {roles.map((r) => {
              const isSelected = selectedRole === r;
              return (
                <div
                  key={r}
                  onClick={() => setSelectedRole(r)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3.5 ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-500 shadow-sm'
                      : 'bg-gray-50/80 border-gray-100 hover:bg-gray-100'
                  }`}
                >
                  <div className="p-2 bg-red-100 rounded-full text-red-500 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 fill-red-500 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-base">{r}</h3>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center items-center space-x-1.5 pt-4">
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      )}

      {step === 'complete' && (
        <div className="flex flex-col items-center justify-center text-center py-8 space-y-5">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">Tất cả đã sẵn sàng!</h1>
            <p className="text-gray-500 text-sm">
              {userProfile.name || 'Minh Thư'} · {selectedMajor} · Mục tiêu: {selectedRole}
            </p>
          </div>

          <div className="flex justify-center items-center space-x-1.5 pt-6">
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="pt-6">
        <button
          onClick={handleNextStep}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-2xl shadow-md transition-all text-center"
        >
          {step === 'complete' ? 'Vào trang chủ' : 'Tiếp tục'}
        </button>
      </div>
    </div>
  );
};
