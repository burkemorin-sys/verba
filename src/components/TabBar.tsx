import React from 'react';
import { IconBook, IconChart, IconFlask, IconLayers, IconSun } from './Icons';

export type TabId = 'today' | 'review' | 'read' | 'lab' | 'stats';

interface Props {
  active: TabId;
  dueCount: number;
  onChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; Icon: React.FC<{ size?: number }> }[] = [
  { id: 'today', label: 'Today', Icon: IconSun },
  { id: 'review', label: 'Review', Icon: IconLayers },
  { id: 'read', label: 'Read', Icon: IconBook },
  { id: 'lab', label: 'Lab', Icon: IconFlask },
  { id: 'stats', label: 'Stats', Icon: IconChart }
];

export const TabBar: React.FC<Props> = ({ active, dueCount, onChange }) => {
  return (
    <nav className="tab-bar" aria-label="Primary navigation">
      <div className="tab-bar-brand">
        <div className="brand-dot">V</div>
        <span className="brand-name">Verba</span>
      </div>
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`tab-item ${active === id ? 'active' : ''}`}
          onClick={() => onChange(id)}
          data-testid={`tab-${id}`}
        >
          <Icon size={20} />
          <span>{label}</span>
          {id === 'review' && dueCount > 0 && (
            <span className="tab-badge">{dueCount > 99 ? '99+' : dueCount}</span>
          )}
        </button>
      ))}
    </nav>
  );
};
