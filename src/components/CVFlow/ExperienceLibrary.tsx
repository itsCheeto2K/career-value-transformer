import React from 'react';
import { TransformedExperience } from '../../types';
import { Plus, Edit2, FileText, ArrowRight } from 'lucide-react';

interface ExperienceLibraryProps {
  experiences: TransformedExperience[];
  onAddNew: () => void;
  onEdit: (exp: TransformedExperience) => void;
  onViewCV: () => void;
}

export const ExperienceLibrary: React.FC<ExperienceLibraryProps> = ({
  experiences,
  onAddNew,
  onEdit,
  onViewCV,
}) => {
  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Thư viện trải nghiệm</h1>
        <p className="text-gray-500 text-xs mt-1">
          Tất cả trải nghiệm bạn đã chuyển hóa
        </p>
      </div>

      <div className="space-y-3">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="bg-gray-50/90 border border-gray-100 p-4 rounded-2xl hover:bg-white hover:border-blue-200 transition-all shadow-2xs group"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md bg-blue-100/70 text-blue-700">
                  {exp.category}
                </span>
                <h3 className="font-bold text-gray-900 text-base pt-1">{exp.title}</h3>
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                  {exp.transformedText}
                </p>
              </div>

              <button
                onClick={() => onEdit(exp)}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors shrink-0"
                aria-label="Sửa"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="pt-2 space-y-2.5">
        <button
          onClick={onAddNew}
          className="w-full py-3.5 bg-white border-2 border-blue-600 hover:bg-blue-50 text-blue-600 font-semibold rounded-2xl shadow-xs transition-all flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>+ Thêm trải nghiệm mới</span>
        </button>

        {experiences.length > 0 && (
          <button
            onClick={onViewCV}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Xem CV hoàn chỉnh</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
