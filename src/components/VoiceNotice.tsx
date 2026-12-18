import React, { useEffect, useState } from 'react';
import { DialectOption } from '../types';
import { IPHONE_VOICE_PATH, speech, StudentGender, VoiceRecommendation } from '../engine/speech';

/** Recomputes a value whenever voices load/change or the student gender changes. */
export function useVoiceRecommendation(dialect: DialectOption, gender: StudentGender): VoiceRecommendation | null {
  const [, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    const unsub = speech.subscribe(bump);
    speech.refreshVoices();
    const t1 = window.setTimeout(() => { speech.refreshVoices(); bump(); }, 600);
    const t2 = window.setTimeout(() => { speech.refreshVoices(); bump(); }, 2000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') { speech.refreshVoices(); bump(); }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      unsub();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [dialect.id, gender]);
  return speech.getVoiceRecommendation(dialect, gender);
}

export function recommendationKey(dialectId: string, gender: StudentGender): string {
  return dialectId + ':' + gender;
}

function voiceList(voices: string[]): string {
  if (voices.length === 0) return 'an Enhanced or Premium voice';
  if (voices.length === 1) return voices[0];
  return voices[0] + ' or ' + voices[1];
}

/** Settings callout under the Voice picker. */
export const VoiceRecommendationCard: React.FC<{ rec: VoiceRecommendation }> = ({ rec }) => (
  <div className="voice-rec-card" data-testid="voice-recommendation" role="note">
    <div className="voice-rec-title">{rec.reason}</div>
    <div className="voice-rec-body">
      For a more natural {rec.gender} voice, download <strong>{voiceList(rec.voices)}</strong> (Enhanced or Premium) in{' '}
      {IPHONE_VOICE_PATH}, then reopen Verba.
    </div>
  </div>
);

/** Subtle dismissible banner for Today / Shadowing. */
export const VoiceNoticeBanner: React.FC<{
  dialect: DialectOption;
  gender: StudentGender;
  dismissed: string[];
  onDismiss: (key: string) => void;
}> = ({ dialect, gender, dismissed, onDismiss }) => {
  const rec = useVoiceRecommendation(dialect, gender);
  if (!rec) return null;
  const key = recommendationKey(dialect.id, gender);
  if (dismissed.includes(key)) return null;
  return (
    <div className="voice-notice" data-testid="voice-notice-banner" role="status">
      <div className="voice-notice-text">
        <strong>{rec.reason}</strong> Download {voiceList(rec.voices)} in {IPHONE_VOICE_PATH}.
      </div>
      <button
        className="voice-notice-close"
        aria-label="Dismiss voice download tip"
        data-testid="voice-notice-dismiss"
        onClick={() => onDismiss(key)}
      >
        ×
      </button>
    </div>
  );
};
