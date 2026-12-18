import React from 'react';
import { DialectOption, LanguagePack } from '../types';
import { IconSettings } from './Icons';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  onOpenLangModal: () => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<Props> = ({ pack, dialect, onOpenLangModal, onOpenSettings }) => {
  return (
    <header className="top-header">
      <div className="brand-mark">
        <div className="brand-dot">V</div>
        <span className="brand-name">Verba</span>
      </div>
      <div className="header-actions">
        <button
          className="lang-pill"
          onClick={onOpenLangModal}
          aria-label="Switch language or dialect"
          data-testid="lang-switcher-btn"
        >
          <span className="lang-pill-flag">{pack.meta.flag}</span>
          <span>{pack.meta.name}</span>
          <span className="lang-pill-dialect" data-testid="active-dialect-badge">{dialect.shortLabel}</span>
        </button>
        <button
          className="icon-btn"
          onClick={onOpenSettings}
          aria-label="Settings"
          data-testid="settings-btn"
        >
          <IconSettings />
        </button>
      </div>
    </header>
  );
};
