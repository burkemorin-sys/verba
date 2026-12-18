import React, { useEffect, useState } from 'react';
import { getCombo, subscribeCombo } from '../engine/sfx';

/** Lively "🔥 Nx" badge shown while the learner has 2+ correct answers in a row. */
export const ComboPill: React.FC<{ className?: string }> = ({ className }) => {
  const [combo, setCombo] = useState(getCombo());
  useEffect(() => subscribeCombo(() => setCombo(getCombo())), []);
  if (combo < 2) return null;
  return (
    <span
      key={combo}
      className={'combo-pill' + (combo >= 5 ? ' hot' : '') + (className ? ' ' + className : '')}
      data-testid="combo-pill"
      role="status"
      aria-label={combo + ' correct answers in a row'}
    >
      <span aria-hidden="true">🔥</span> {combo}x
    </span>
  );
};
