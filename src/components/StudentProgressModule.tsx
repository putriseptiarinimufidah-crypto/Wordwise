import React from 'react';
import { StudentProfile } from '../types';
import { formatAgeGroupLabel } from '../utils/goalAnalyzer';
import { Award, Flame, Target, TrendingUp, Sparkles } from 'lucide-react';

interface StudentProgressModuleProps {
  student: StudentProfile;
}

export const StudentProgressModule: React.FC<StudentProgressModuleProps> = ({ student }) => {
  return (
    <div className="space-y-6">
      {/* Student Profile Overview Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 flex items-center justify-center text-3xl shadow-inner shrink-0">
            {student.avatar}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full">
                {formatAgeGroupLabel(student.ageGroup)}
              </span>
              <span className="text-xs font-semibold text-[#3C6E47] bg-[#EAF4E6] px-2.5 py-0.5 rounded-full">
                {student.focusProfile?.difficultyTier || 'intermediate'} tier
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500 font-medium">{student.grade}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 font-display mt-0.5">
              {student.name}'s Literacy Journey
            </h1>
            <p className="text-xs text-slate-500">{student.learningLevel}</p>
          </div>
        </div>

        {/* Quantitative Metrics Bar */}
        <div className="flex items-center gap-6 text-center">
          <div>
            <span className="text-2xl font-black text-indigo-700 font-display block">
              {student.xp}
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Total XP
            </span>
          </div>

          <div className="w-px h-8 bg-slate-200" />

          <div>
            <span className="text-2xl font-black text-amber-500 font-display block flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 fill-amber-500 text-amber-500" />
              <span>{student.streakDays}</span>
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Day Streak
            </span>
          </div>

          <div className="w-px h-8 bg-slate-200" />

          <div>
            <span className="text-2xl font-black text-emerald-600 font-display block">
              {student.stats.listeningComp}%
            </span>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Listening Acc
            </span>
          </div>
        </div>
      </div>

      {/* Learning Focus & Age Profile Summary */}
      <div className="bg-[#FFFDF8] rounded-3xl p-5 sm:p-6 border border-[#DCE6CE] shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#3B9B54]" />
            <h2 className="text-sm font-extrabold text-[#223026] font-display">
              Active Learning Focus: {student.focusProfile?.primaryFocus}
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#4C5C4E]">
            {formatAgeGroupLabel(student.ageGroup)} · {student.focusProfile?.difficultyTier} tier
          </span>
        </div>

        <p className="text-xs text-[#435344] leading-relaxed">
          {student.focusProfile?.sharedPatternSummary}
        </p>

        {student.customGoalNote && (
          <div className="px-3.5 py-2.5 rounded-2xl bg-[#F3F7EE] border border-[#E1EAD4] text-xs text-[#2D3C30]">
            <strong className="text-[#223026]">Learner Goal Note:</strong> “{student.customGoalNote}”
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {(student.focusProfile?.detectedFocusTags || []).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#DCE6CE] text-[11px] font-semibold text-[#2E5D39]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 2-Zone Detailed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Skill Competency Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900 font-display flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600" />
              <span>Multi-Dimensional Competency</span>
            </h3>
            <span className="text-xs text-slate-400">CEFR Diagnostics</span>
          </div>

          <div className="space-y-4 pt-1">
            <SkillBar
              label="Listening Comprehension"
              value={student.stats.listeningComp}
              color="bg-blue-600"
            />
            <SkillBar
              label="Reading Fluency (Audio-Synced)"
              value={student.stats.readingFluency}
              color="bg-teal-600"
            />
            <SkillBar
              label="Spelling Accuracy (In Clinic)"
              value={student.stats.spellingAccuracy}
              color="bg-amber-500"
            />
            <SkillBar
              label="Grammar & Sentence Construction"
              value={student.stats.grammarMastery}
              color="bg-indigo-600"
            />
            <SkillBar
              label="Writing Fluency & Expression"
              value={student.stats.writingFluency}
              color="bg-rose-500"
            />
            <SkillBar
              label="Self-Correction Independence"
              value={student.stats.independenceRate}
              color="bg-emerald-600"
            />
          </div>
        </div>

        {/* Recurring Error Radar & Actionable Interventions */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900 font-display flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-600" />
                <span>Personal Error Pattern Tracker</span>
              </h3>
              <span className="text-xs text-slate-400">Pattern Memory</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              The platform tracks how often you master words to avoid repeated stumbling
            </p>

            <div className="mt-4 space-y-2.5">
              {student.frequentSpellingErrors.map((err, i) => (
                <div
                  key={i}
                  className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-start justify-between text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 capitalize font-display">
                        {err.word}
                      </span>
                      <span className="text-rose-500 font-mono line-through text-[11px]">
                        (wrote: {err.studentWrote})
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] mt-1 font-medium">💡 {err.rule}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-md whitespace-nowrap">
                    Clinic Target
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 bg-teal-50 rounded-2xl border border-teal-200 text-xs text-teal-900 font-medium leading-relaxed">
            🌱 <strong>Growth Observation:</strong> {student.name.split(' ')[0]} has boosted reading fluency by{' '}
            <strong>+12%</strong> since beginning synchronized audio tracking!
          </div>
        </div>

      </div>

      {/* Gamification Achievements Grid */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-base font-extrabold text-slate-900 font-display mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <span>Unlocked Achievement Badges</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { title: 'Word Detective', icon: '🕵️', desc: 'Explored 25 IPA cards', unlocked: true },
            { title: 'Audio Explorer', icon: '🎧', desc: '5 synced listening passes', unlocked: true },
            { title: 'Spelling Hero', icon: '⚡', desc: 'Solved 10 letter tile tasks', unlocked: true },
            { title: 'Story Maker', icon: '🏗️', desc: 'Drafted 3 creative stories', unlocked: true },
            { title: 'Streak Champion', icon: '🔥', desc: '4-day learning streak', unlocked: true },
            { title: 'Grammar Master', icon: '⭐', desc: 'Mastered past tense verbs', unlocked: false },
          ].map((badge, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl text-center border flex flex-col items-center justify-between ${
                badge.unlocked
                  ? 'bg-amber-50/70 border-amber-200 text-slate-900'
                  : 'bg-slate-50 border-slate-100 opacity-40'
              }`}
            >
              <span className="text-3xl mb-1">{badge.icon}</span>
              <span className="text-xs font-extrabold font-display">{badge.title}</span>
              <span className="text-[10px] text-slate-500 mt-1">{badge.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function SkillBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
        <span>{label}</span>
        <span className="font-mono">{value}%</span>
      </div>
      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
