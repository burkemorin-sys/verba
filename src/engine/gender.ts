import { StudentGender } from './speech';

/**
 * Resolves gendered first-person forms for the student.
 *
 * Only two kinds of text are changed:
 *  1. Explicit slash forms whose gendered endings are unambiguous:
 *     "encantado/a" -> "encantado" / "encantada", "bienvenido(a)" -> ..., French "enchanté/e" -> "enchanté" / "enchantée",
 *     and a small allowlist of French consonant-ending adjectives ("content/e", "prêt/e").
 *  2. For female students, a curated allowlist of adjectives/participles that agree with the speaker,
 *     and only when they directly follow a first-person form ("estoy un poco cansado" -> "estoy un poco cansada").
 *
 * Unrelated slashes such as "por/para", "ser/estar", "o/a/os/as" or "cuyo/a/os/as" are never touched.
 */

const FR_SLASH_E_ALLOWLIST = new Set([
  'content', 'pret', 'prêt', 'désolé', 'desole', 'ravi-e'
]);

// masculine -> feminine, applied only after a first-person cue
const ES_FIRST_PERSON_FORMS: Record<string, string> = {
  cansado: 'cansada', contento: 'contenta', ocupado: 'ocupada', seguro: 'segura', listo: 'lista',
  encantado: 'encantada', preocupado: 'preocupada', dispuesto: 'dispuesta', bienvenido: 'bienvenida',
  emocionado: 'emocionada', nervioso: 'nerviosa', tranquilo: 'tranquila', orgulloso: 'orgullosa',
  enfermo: 'enferma', casado: 'casada', soltero: 'soltera', jubilado: 'jubilada', nuevo: 'nueva',
  interesado: 'interesada', satisfecho: 'satisfecha', sorprendido: 'sorprendida', aburrido: 'aburrida',
  enamorado: 'enamorada', perdido: 'perdida', preparado: 'preparada', agradecido: 'agradecida',
  invitado: 'invitada', concentrado: 'concentrada', equivocado: 'equivocada', acostumbrado: 'acostumbrada',
  convencido: 'convencida', decidido: 'decidida', comprometido: 'comprometida'
};

const PT_FIRST_PERSON_FORMS: Record<string, string> = {
  obrigado: 'obrigada', cansado: 'cansada', contente: 'contente', ocupado: 'ocupada', pronto: 'pronta',
  seguro: 'segura', preocupado: 'preocupada', animado: 'animada', bem_vindo: 'bem-vinda', casado: 'casada',
  interessado: 'interessada', preparado: 'preparada', satisfeito: 'satisfeita', nervoso: 'nervosa',
  'bem-vindo': 'bem-vinda', novo: 'nova', convidado: 'convidada', agradecido: 'agradecida', perdido: 'perdida'
};

const FR_FIRST_PERSON_FORMS: Record<string, string> = {
  'enchanté': 'enchantée', enchante: 'enchantée', 'fatigué': 'fatiguée', fatigue: 'fatiguée',
  'prêt': 'prête', pret: 'prête', content: 'contente', 'désolé': 'désolée', desole: 'désolée',
  heureux: 'heureuse', 'intéresse': 'intéressée', 'occupé': 'occupée', 'préparé': 'préparée',
  'invité': 'invitée', 'né': 'née', 'allé': 'allée', 'arrivé': 'arrivée', 'ravi': 'ravie'
};

const CUE_ES_PT = '(?:estoy|estaba|estuve|estar[eé]|estar[ií]a|soy|fui|era|ser[eé]|me siento|me sent[ií]a|ando|sigo|quedo|qued[eé]|estou|estive|sou|fico|fiquei|muito|muchas gracias,? estoy)';
const CUE_FR = '(?:je suis|j’[eé]tais|j\'[eé]tais|je serai|je serais|je me sens)';
const MODIFIERS = '(?:(?:muy|un poco|tan|bastante|m[aá]s|menos|siempre|ya|realmente|poco|bien|t[aã]o|pouco|muito|tr[eè]s|un peu|si|vraiment|bien)\\s+){0,2}';

function firstPersonPass(text: string, lang: string): string {
  let map: Record<string, string>;
  let cue: string;
  if (lang === 'es') { map = ES_FIRST_PERSON_FORMS; cue = CUE_ES_PT; }
  else if (lang === 'pt') { map = PT_FIRST_PERSON_FORMS; cue = CUE_ES_PT; }
  else if (lang === 'fr') { map = FR_FIRST_PERSON_FORMS; cue = CUE_FR; }
  else return text;

  const re = new RegExp('(^|[^\\p{L}])(' + cue + ')(\\s+' + MODIFIERS + ')(\\p{L}+(?:-\\p{L}+)?)(?![\\p{L}/])', 'giu');
  return text.replace(re, (m, pre, c, mid, word) => {
    const fem = map[word.toLowerCase()];
    if (!fem) return m;
    const out = word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()
      ? fem[0].toUpperCase() + fem.slice(1)
      : fem;
    return pre + c + mid + out;
  });
}

function slashPass(text: string, gender: StudentGender): string {
  const female = gender === 'female';
  let out = text;
  // Spanish/Portuguese: "encantado/a", "obrigado/a", "bienvenido(a)". Not followed by another slash (cuyo/a/os/as).
  out = out.replace(/(\p{L}+o)\/a(?![\/\p{L}])/giu, (_m, stem: string) => (female ? stem.slice(0, -1) + 'a' : stem));
  out = out.replace(/(\p{L}+o)\(a\)(?![\p{L}])/giu, (_m, stem: string) => (female ? stem.slice(0, -1) + 'a' : stem));
  // French: "enchanté/e", "fatigué/e", "préparé(e)"
  out = out.replace(/(\p{L}+é)\/e(?![\/\p{L}])/giu, (_m, stem: string) => (female ? stem + 'e' : stem));
  out = out.replace(/(\p{L}+é)\(e\)(?![\p{L}])/giu, (_m, stem: string) => (female ? stem + 'e' : stem));
  // French consonant-ending adjectives, allowlist only: "content/e", "prêt/e"
  out = out.replace(/(\p{L}+)\/e(?![\/\p{L}])/giu, (m, stem: string) => {
    if (!FR_SLASH_E_ALLOWLIST.has(stem.toLowerCase())) return m;
    return female ? stem + 'e' : stem;
  });
  return out;
}

export function applyStudentGender(text: string, gender: StudentGender, lang = 'es'): string {
  if (!text) return text;
  let out = slashPass(text, gender);
  if (gender === 'female') {
    out = firstPersonPass(out, lang);
    // Speaker "thank you" in Portuguese agrees with the speaker even without a first-person verb.
    if (lang === 'pt') out = out.replace(/(^|[^\p{L}])obrigado(?![\p{L}])/giu, (m, pre) => pre + (m.slice(pre.length)[0] === 'O' ? 'Obrigada' : 'obrigada'));
  }
  return out;
}

/** Convenience: language id from a dialect/bcp47 code such as "es-419". */
export function langOf(code: string): string {
  return (code || 'es').split('-')[0].toLowerCase();
}
