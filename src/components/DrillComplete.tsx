import React from 'react';
import { IconCheck } from './Icons';

/** Shared "Drill Complete!" prompt shown when a finite Lab round is finished. */
export const DrillCompleteCard: React.FC<{
  title?: string;
  summary: string;
  onBackToPlan: () => void;
  onKeepGoing: () => void;
  keepGoingLabel?: string;
}> = ({ title = 'Drill Complete!', summary, onBackToPlan, onKeepGoing, keepGoingLabel = 'Keep Going' }) => (
  <div className="card stack rv-done" style={{ textAlign: 'center', padding: 26 }} data-testid="drill-complete">
    <div style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--ok-soft)', color: 'var(--ok)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
      <IconCheck size={26} />
    </div>
    <h2 className="page-title" style={{ margin: 0 }}>{title}</h2>
    <p style={{ margin: 0, color: 'var(--text-muted)' }}>{summary}</p>
    <button className="btn btn-primary btn-full" onClick={onBackToPlan} data-testid="drill-back-to-plan">
      Back to Today's Plan
    </button>
    <button className="btn btn-ghost btn-full" onClick={onKeepGoing} data-testid="drill-keep-going">
      {keepGoingLabel} (Optional)
    </button>
  </div>
);

export const RoundCounter: React.FC<{ label: string; done: number; total: number; testId?: string }> = ({ label, done, total, testId }) => (
  <div className="round-counter" data-testid={testId}>
    <span>{label}</span>
    <strong>{Math.min(done, total)} / {total}</strong>
    <div className="dp-bar" aria-hidden="true">
      <div className="dp-bar-fill" style={{ width: (Math.min(done, total) / total) * 100 + '%' }} />
    </div>
  </div>
);
