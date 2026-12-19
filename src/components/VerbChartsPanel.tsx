import React, { useEffect, useState } from 'react';
import { AudioSpeed, DialectOption, LanguagePack } from '../types';
import { speech } from '../engine/speech';
import { ChartForm, ChartRow, NoteText, VERB_RULES } from '../engine/verbRules';
import { IconVolume } from './Icons';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  audioSpeed?: AudioSpeed;
}

const noteFor = (n: NoteText | undefined, dialectId: string): string => {
  if (!n) return '';
  return n.byDialect?.[dialectId] ?? n.all ?? '';
};

const visible = (row: ChartRow, dialectId: string) => !row.onlyDialects || row.onlyDialects.includes(dialectId);

const FormText: React.FC<{ form: ChartForm }> = ({ form }) => (
  <>
    {form.parts.map((p, i) =>
      i % 2 === 1 ? (
        <b key={i} className="vc-end">
          {p}
        </b>
      ) : (
        <span key={i}>{p}</span>
      )
    )}
  </>
);

const FormButton: React.FC<{ form: ChartForm; onSpeak: (t: string) => void }> = ({ form, onSpeak }) => (
  <button type="button" className="vc-form" onClick={() => onSpeak(form.say)} aria-label={'Hear ' + form.say}>
    <FormText form={form} />
  </button>
);

export const VerbChartsPanel: React.FC<Props> = ({ pack, dialect, audioSpeed }) => {
  const rules = VERB_RULES[pack.meta.id];
  const [tenseId, setTenseId] = useState<string>(rules?.tenses[0]?.id || '');
  const [spoken, setSpoken] = useState<string | null>(null);

  useEffect(() => {
    setTenseId(rules?.tenses[0]?.id || '');
  }, [pack.meta.id]);

  if (!rules) {
    const name = pack.meta.name || pack.meta.id;
    return (
      <div className="card stack" data-testid="verb-charts-unavailable">
        <h2 className="vc-title">Rules &amp; Charts</h2>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          Verb Rules &amp; Charts are available for Spanish, Portuguese and German right now. {name} charts are coming soon
          {pack.meta.id === 'zh' ? ' — Mandarin verbs don’t conjugate by person, so practice tones, measure words and sentence patterns in the Grammar drills instead.' : ' — keep practicing with the Drill tab in the meantime.'}
        </p>
      </div>
    );
  }

  const tense = rules.tenses.find((t) => t.id === tenseId) || rules.tenses[0];
  const speak = (text: string) => {
    setSpoken(text);
    speech.speak(text, dialect, audioSpeed);
  };
  const dialectId = dialect.id;
  const summary = rules.dialectSummary?.[dialectId];

  const renderTable = (columns: { label: string; model?: string }[], rows: ChartRow[], testId?: string) => {
    const shown = rows.filter((r) => visible(r, dialectId));
    return (
      <table className={'vc-table vc-cols-' + columns.length} data-testid={testId}>
        <thead>
          <tr>
            <th scope="col" className="vc-person-h"></th>
            {columns.map((c, i) => (
              <th scope="col" key={i}>
                <span className="vc-col-label">{c.label}</span>
                {c.model && <span className="vc-col-model">{c.model}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => {
            const hi = row.highlightDialects?.includes(dialectId);
            const forms = row.formsByDialect?.[dialectId] || row.forms;
            return (
              <tr key={row.person} className={hi ? 'vc-row-hi' : ''} data-person={row.person}>
                <th scope="row" className="vc-person">
                  {row.person}
                  {row.personNote && <span className="vc-person-note">{row.personNote}</span>}
                </th>
                {forms.map((fm, i) => (
                  <td key={i}>
                    <FormButton form={fm} onSpeak={speak} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  return (
    <div className="stack vc-panel" data-testid="verb-charts">
      <div className="vc-head">
        <div>
          <h2 className="vc-title">{rules.title}</h2>
          <p className="vc-sub">Tap any form to hear it. Highlighted letters are the endings.</p>
        </div>
        <span className="pill pill-accent" data-testid="verb-charts-dialect">
          {dialect.shortLabel}
        </span>
      </div>

      {summary && (
        <div className="vc-dialect-note" data-testid="verb-charts-dialect-note">
          {summary}
        </div>
      )}

      <div className="vc-pills" role="tablist" aria-label="Tenses" data-testid="verb-charts-tenses">
        {rules.tenses.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === tense.id}
            className={'vc-pill ' + (t.id === tense.id ? 'active' : '')}
            onClick={() => setTenseId(t.id)}
            data-testid={'verb-tense-' + t.id}
          >
            {t.pill}
          </button>
        ))}
      </div>

      <div className="card vc-card" data-testid="verb-chart-card">
        <div className="row-between" style={{ alignItems: 'baseline', gap: 8 }}>
          <h3 className="vc-tense-title">{tense.label}</h3>
          {spoken && (
            <span className="vc-spoken" data-testid="verb-charts-spoken">
              <IconVolume size={13} /> {spoken}
            </span>
          )}
        </div>
        {noteFor(tense.intro, dialectId) && <p className="vc-intro">{noteFor(tense.intro, dialectId)}</p>}
        {renderTable(tense.columns, tense.rows, 'verb-chart-table')}
        {(tense.notes || []).map((n, i) => {
          const txt = noteFor(n, dialectId);
          return txt ? (
            <p className="vc-note" key={i} data-testid="verb-chart-note">
              {txt}
            </p>
          ) : null;
        })}
        {tense.extra && (
          <div className="vc-extra">
            <h4 className="vc-extra-title">{tense.extra.title}</h4>
            {renderTable(
              tense.extra.columns.map((c) => ({ label: c })),
              tense.extra.rows,
              'verb-chart-extra'
            )}
          </div>
        )}
      </div>

      <div className="vc-rules" data-testid="verb-charts-rules">
        <h3 className="vc-section-title">Pattern &amp; Irregular Rules</h3>
        {rules.rules.map((card) => (
          <div className="card vc-rule" key={card.title}>
            <h4 className="vc-rule-title">{card.title}</h4>
            {card.body.map((b, i) => (
              <p className="vc-rule-body" key={i}>
                {b}
              </p>
            ))}
            {card.table && (
              <table className="vc-rule-table">
                <thead>
                  <tr>
                    {card.table.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {card.table.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((c, ci) => (
                        <td key={ci} className={ci === 0 ? 'vc-rule-key' : ''}>
                          {ci === 0 ? (
                            c
                          ) : (
                            <button type="button" className="vc-form vc-form-plain" onClick={() => speak(c)} aria-label={'Hear ' + c}>
                              {c}
                            </button>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {card.examples && (
              <div className="vc-examples">
                {card.examples.map((ex) => (
                  <button type="button" className="vc-example" key={ex.text} onClick={() => speak(ex.text)}>
                    <span className="vc-example-text">
                      <IconVolume size={13} /> {ex.text}
                    </span>
                    {ex.note && <span className="vc-example-note">{ex.note}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
