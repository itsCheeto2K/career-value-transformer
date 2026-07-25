import React, { useState } from 'react';
import { 
  UserProfile, 
  TransformedExperience, 
  SkillItem, 
  SkillRoadmapWeek,
  AppTab,
  CVFlowStep,
  SkillsFlowStep,
  JournalFlowStep
} from './types';
import { 
  initialUserProfile, 
  initialExperiences, 
  initialSkills, 
  initialRoadmap, 
  defaultMockQuestions 
} from './data/mockData';

import { PhoneFrame } from './components/PhoneFrame';
import { HomeDashboard } from './components/HomeDashboard';
import { OnboardingFlow } from './components/OnboardingFlow';

import { ExperienceLibrary } from './components/CVFlow/ExperienceLibrary';
import { STARTransformer } from './components/CVFlow/STARTransformer';
import { CVPreviewModal } from './components/CVFlow/CVPreviewModal';
import { ExportShareModal } from './components/CVFlow/ExportShareModal';

import { SkillsEmptyState } from './components/SkillsFlow/SkillsEmptyState';
import { SkillsMatchingLoading } from './components/SkillsFlow/SkillsMatchingLoading';
import { SkillsComparison } from './components/SkillsFlow/SkillsComparison';
import { SkillDetailCard } from './components/SkillsFlow/SkillDetailCard';
import { RoadmapConfirmation } from './components/SkillsFlow/RoadmapConfirmation';

import { JournalHome } from './components/JournalFlow/JournalHome';
import { AddJournalModal } from './components/JournalFlow/AddJournalModal';
import { StreakAckScreen } from './components/JournalFlow/StreakAckScreen';
import { MockInterviewIntro } from './components/JournalFlow/MockInterviewIntro';
import { MockInterviewSession } from './components/JournalFlow/MockInterviewSession';
import { MockInterviewFeedback } from './components/JournalFlow/MockInterviewFeedback';
import { SessionSummaryScreen } from './components/JournalFlow/SessionSummaryScreen';

import { PresentationDeck } from './components/PresentationDeck';
import { DesignThinkingPoster } from './components/DesignThinkingPoster';
import { Smartphone, BookOpen, RotateCcw, Sparkles, Layout } from 'lucide-react';

