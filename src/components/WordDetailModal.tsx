import React, { useState } from 'react';
import { SyncedWord, WordBankEntry, EnglishAccent } from '../types';
import { speakWordWithAccent, speakSentenceWithAccent, speakDialogueWithHumanVoice, stopSpeech, playSound, getGlobalAccent } from '../utils/audio';
import { Volume2, BookmarkPlus, X, HelpCircle, Check, Globe2, MessageCircle, PenTool } from 'lucide-react';

interface WordDetailModalProps {
  wordData: SyncedWord | WordBankEntry;
  onClose: () => void;
  onAddToWordBank: (word: SyncedWord | WordBankEntry) => void;
  isAlreadySaved?: boolean;
}

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  wordData,
  onClose,
  onAddToWordBank,
  isAlreadySaved = false,
}) => {
  const cleanWord = (('text' in wordData ? wordData.text : wordData.word) || '').replace(/[.,!?;:]/g, '');
  const ipaUS = wordData.ipaUS || wordData.ipa || '/wɜːrd/';
  const ipaUK = wordData.ipaUK || '/wɜːd/';
  const meaning = wordData.meaning || 'A high-frequency vocabulary word with rich educational value.';
  const pos = wordData.pos || 'vocabulary';
  const example = wordData.example || `Nayyira noticed the word "${cleanWord}" during our reading time.`;
  const commonMistake = ('commonMistake' in wordData ? wordData.commonMistake : (wordData as any).errorNote) || null;
  const usVsUkNote = wordData.usVsUkNote || null;
  const writingTip = 'writingTip' in wordData ? wordData.writingTip : undefined;
  const dialogue = 'dialogue' in wordData ? wordData.dialogue : undefined;

  const [playingAccent, setPlayingAccent] = useState<'US' | 'UK' | 'sentence' | 'dialogue' | null>(null);
  const [activeDialogueLineIdx, setActiveDialogueLineIdx] = useState<number | null>(null);
  const [engineBadge, setEngineBadge] = useState<string | null>(null);

  const handlePronounce = (accent: EnglishAccent, slow: boolean = false) => {
    setActiveDialogueLineIdx(null);
    setPlayingAccent(accent);
    speakWordWithAccent(
      cleanWord,
      accent,
      slow,
      () => setPlayingAccent((prev) => (prev === accent ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setEngineBadge(engine === 'api' ? 'Studio Human Voice (Live)' : 'Studio Human Voice (Cached)');
        }
      },
      (voiceName) => setEngineBadge(`Natural SpeechSynthesis · ${voiceName}`)
    );
  };

  const handlePronounceSentence = () => {
    const accent = getGlobalAccent();
    setActiveDialogueLineIdx(null);
    setPlayingAccent('sentence');
    speakSentenceWithAccent(
      example,
      accent,
      () => setPlayingAccent((prev) => (prev === 'sentence' ? null : prev)),
      (engine) => {
        if (engine !== 'browser') {
          setEngineBadge(engine === 'api' ? 'Studio Human Voice (Live)' : 'Studio Human Voice (Cached)');
        }
      },
      (voiceName) => setEngineBadge(`Natural SpeechSynthesis · ${voiceName}`)
    );
  };

  const handlePronounceDialogue = () => {
    if (!dialogue || dialogue.length === 0) return;
    const accent = getGlobalAccent();
    setPlayingAccent('dialogue');
    setActiveDialogueLineIdx(0);
    void speakDialogueWithHumanVoice(
      dialogue,
      accent,
      (idx) => setActiveDialogueLineIdx(idx),
      () => {
        setPlayingAccent((prev) => (prev === 'dialogue' ? null : prev));
        setActiveDialogueLineIdx(null);
      },
      (engine) => {
        if (engine !== 'browser') {
          setEngineBadge(engine === 'api' ? 'Studio 2-Speaker Dialogue (Live)' : 'Studio 2-Speaker Dialogue (Cached)');
        }
      },
      (voiceName) => setEngineBadge(`Natural 2-Voice Dialogue · ${voiceName}`)
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full capitalize">
                {pos}
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs font-mono font-bold text-blue-700">🇺🇸 {ipaUS}</span>
              <span className="text-xs text-slate-300">|</span>
              <span className="text-xs font-mono font-bold text-purple-700">🇬🇧 {ipaUK}</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1 capitalize font-display">
              {cleanWord}
            </h2>
          </div>

          <button
            onClick={() => {
              playSound('click');
              stopSpeech();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close word card"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DUAL ACCENT AUDIO COMPARISON SECTION (US vs UK) */}
        <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-purple-50/70 border border-indigo-100 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Compare Accents (US vs UK):</span>
            </span>
            <span className="text-[10px] text-indigo-600 font-semibold">
              {engineBadge || 'Studio Human Voice + SpeechSynthesis'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {/* US Pronunciation */}
            <div className="p-3 bg-white rounded-xl border border-blue-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-900 flex items-center gap-1">
                  <span>🇺🇸</span>
                  <span>US Accent</span>
                </span>
                <span className="text-[10px] font-mono text-blue-600">{ipaUS}</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handlePronounce('US', false)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    playingAccent === 'US'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Hear US</span>
                </button>
                <button
                  onClick={() => handlePronounce('US', true)}
                  className="px-2 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[10px] font-bold text-slate-600 cursor-pointer"
                  title="Slow US Speech"
                >
                  🐢
                </button>
              </div>
            </div>

            {/* UK Pronunciation */}
            <div className="p-3 bg-white rounded-xl border border-purple-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-purple-900 flex items-center gap-1">
                  <span>🇬🇧</span>
                  <span>UK Accent</span>
                </span>
                <span className="text-[10px] font-mono text-purple-600">{ipaUK}</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handlePronounce('UK', false)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    playingAccent === 'UK'
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-purple-100 hover:bg-purple-200 text-purple-900'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Hear UK</span>
                </button>
                <button
                  onClick={() => handlePronounce('UK', true)}
                  className="px-2 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[10px] font-bold text-slate-600 cursor-pointer"
                  title="Slow UK Speech"
                >
                  🐢
                </button>
              </div>
            </div>
          </div>

          {usVsUkNote && (
            <p className="text-[11px] text-indigo-900/90 leading-relaxed font-medium bg-white/70 p-2.5 rounded-xl border border-indigo-100">
              💡 <strong>Acoustic Insight:</strong> {usVsUkNote}
            </p>
          )}
        </div>

        {/* Word Information Sections */}
        <div className="mt-4 space-y-3">
          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            {wordData.meaningId && (
              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-slate-200/80">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                  Arti Indonesia
                </span>
                <span className="text-sm font-extrabold text-emerald-950 capitalize">
                  {wordData.meaningId}
                </span>
              </div>
            )}
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
              Meaning & Definition
            </span>
            <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
              {wordData.shortMeaning || meaning}
            </p>
          </div>

          <div className="p-3.5 bg-blue-50/60 rounded-2xl border border-blue-100 flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block mb-0.5">
                Example in Context
              </span>
              <p className="text-xs sm:text-sm text-blue-950 italic font-medium leading-relaxed">
                "{example}"
              </p>
            </div>
            <button
              onClick={handlePronounceSentence}
              className={`p-2 rounded-xl shrink-0 mt-1 transition-all cursor-pointer ${
                playingAccent === 'sentence'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white hover:bg-blue-100 border border-blue-200 text-blue-700'
              }`}
              title="Hear example sentence"
            >
              <Volume2 className={`w-4 h-4 ${playingAccent === 'sentence' ? 'animate-pulse' : ''}`} />
            </button>
          </div>

          {writingTip && (
            <div className="p-3 bg-teal-50/80 rounded-2xl border border-teal-200">
              <span className="text-[10px] font-bold text-teal-800 uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5" />
                Writing Tip
              </span>
              <p className="text-xs text-teal-950 font-medium">
                {writingTip}
              </p>
            </div>
          )}

          {dialogue && dialogue.length > 0 && (
            <div className="p-3.5 bg-indigo-50/70 rounded-2xl border border-indigo-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Natural Dialogue
                </span>
                <button
                  onClick={handlePronounceDialogue}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                    playingAccent === 'dialogue'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white hover:bg-indigo-100 border border-indigo-200 text-indigo-800'
                  }`}
                >
                  <Volume2 className={`w-3.5 h-3.5 ${playingAccent === 'dialogue' ? 'animate-pulse' : ''}`} />
                  <span>{playingAccent === 'dialogue' ? 'Playing Dialogue...' : 'Hear Dialogue (2 Voices)'}</span>
                </button>
              </div>
              <div className="space-y-1.5">
                {dialogue.map((line, i) => (
                  <div
                    key={i}
                    className={`text-xs px-2.5 py-1.5 rounded-xl transition-colors ${
                      playingAccent === 'dialogue' && activeDialogueLineIdx === i
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'bg-white/80 text-slate-700'
                    }`}
                  >
                    <span className="font-extrabold mr-1.5">{line.speaker}:</span>
                    <span>"{line.text}"</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {commonMistake && (
            <div className="p-3 bg-amber-50/80 rounded-2xl border border-amber-200">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                Spelling Watch-Out
              </span>
              <p className="text-xs text-amber-900 font-medium">
                {commonMistake}
              </p>
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">WordWise Educational Lexicon</span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playSound('click');
                stopSpeech();
                onClose();
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Done
            </button>

            <button
              onClick={() => {
                if (!isAlreadySaved) {
                  onAddToWordBank(wordData);
                }
              }}
              disabled={isAlreadySaved}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer ${
                isAlreadySaved
                  ? 'bg-emerald-100 text-emerald-800 cursor-default'
                  : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-700/20'
              }`}
            >
              {isAlreadySaved ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved in Word Bank</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>Save to Word Bank (+15 XP)</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
