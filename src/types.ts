export type MajorType = 'Marketing' | 'Tài chính' | 'Kinh doanh QT' | 'Kế toán' | 'Khác';

export type RoleType = 'Marketing Executive' | 'Business Analyst' | 'Sales Executive' | 'Chưa chắc, để sau';

export interface UserProfile {
  name: string;
  major: MajorType;
  targetRole: RoleType;
  confidenceScore: number; // e.g. 4.4 out of 5
  initialScore: number;    // e.g. 2.6 out of 5
  isOnboarded: boolean;
}

export type ExperienceCategory = 'Dự án học tập' | 'CLB / Ngoại khóa' | 'Làm thêm' | 'Khác';

export interface STARData {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface TransformedExperience {
  id: string;
  title: string;
  category: ExperienceCategory;
  rawDescription: string;
  star: STARData;
  transformedText: string; // The "After" STAR text
  skillsExtracted: string[];
  createdAt: string;
}

export type SkillStatus = 'Đã có' | 'Còn thiếu';

export interface SkillItem {
  id: string;
  name: string;
  status: SkillStatus;
  jdMatchPercentage?: number; // e.g. 90%
  description?: string;
  freeCourse?: {
    title: string;
    duration: string;
  };
  practiceTask?: string;
}

export interface SkillRoadmapWeek {
  weekNumber: number;
  skillName: string;
  status: 'Xong' | '60%' | 'Chưa';
  progressPercentage: number;
}

export interface JournalEntry {
  id: string;
  date: string; // e.g., "Hôm nay", "24/07"
  skillName: string;
  notes: string;
  category: 'Xem video' | 'Bài tập' | 'Đọc tài liệu';
}

export interface MockQuestion {
  id: string;
  question: string;
  contextSkill: string;
}

export interface MockAnswer {
  questionId: string;
  questionText: string;
  userAnswer: string;
  aiFeedback: string;
  isMatch: boolean;
  scoreBoost: number;
}

export type AppTab = 'home' | 'cv' | 'skills' | 'journal';

export type OnboardingStep = 'major' | 'role' | 'complete';

export type CVFlowStep = 
  | 'library' 
  | 'select_type' 
  | 'describe' 
  | 'star_questions' 
  | 'before_after' 
  | 'preview' 
  | 'export_share' 
  | 'export_success';

export type SkillsFlowStep = 
  | 'empty' 
  | 'select_role' 
  | 'analyzing' 
  | 'match_results' 
  | 'skill_detail' 
  | 'confirm_roadmap';

export type JournalFlowStep = 
  | 'home' 
  | 'add_entry' 
  | 'streak_ack' 
  | 'mock_intro' 
  | 'mock_question' 
  | 'mock_feedback' 
  | 'session_summary';