export default function App() {
  // Main view toggle: Phone App simulation vs Pitch Deck document vs A1 Poster Board
  const [viewMode, setViewMode] = useState<'phone' | 'presentation' | 'poster'>('phone');

  // App Data State
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [experiences, setExperiences] = useState<TransformedExperience[]>(initialExperiences);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [roadmap, setRoadmap] = useState<SkillRoadmapWeek[]>(initialRoadmap);
  const [streakDays, setStreakDays] = useState<number>(3);

  // Active Tab & Subflow Navigation States
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [cvStep, setCvStep] = useState<CVFlowStep>('library');
  const [skillsStep, setSkillsStep] = useState<SkillsFlowStep>('match_results');
  const [journalStep, setJournalStep] = useState<JournalFlowStep>('home');

  // Active item selections
  const [editingExperience, setEditingExperience] = useState<TransformedExperience | null>(null);
  const [selectedMissingSkill, setSelectedMissingSkill] = useState<SkillItem | null>(skills[3] || null);

  // Mock interview state
  const [mockQuestionIdx, setMockQuestionIdx] = useState(0);
  const [currentMockQuestion, setCurrentMockQuestion] = useState(defaultMockQuestions[0].question);
  const [lastUserAnswer, setLastUserAnswer] = useState('');
  const [lastFeedback, setLastFeedback] = useState('✓ Khớp với CV — chi tiết cụ thể, đáng tin');
  const [isEvaluatingMock, setIsEvaluatingMock] = useState(false);

  // Reset demo data helper
  const handleResetDemo = () => {
    setUserProfile(initialUserProfile);
    setExperiences(initialExperiences);
    setSkills(initialSkills);
    setRoadmap(initialRoadmap);
    setStreakDays(3);
    setActiveTab('home');
    setCvStep('library');
    setSkillsStep('match_results');
    setJournalStep('home');
  };

  // Helper for Back button inside PhoneFrame
  const handlePhoneBack = () => {
    if (!userProfile.isOnboarded) return;

    if (activeTab === 'cv') {
      if (cvStep !== 'library') {
        setCvStep('library');
        setEditingExperience(null);
      } else {
        setActiveTab('home');
      }
    } else if (activeTab === 'skills') {
      if (skillsStep === 'skill_detail' || skillsStep === 'confirm_roadmap') {
        setSkillsStep('match_results');
      } else if (skillsStep === 'analyzing') {
        setSkillsStep('empty');
      } else {
        setActiveTab('home');
      }
    } else if (activeTab === 'journal') {
      if (['add_entry', 'streak_ack', 'mock_intro', 'mock_question', 'mock_feedback', 'session_summary'].includes(journalStep)) {
        setJournalStep('home');
      } else {
        setActiveTab('home');
      }
    }
  };

  // Helper to determine step indicator text for top bar
  const getStepIndicator = () => {
    if (!userProfile.isOnboarded) return undefined;

    if (activeTab === 'cv') {
      if (cvStep === 'select_type') return 'Bước 1/4';
      if (cvStep === 'describe') return 'Bước 2/4';
      if (cvStep === 'star_questions') return 'Bước 3/4';
      if (cvStep === 'before_after') return 'Bước 4/4';
    } else if (activeTab === 'skills') {
      if (skillsStep === 'analyzing') return 'Đang đối chiếu';
      if (skillsStep === 'match_results') return 'Bước 2/4';
      if (skillsStep === 'skill_detail') return 'Bước 3/4';
      if (skillsStep === 'confirm_roadmap') return 'Bước 4/4';
    } else if (activeTab === 'journal') {
      if (journalStep === 'add_entry') return 'Bước 1/2';
      if (journalStep === 'mock_question') return `Bước ${mockQuestionIdx + 1}/3`;
      if (journalStep === 'mock_feedback') return `Bước ${mockQuestionIdx + 1}/3`;
      if (journalStep === 'session_summary') return 'Bước 3/3';
    }
    return undefined;
  };

  // Handle saving a new or edited experience
  const handleSaveExperience = (exp: TransformedExperience) => {
    setExperiences((prev) => {
      const idx = prev.findIndex((e) => e.id === exp.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = exp;
        return copy;
      }
      return [exp, ...prev];
    });
    setCvStep('library');
    setEditingExperience(null);
  };

  // Handle Mock Answer submission with AI API call
  const handleSubmitMockAnswer = async (answerText: string) => {
    setIsEvaluatingMock(true);
    setLastUserAnswer(answerText);
    try {
      const res = await fetch('/api/ai/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentMockQuestion,
          userAnswer: answerText,
          experienceContext: experiences
        })
      });
      const data = await res.json();
      setLastFeedback(data.feedback || '✓ Khớp với CV — chi tiết cụ thể, đáng tin');
    } catch {
      setLastFeedback('✓ Khớp với CV — chi tiết cụ thể, đáng tin');
    } finally {
      setIsEvaluatingMock(false);
      setJournalStep('mock_feedback');
    }
  };

  // Handle next question in Mock Interview
  const handleNextMockQuestion = () => {
    if (mockQuestionIdx < defaultMockQuestions.length - 1) {
      const nextIdx = mockQuestionIdx + 1;
      setMockQuestionIdx(nextIdx);
      setCurrentMockQuestion(defaultMockQuestions[nextIdx].question);
      setJournalStep('mock_question');
    } else {
      // Finished all mock questions -> increase confidence score to 4.4
      setUserProfile((prev) => ({
        ...prev,
        confidenceScore: Math.min(5, Number((prev.confidenceScore + 0.5).toFixed(1)))
      }));
      setJournalStep('session_summary');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Main Navigation Bar */}
      <header className="bg-slate-950 border-b border-slate-800 px-4 py-3 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md">
              C
            </div>
            <div>
              <h1 className="font-bold text-slate-100 text-base leading-snug tracking-tight">
                Career Value Transformer
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">
                Đồ án Môn Design Thinking · Nhóm Đề tài 2
              </p>
            </div>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2 bg-slate-900 p-1 rounded-2xl border border-slate-800">
            <button
              onClick={() => setViewMode('phone')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                viewMode === 'phone'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>📱 Mô phỏng Mobile</span>
            </button>

            <button
              onClick={() => setViewMode('poster')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                viewMode === 'poster'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span>🖼️ Bảng Thiết Kế A1</span>
            </button>

            <button
              onClick={() => setViewMode('presentation')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                viewMode === 'presentation'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>📋 Pitching & Script</span>
            </button>
          </div>

          {/* Reset Demo Button */}
          <button
            onClick={handleResetDemo}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center space-x-1 px-2.5 py-1 rounded-lg border border-slate-800 hover:bg-slate-800/60 transition-colors"
            title="Khôi phục dữ liệu mẫu ban đầu"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        </div>
      </header>

      {/* Body Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-2 sm:p-4 lg:p-6 flex flex-col items-center justify-center">
        {viewMode === 'poster' ? (
          <div className="w-full">
            <DesignThinkingPoster onOpenAppDemo={() => setViewMode('phone')} />
          </div>
        ) : viewMode === 'presentation' ? (
          <div className="w-full">
            <PresentationDeck />
          </div>
        ) : (
          <div className="w-full py-2 flex flex-col items-center">
            {/* Quick Context Bar for Evaluator */}
            <div className="mb-4 text-center text-xs text-slate-400 max-w-md bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/60 flex items-center justify-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Chạm và tương tác trực tiếp trên giao diện iPhone mô phỏng bên dưới</span>
            </div>

            <PhoneFrame
              activeTab={activeTab}
              onTabChange={(tab) => {
                setActiveTab(tab);
                if (tab === 'cv') setCvStep('library');
                if (tab === 'skills') setSkillsStep('match_results');
                if (tab === 'journal') setJournalStep('home');
              }}
              showNav={userProfile.isOnboarded}
              stepIndicator={getStepIndicator()}
              onBack={handlePhoneBack}
            >
              {!userProfile.isOnboarded ? (
                <OnboardingFlow
                  userProfile={userProfile}
                  onComplete={(updated) => {
                    setUserProfile((prev) => ({ ...prev, ...updated }));
                    setActiveTab('home');
                  }}
                />
              ) : (
                <>
                  {/* TAB 1: HOME DASHBOARD */}
                  {activeTab === 'home' && (
                    <HomeDashboard
                      userProfile={userProfile}
                      experiences={experiences}
                      skills={skills}
                      streakDays={streakDays}
                      onNavigateTab={(tab) => {
                        setActiveTab(tab);
                        if (tab === 'cv') setCvStep('library');
                        if (tab === 'skills') setSkillsStep('match_results');
                        if (tab === 'journal') setJournalStep('home');
                      }}
                    />
                  )}

                  {/* TAB 2: HỒ SƠ CV (TRANSFORM) */}
                  {activeTab === 'cv' && (
                    <>
                      {cvStep === 'library' && (
                        <ExperienceLibrary
                          experiences={experiences}
                          onAddNew={() => {
                            setEditingExperience(null);
                            setCvStep('select_type');
                          }}
                          onEdit={(exp) => {
                            setEditingExperience(exp);
                            setCvStep('before_after');
                          }}
                          onViewCV={() => setCvStep('preview')}
                        />
                      )}

                      {(['select_type', 'describe', 'star_questions', 'before_after'].includes(cvStep)) && (
                        <STARTransformer
                          initialExperience={editingExperience}
                          onSave={handleSaveExperience}
                          onCancel={() => setCvStep('library')}
                        />
                      )}

                      {cvStep === 'preview' && (
                        <CVPreviewModal
                          userProfile={userProfile}
                          experiences={experiences}
                          onExport={() => setCvStep('export_share')}
                          onBack={() => setCvStep('library')}
                        />
                      )}

                      {(cvStep === 'export_share' || cvStep === 'export_success') && (
                        <ExportShareModal
                          onDone={() => setCvStep('preview')}
                          onGoHome={() => setActiveTab('home')}
                        />
                      )}
                    </>
                  )}

                  {/* TAB 3: KỸ NĂNG (MAPPER) */}
                  {activeTab === 'skills' && (
                    <>
                      {skillsStep === 'empty' && (
                        <SkillsEmptyState
                          onStartMatching={() => setSkillsStep('analyzing')}
                        />
                      )}

                      {skillsStep === 'analyzing' && (
                        <SkillsMatchingLoading
                          onComplete={() => setSkillsStep('match_results')}
                        />
                      )}

                      {skillsStep === 'match_results' && (
                        <SkillsComparison
                          skills={skills}
                          targetRole={userProfile.targetRole}
                          onViewMissingSkill={(skill) => {
                            setSelectedMissingSkill(skill);
                            setSkillsStep('skill_detail');
                          }}
                          onConfirmRoadmap={() => setSkillsStep('confirm_roadmap')}
                        />
                      )}

                      {skillsStep === 'skill_detail' && selectedMissingSkill && (
                        <SkillDetailCard
                          skill={selectedMissingSkill}
                          onNext={() => setSkillsStep('confirm_roadmap')}
                          onConfirmRoadmap={() => setSkillsStep('confirm_roadmap')}
                        />
                      )}

                      {skillsStep === 'confirm_roadmap' && (
                        <RoadmapConfirmation
                          onStartJournal={() => {
                            setActiveTab('journal');
                            setJournalStep('home');
                          }}
                        />
                      )}
                    </>
                  )}

                  {/* TAB 4: NHẬT KÝ (JOURNAL & MOCK INTERVIEW) */}
                  {activeTab === 'journal' && (
                    <>
                      {journalStep === 'home' && (
                        <JournalHome
                          roadmap={roadmap}
                          streakDays={streakDays}
                          onAddJournal={() => setJournalStep('add_entry')}
                          onStartMockInterview={() => setJournalStep('mock_intro')}
                        />
                      )}

                      {journalStep === 'add_entry' && (
                        <AddJournalModal
                          onSave={(newEntry) => {
                            setStreakDays((s) => s + 1);
                            setJournalStep('streak_ack');
                          }}
                          onCancel={() => setJournalStep('home')}
                        />
                      )}

                      {journalStep === 'streak_ack' && (
                        <StreakAckScreen
                          streakDays={streakDays}
                          onContinue={() => setJournalStep('home')}
                        />
                      )}

                      {journalStep === 'mock_intro' && (
                        <MockInterviewIntro
                          onStart={() => {
                            setMockQuestionIdx(0);
                            setCurrentMockQuestion(defaultMockQuestions[0].question);
                            setJournalStep('mock_question');
                          }}
                        />
                      )}

                      {journalStep === 'mock_question' && (
                        <MockInterviewSession
                          questionIndex={mockQuestionIdx}
                          totalQuestions={defaultMockQuestions.length}
                          questionText={currentMockQuestion}
                          onSubmitAnswer={handleSubmitMockAnswer}
                          isEvaluating={isEvaluatingMock}
                        />
                      )}

                      {journalStep === 'mock_feedback' && (
                        <MockInterviewFeedback
                          questionText={currentMockQuestion}
                          userAnswer={lastUserAnswer}
                          feedbackText={lastFeedback}
                          onNextQuestion={handleNextMockQuestion}
                          isLastQuestion={mockQuestionIdx >= defaultMockQuestions.length - 1}
                        />
                      )}

                      {journalStep === 'session_summary' && (
                        <SessionSummaryScreen
                          confidenceScore={userProfile.confidenceScore}
                          initialScore={userProfile.initialScore}
                          onFinish={() => {
                            setActiveTab('home');
                            setJournalStep('home');
                          }}
                        />
                      )}
                    </>
                  )}
                </>
              )}
            </PhoneFrame>
          </div>
        )}
      </main>
    </div>
  );
}
