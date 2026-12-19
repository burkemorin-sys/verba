import React from 'react';
import { AudioSpeed } from '../types';
import { SpokenScoreResult } from '../engine/speech';

export const AUDIO_SPEEDS: readonly AudioSpeed[] = [0.75, 1.0, 1.25];

export const SpeedPill: React.FC<{
  speed: AudioSpeed;
  onChange: (speed: AudioSpeed) => void;
  testIdPrefix?: string;
}> = ({ speed, onChange, testIdPrefix = 'speed' }) => (
  <div className="seg-control speed-pill" role="group" aria-label="Playback speed">
    {AUDIO_SPEEDS.map((spd) => (
      <button
        key={spd}
        type="button"
        className={`seg-btn ${speed === spd ? 'active' : ''}`}
        style={{ minHeight: 28, padding: '3px 8px', fontSize: 11.5 }}
        onClick={() => onChange(spd)}
        data-testid={`${testIdPrefix}-${spd}`}
      >
        {spd === 1.0 ? '1×' : `${spd}×`}
      </button>
    ))}
  </div>
);

export const SpokenFeedback: React.FC<{ result: SpokenScoreResult }> = ({ result }) => (
  <div className={`feedback-box ${result.passed ? 'ok' : result.score >= 40 ? 'warn' : 'err'} stack`} style={{ gap: 8 }} data-testid="spoken-feedback">
    <div className="row-between">
      <strong>
        {result.score >= 90 ? 'Crisp pronunciation!' : result.passed ? 'Nice! Clear enough to pass' : 'Keep practicing — try again'}
      </strong>
      <span className={`pill ${result.passed ? 'pill-ok' : result.score >= 40 ? 'pill-warn' : 'pill-err'}`} data-testid="spoken-score">
        {result.score}% match
      </span>
    </div>
    <div className="spoken-words">
      {result.words.map((w, i) => (
        <span key={i} className={`spoken-word ${w.status}`}>
          {w.word}
        </span>
      ))}
    </div>
    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
      Heard: <em>“{result.transcript}”</em>
    </div>
  </div>
);
