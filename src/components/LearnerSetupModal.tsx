import React, { useEffect, useMemo, useState } from 'react';
import {
  AgeGroup,
  LearningFocusProfile,
  LearningStylePreference,
  StudentProfile,
} from '../types';
import {
  AGE_GROUP_OPTIONS,
  LEARNING_STYLE_OPTIONS,
  MODULE_DISPLAY_META,
  analyzeGoalDeterministic,
  formatAgeGroupLabel,
  normalizeFocusProfileFromPayload,
} from '../utils/goalAnalyzer';
import { playSound } from '../utils/audio';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';

export interface LearnerSetupResult {
  mode: 'create' | 'edit';
  studentId?: string;
  name: string;
  age: number;
  ageGroup: AgeGroup;
  customGoalNote: string;
  learningStyle: LearningStylePreference;
  focusProfile: LearningFocusProfile;
}

interface LearnerSetupModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialStudent?: StudentProfile;
  existingStudents?: StudentProfile[];
  onClose: () => void;
  onSave: (result: LearnerSetupResult) => void;
  onQuickSwitchStudent?: (studentId: string) => void;
}

export const LearnerSetupModal: React.FC<LearnerSetupModalProps> = ({
  isOpen,
  mode,
  initialStudent,
  existingStudents = [],
  onClose,
  onSave,
  onQuickSwitchStudent,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('11-13');
  const [exactAge, setExactAge] = useState<string>('11');
  const [customGoalNote, setCustomGoalNote] = useState('');
  const [learningStyle, setLearningStyle] =
    useState<LearningStylePreference>('balanced');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [previewProfile, setPreviewProfile] =
    useState<LearningFocusProfile | null>(null);
  const [analysisNote, setAnalysisNote] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setValidationError(null);
    setAnalysisNote(null);

    if (mode === 'edit' && initialStudent) {
      setName(initialStudent.name);
      setAgeGroup(initialStudent.ageGroup);
      setExactAge(String(initialStudent.age || ''));
      setCustomGoalNote(initialStudent.customGoalNote || '');
      setLearningStyle(initialStudent.learningStyle || 'balanced');
      setPreviewProfile(initialStudent.focusProfile || null);
    } else {
      const defaultOpt = AGE_GROUP_OPTIONS[2]; // 11-13 default
      setName('');
      setAgeGroup(defaultOpt.id);
      setExactAge(String(defaultOpt.defaultAge));
      setCustomGoalNote('');
      setLearningStyle('balanced');
      setPreviewProfile(null);
    }
  }, [isOpen, mode, initialStudent]);

  const selectedAgeOption = useMemo(
    () =>
      AGE_GROUP_OPTIONS.find((opt) => opt.id === ageGroup) ||
      AGE_GROUP_OPTIONS[1],
    [ageGroup]
  );

  // Keep live rule-based preview updated whenever inputs change before AI run
  const effectivePreview = useMemo(() => {
    if (previewProfile) return previewProfile;
    if (!customGoalNote.trim()) {
      return analyzeGoalDeterministic(
        ageGroup,
        selectedAgeOption.quickExamples[0] || '',
        learningStyle
      );
    }
    return analyzeGoalDeterministic(ageGroup, customGoalNote, learningStyle);
  }, [previewProfile, ageGroup, customGoalNote, learningStyle, selectedAgeOption]);

  if (!isOpen) return null;

  const handleSelectAgeGroup = (nextGroup: AgeGroup) => {
    playSound('click');
    setAgeGroup(nextGroup);
    const opt = AGE_GROUP_OPTIONS.find((o) => o.id === nextGroup);
    if (opt && (mode === 'create' || !exactAge.trim())) {
      setExactAge(String(opt.defaultAge));
    }
    setPreviewProfile(null);
  };

  const runAiGoalAnalysis = async (): Promise<LearningFocusProfile> => {
    setIsAnalyzing(true);
    setAnalysisNote(null);
    const trimmedGoal = customGoalNote.trim();
    try {
      const response = await fetch('/api/ai/analyze-learner-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ageGroup,
          exactAge: Number(exactAge) || selectedAgeOption.defaultAge,
          customGoalNote: trimmedGoal,
          learningStyle,
        }),
      });
      if (!response.ok) {
        throw new Error('Analysis endpoint returned non-OK status');
      }
      const data = await response.json();
      const normalized = normalizeFocusProfileFromPayload(
        data,
        ageGroup,
        trimmedGoal,
        learningStyle
      );
      setPreviewProfile(normalized);
      if (normalized.analyzedBy === 'rules') {
        setAnalysisNote(
          'Smart goal rules mapped your focus plan (AI preview unavailable offline).'
        );
      }
      return normalized;
    } catch {
      const fallback = analyzeGoalDeterministic(
        ageGroup,
        trimmedGoal,
        learningStyle
      );
      setPreviewProfile(fallback);
      setAnalysisNote(
        'Smart goal rules mapped your focus plan (offline fallback active).'
      );
      return fallback;
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleNextFromStep1 = () => {
    if (!name.trim()) {
      setValidationError('Please enter the learner name to continue.');
      return;
    }
    setValidationError(null);
    playSound('click');
    setStep(2);
  };

  const handleNextFromStep2 = async () => {
    if (!customGoalNote.trim()) {
      setValidationError(
        'Please describe the main goal or pick one of the quick examples below.'
      );
      return;
    }
    setValidationError(null);
    playSound('click');
    setStep(3);
    await runAiGoalAnalysis();
  };

  const handleFinalSave = async () => {
    if (!name.trim() || !customGoalNote.trim()) {
      setValidationError('Learner name and main goal are required.');
      return;
    }
    setValidationError(null);
    const parsedAge = Number.parseInt(exactAge, 10);
    const finalAge =
      Number.isFinite(parsedAge) && parsedAge >= 2 && parsedAge <= 99
        ? parsedAge
        : selectedAgeOption.defaultAge;

    const finalProfile = previewProfile
      ? normalizeFocusProfileFromPayload(
          previewProfile,
          ageGroup,
          customGoalNote.trim(),
          learningStyle
        )
      : await runAiGoalAnalysis();

    playSound('success');
    onSave({
      mode,
      studentId: mode === 'edit' ? initialStudent?.id : undefined,
      name: name.trim(),
      age: finalAge,
      ageGroup,
      customGoalNote: customGoalNote.trim(),
      learningStyle,
      focusProfile: finalProfile,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B261E]/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="learner-setup-title"
    >
      <div className="w-full max-w-2xl bg-[#FFFDF8] rounded-[28px] border border-[#DCE6CE] shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-4 bg-[#F3F7EE] border-b border-[#E1EAD4] flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#3B9B54]">
              {mode === 'edit'
                ? 'Update Learner Age & Goal'
                : 'New Learner Setup'}
              {' · '}Step {step} of 3
            </div>
            <h2
              id="learner-setup-title"
              className="text-lg sm:text-xl font-bold text-[#223026] font-display mt-0.5"
            >
              {step === 1
                ? 'Age Band & Learner Identity'
                : step === 2
                ? 'Main Goal & Learner Description'
                : 'Learning Style & Focus Preview'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              onClose();
            }}
            aria-label="Close setup modal"
            className="w-9 h-9 rounded-xl bg-white border border-[#DCE6CE] text-[#566658] hover:text-[#223026] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress Strip */}
        <div className="px-6 pt-4 pb-1 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-[#3B9B54]' : 'bg-[#E3ECD7]'
              }`}
            />
          ))}
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {validationError && (
            <div className="px-4 py-2.5 rounded-xl bg-[#FFF0EE] border border-[#F5C2BA] text-xs font-semibold text-[#9C2F23]">
              {validationError}
            </div>
          )}

          {/* STEP 1: AGE BAND & IDENTITY */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#344236] mb-1.5">
                    Learner Name <span className="text-[#C84B31]">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="e.g., Nayyira, Dasher, Mia, Alex"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D4E0C5] text-sm font-medium text-[#223026] focus:outline-none focus:border-[#3B9B54]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#344236] mb-1.5">
                    Exact Age (optional)
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={99}
                    value={exactAge}
                    onChange={(e) => setExactAge(e.target.value)}
                    placeholder={String(selectedAgeOption.defaultAge)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D4E0C5] text-sm font-medium text-[#223026] focus:outline-none focus:border-[#3B9B54]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#344236] mb-2">
                  Select Age Cohort <span className="text-[#C84B31]">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AGE_GROUP_OPTIONS.map((opt) => {
                    const selected = ageGroup === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectAgeGroup(opt.id)}
                        className={`text-left px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-2 ${
                          selected
                            ? 'bg-[#EAF6E5] border-[#3B9B54] shadow-xs'
                            : 'bg-white border-[#E1EAD4] hover:border-[#BDD2A8]'
                        } ${opt.id === '18+' ? 'sm:col-span-2' : ''}`}
                      >
                        <div>
                          <div className="text-sm font-bold text-[#223026]">
                            {opt.label}
                          </div>
                          <div className="text-xs text-[#5E6E5F] mt-0.5">
                            {opt.subtitle}
                          </div>
                        </div>
                        {selected && (
                          <span className="w-5 h-5 rounded-full bg-[#3B9B54] text-white flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {mode === 'create' &&
                existingStudents.length > 0 &&
                onQuickSwitchStudent && (
                  <div className="pt-2 border-t border-[#E6EEDF]">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#6A796B] mb-2">
                      Or Switch to an Existing Learner
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {existingStudents.map((stu) => (
                        <button
                          key={stu.id}
                          type="button"
                          onClick={() => {
                            playSound('click');
                            onQuickSwitchStudent(stu.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#F3F7EE] hover:bg-[#E4EFE0] border border-[#DCE6CE] text-xs font-semibold text-[#243028] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>{stu.avatar}</span>
                          <span>{stu.name.split(' ')[0]}</span>
                          <span className="text-[#60705E]">
                            · {formatAgeGroupLabel(stu.ageGroup)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          )}

          {/* STEP 2: CUSTOM MAIN GOAL / DESCRIPTION */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="px-4 py-2.5 rounded-xl bg-[#F3F7EE] border border-[#DFE9D2] text-xs text-[#435344]">
                Setting up{' '}
                <strong className="text-[#223026]">{name.trim()}</strong> ·{' '}
                <strong>{formatAgeGroupLabel(ageGroup)}</strong> (
                {selectedAgeOption.subtitle}). Write your main goal in natural
                language — WordWise keeps every module available and tunes
                priority, hints, and reading matches to this goal.
              </div>

              <div>
                <label className="block text-xs font-bold text-[#344236] mb-1.5">
                  Main Goal or Learner Description{' '}
                  <span className="text-[#C84B31]">*</span>
                </label>
                <textarea
                  rows={4}
                  value={customGoalNote}
                  onChange={(e) => {
                    setCustomGoalNote(e.target.value);
                    setPreviewProfile(null);
                    setValidationError(null);
                  }}
                  placeholder={`Describe strengths, challenges, or goals (e.g., "${selectedAgeOption.quickExamples[0]}")`}
                  className="w-full px-3.5 py-3 rounded-2xl bg-white border border-[#D4E0C5] text-sm text-[#223026] leading-relaxed focus:outline-none focus:border-[#3B9B54] resize-y"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-[#4C5C4E] mb-2">
                  Quick-fill examples for {selectedAgeOption.label} (click to
                  use):
                </div>
                <div className="space-y-2">
                  {selectedAgeOption.quickExamples.map((example, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setCustomGoalNote(example);
                        setPreviewProfile(null);
                        setValidationError(null);
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#F7FAF3] hover:bg-[#EAF6E5] border border-[#E0EAD4] text-xs text-[#2D3C30] transition-colors cursor-pointer"
                    >
                      “{example}”
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: LEARNING STYLE (OPTIONAL) & AI FOCUS PREVIEW */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#344236]">
                    Learning Style Preference (Optional)
                  </label>
                  <span className="text-[11px] text-[#60705E]">
                    Defaults to balanced across all modules
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {LEARNING_STYLE_OPTIONS.map((opt) => {
                    const active = learningStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          playSound('click');
                          setLearningStyle(opt.id);
                          setPreviewProfile((prev) =>
                            prev
                              ? normalizeFocusProfileFromPayload(
                                  prev,
                                  ageGroup,
                                  customGoalNote,
                                  opt.id
                                )
                              : null
                          );
                        }}
                        className={`text-left px-3.5 py-3 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EAF6E5] border-[#3B9B54]'
                            : 'bg-white border-[#E1EAD4] hover:border-[#BDD2A8]'
                        }`}
                      >
                        <div className="text-xs font-bold text-[#223026]">
                          {opt.label}
                        </div>
                        <div className="text-[11px] text-[#5F6F60] mt-0.5 leading-snug">
                          {opt.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focus Profile Preview Card */}
              <div className="rounded-2xl bg-[#F3F7EE] border border-[#DCE6CE] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#3B9B54]" />
                    <span className="text-xs font-bold uppercase tracking-wide text-[#2F6E3F]">
                      Adaptive Learning Focus Plan
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      void runAiGoalAnalysis();
                    }}
                    disabled={isAnalyzing}
                    className="px-3 py-1 rounded-lg bg-white hover:bg-[#EAF4E6] border border-[#D4E2C6] text-[11px] font-bold text-[#2D5E38] flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Analyzing Goal...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        <span>Re-analyze with AI</span>
                      </>
                    )}
                  </button>
                </div>

                {analysisNote && (
                  <p className="text-[11px] text-[#5C6D5D]">{analysisNote}</p>
                )}

                <div className="bg-white rounded-xl p-3.5 border border-[#E2EAD6] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-[#223026]">
                      {effectivePreview.primaryFocus}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#EAF6E5] text-[#2B6E3C] text-[11px] font-bold uppercase">
                      {effectivePreview.difficultyTier} tier
                    </span>
                  </div>

                  <p className="text-xs text-[#4E5F50] leading-relaxed">
                    {effectivePreview.sharedPatternSummary}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {effectivePreview.detectedFocusTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-[#F4F8EF] border border-[#DCE6CE] text-[11px] font-semibold text-[#334636]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#ECF2E4]">
                    <div className="text-[11px] font-bold text-[#60705E] mb-1.5">
                      Top Recommended Modules (All 9 stay unlocked):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {effectivePreview.recommendedModuleOrder
                        .slice(0, 4)
                        .map((modId, index) => (
                          <span
                            key={modId}
                            className="px-2.5 py-1 rounded-lg bg-[#FFFDF8] border border-[#E2EAD6] text-[11px] font-semibold text-[#243028]"
                          >
                            {index + 1}. {MODULE_DISPLAY_META[modId].title}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F7FAF3] border-t border-[#E1EAD4] flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setValidationError(null);
                setStep((s) => (s === 3 ? 2 : 1));
              }}
              className="px-4 py-2 rounded-xl bg-white border border-[#D4E0C5] text-xs font-bold text-[#3D4D3F] hover:text-[#223026] flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSound('click');
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-white border border-[#D4E0C5] text-xs font-bold text-[#5C6C5E] hover:text-[#223026] cursor-pointer whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={handleNextFromStep1}
              className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Next: Set Main Goal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {step === 2 && (
            <button
              type="button"
              onClick={() => void handleNextFromStep2()}
              className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Analyze Goal & Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {step === 3 && (
            <button
              type="button"
              onClick={() => void handleFinalSave()}
              disabled={isAnalyzing}
              className="px-5 py-2.5 rounded-xl bg-[#3B9B54] hover:bg-[#318547] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>
                {mode === 'edit' ? 'Save Focus Profile' : 'Create & Start Learning'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
