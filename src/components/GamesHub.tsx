import React, { useMemo, useState } from 'react';
import { AppSettings, DialectOption, GameHighScores, LanguagePack, LanguageProgress } from '../types';
import {
  VocabItem,
  countGameMasteredWords,
  extractVocabPool
} from '../engine/vocabGames';
import { MASCOTS } from './LanguageMascot';
import { WordInterceptGame } from './WordInterceptGame';
import { MascotTowerDefenseGame } from './MascotTowerDefenseGame';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  progress: LanguageProgress;
  onRecordGameAnswer: (item: VocabItem, correct: boolean) => { streak: number; justMastered: boolean };
  onUpdateGameScores: (patch: Partial<GameHighScores>) => void;
  onPlayingChange?: (playing: boolean) => void;
}

type ActiveGame = null | 'intercept' | 'tower';

export const GamesHub: React.FC<Props> = ({
  pack,
  dialect,
  settings,
  progress,
  onRecordGameAnswer,
  onUpdateGameScores,
  onPlayingChange
}) => {
  const [activeGame, setActiveGame] = useState<ActiveGame>(null);
  const openGame = (g: ActiveGame) => {
    setActiveGame(g);
    onPlayingChange?.(g !== null);
  };
  const poolCount = useMemo(() => extractVocabPool(pack, dialect.id).length, [pack, dialect.id]);
  const gameMastered = countGameMasteredWords(progress);
  const scores = progress.gameScores || {};
  const mascot = MASCOTS[pack.meta.id] || MASCOTS.es;

  if (activeGame === 'intercept') {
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
        onBack={() => openGame(null)}
      />
    );
  }

  if (activeGame === 'tower') {
    return (
      <MascotTowerDefenseGame
        pack={pack}
        dialect={dialect}
        settings={settings}
        progress={progress}
        onRecordAnswer={onRecordGameAnswer}
        onRecordScore={(score, wave) =>
          onUpdateGameScores({ towerBest: score, towerBestWave: wave })
        }
        onBack={() => openGame(null)}
      />
    );
  }

  return (
    <div className="stack" style={{ gap: 14 }} data-testid="games-hub">
      <div className="arcade-hub-banner">
        <div>
          <div className="arcade-hub-title">Bonus Vocabulary Arcade</div>
          <div className="arcade-hub-sub">
            Extra play separate from Today's Plan · Get any word right <strong>5× in a row</strong> to add it to Words Mastered!
          </div>
        </div>
        <div className="arcade-hub-stats">
          <span className="pill pill-ok" data-testid="arcade-mastered-count">
            ★ {gameMastered} mastered in games
          </span>
          <span className="pill">{poolCount} {pack.meta.name} words ready</span>
        </div>
      </div>

      {/* Game 1 Card: Word Intercept */}
      <div className="arcade-card intercept" data-testid="game-card-intercept">
        <div className="arcade-card-art intercept-art" aria-hidden="true">
          <svg viewBox="0 0 88 64" width="76" height="56">
            <rect width="88" height="64" rx="12" fill="#0F1B3B" />
            <line x1="18" y1="6" x2="48" y2="34" stroke="#FB923C" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="48" cy="34" r="4" fill="#FBBF24" />
            <line x1="68" y1="54" x2="48" y2="34" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="48" cy="34" r="11" fill="none" stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="3 2" />
            <polygon points="10,56 16,46 26,46 32,56" fill="#3B82F6" />
            <polygon points="56,56 62,46 72,46 78,56" fill="#3B82F6" />
          </svg>
        </div>
        <div className="arcade-card-body">
          <div className="row-between">
            <h3 className="arcade-card-title">Word Intercept</h3>
            <span className="pill">Missile Defense</span>
          </div>
          <p className="arcade-card-desc">
            {pack.meta.name} words rain down toward your 4 coastal forts. Tap the matching translation to launch interceptors mid-air!
          </p>
          <div className="row-between" style={{ marginTop: 8 }}>
            <span className="arcade-card-meta">
              {scores.interceptBest ? `Best: ${scores.interceptBest} (Wave ${scores.interceptBestWave || 1})` : '10 intercepts clears a wave'}
            </span>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => openGame('intercept')}
              data-testid="play-word-intercept"
            >
              Play
            </button>
          </div>
        </div>
      </div>

      {/* Game 2 Card: Mascot Tower Defense */}
      <div className="arcade-card tower" data-testid="game-card-tower">
        <div className="arcade-card-art tower-art" aria-hidden="true">
          <svg viewBox="0 0 88 64" width="76" height="56">
            <rect width="88" height="64" rx="12" fill="#4E9F4D" />
            <path d="M8,16 Q42,14 44,32 T80,48" fill="none" stroke="#D6B98C" strokeWidth="11" strokeLinecap="round" />
            <circle cx="28" cy="36" r="9" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="60" cy="24" r="9" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.5" />
            <circle cx="18" cy="16" r="6" fill="#A855F7" />
            <circle cx="43" cy="31" r="5" fill="#84CC16" stroke="#0F172A" strokeWidth="1.2" />
            <rect x="64" y="42" width="18" height="14" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="arcade-card-body">
          <div className="row-between">
            <h3 className="arcade-card-title">Mascot Tower Defense</h3>
            <span className="pill">Tower Madness Style</span>
          </div>
          <p className="arcade-card-desc">
            Protect {mascot.name} the {mascot.animal} from waves of quirky aliens! Match vocabulary pairs for gold &amp; hero volleys, then build Blasters, Frost, Laser &amp; Mortar towers.
          </p>
          <div className="row-between" style={{ marginTop: 8 }}>
            <span className="arcade-card-meta">
              {scores.towerBest ? `Best: ${scores.towerBest} (Wave ${scores.towerBestWave || 1})` : '4 upgradeable tower types'}
            </span>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => openGame('tower')}
              data-testid="play-mascot-td"
            >
              Play
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
