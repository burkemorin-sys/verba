import React, { useEffect } from 'react';
import { AppSettings, CEFRLevel, DialectOption, GameHighScores, LanguagePack, LanguageProgress } from '../types';
import { VocabItem } from '../engine/vocabGames';
import { WordInterceptGame } from './WordInterceptGame';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  progress: LanguageProgress;
  onRecordGameAnswer: (item: VocabItem, correct: boolean) => { streak: number; justMastered: boolean };
  onUpdateGameScores: (patch: Partial<GameHighScores>) => void;
  onUpdateInterceptLevel?: (level: CEFRLevel | 'ALL') => void;
  onPlayingChange?: (playing: boolean) => void;
  onExit?: () => void;
}

/** Lab → Games jumps straight into Word Intercept (the only bonus arcade game). */
export const GamesHub: React.FC<Props> = ({
  pack,
  dialect,
  settings,
  progress,
  onRecordGameAnswer,
  onUpdateGameScores,
  onUpdateInterceptLevel,
  onPlayingChange,
  onExit
}) => {
  useEffect(() => {
    onPlayingChange?.(true);
    return () => onPlayingChange?.(false);
  }, [onPlayingChange]);

  return (
    <WordInterceptGame
      pack={pack}
      dialect={dialect}
      settings={settings}
      progress={progress}
      onRecordAnswer={onRecordGameAnswer}
      onRecordScore={(score, wave) =>
        onUpdateGameScores({ interceptBest: score, interceptBestWave: wave })
      }
      onLevelChange={onUpdateInterceptLevel}
      onBack={() => onExit?.()}
    />
  );
};
