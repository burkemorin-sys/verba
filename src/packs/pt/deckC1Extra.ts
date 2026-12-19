import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-c1-1",
    "Embora o comitê tenha analisado os anexos, pediu esclarecimentos adicionais.",
    "tenha analisado",
    "Although the committee has analyzed the appendices, it requested further clarification.",
    "Present perfect subjunctive: tenha + pp.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-2",
    "Duvido que eles tenham previsto uma oscilação cambial tão abrupta.",
    "tenham previsto",
    "I doubt they foresaw such an abrupt currency fluctuation.",
    "Prever irregular participle: previsto.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-3",
    "Fico satisfeito que você tenha concluído a residência com distinção.",
    "tenha concluído",
    "I am pleased that you completed residency with distinction.",
    "Emotion + compound subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-4",
    "Ainda que o projeto tenha enfrentado resistência inicial, consolidou-se.",
    "tenha enfrentado",
    "Even though the project faced initial resistance, it became established.",
    "Ainda que + tenha + pp.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-5",
    "Não é de estranhar que a exposição tenha atraído críticos estrangeiros.",
    "tenha atraído",
    "It is hardly surprising that the exhibition attracted foreign critics.",
    "Litotes + compound subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-6",
    "Se tivéssemos antecipado a demanda, teríamos duplicado a tiragem do livro.",
    "tivéssemos antecipado",
    "Had we anticipated demand, we would have doubled the book's print run.",
    "Tiragem = print run.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-7",
    "Caso ela tivesse aceitado a cátedra em Coimbra, teria publicado lá.",
    "tivesse aceitado",
    "Had she accepted the chair in Coimbra, she would have published there.",
    "Regular participle aceitado with ter.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-8",
    "Se não houvessem interrompido o financiamento, a vacina teria saído antes.",
    "houvessem interrompido",
    "Had they not halted funding, the vaccine would have come out earlier.",
    "Formal pluperfect subjunctive with haver.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-9",
    "Ele falou como se jamais tivesse presenciado um episódio semelhante.",
    "tivesse presenciado",
    "He spoke as if he had never witnessed a similar episode.",
    "Como se + pluperfect subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-10",
    "Quem dera tivéssemos registrado as canções daquele violeiro antes.",
    "tivéssemos registrado",
    "If only we had recorded that folk guitarist's songs earlier.",
    "Quem dera + pluperfect subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-11",
    "Assim que você tiver compilado as tabelas, encaminhe ao revisor.",
    "tiver compilado",
    "As soon as you have compiled the tables, forward them to the editor.",
    "Future perfect subjunctive: tiver + pp.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-12",
    "Quando nós tivermos quitado o empréstimo, investiremos na reforma.",
    "tivermos quitado",
    "Once we have paid off the loan, we will invest in the renovation.",
    "Quitar = pay off in full.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-13",
    "Logo que eles tiverem homologado o resultado, divulgaremos a lista.",
    "tiverem homologado",
    "As soon as they have ratified/certified the result, we will publish the list.",
    "Homologar = officially certify.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-14",
    "Se até sexta eu não tiver recebido retorno, entrarei em contato novamente.",
    "tiver recebido",
    "If by Friday I have not received a reply, I will reach out again.",
    "Se + future perfect subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-15",
    "Quando o conselho tiver deliberado sobre a pauta, abrirá o plenário.",
    "tiver deliberado",
    "Once the council has deliberated on the agenda, it will open the floor.",
    "Deliberar = deliberate.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-16",
    "Ao examinarmos os gráficos, salta aos olhos uma assimetria regional.",
    "Ao examinarmos",
    "Upon examining the charts, a regional asymmetry jumps out.",
    "Ao + personal infinitive (nós).",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-17",
    "Por terem negligenciado a manutenção preventiva, arcaram com alto prejuízo.",
    "terem negligenciado",
    "For having neglected preventive maintenance, they bore a heavy loss.",
    "Arcar com = bear/shoulder (costs).",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-18",
    "Sem que os municípios disponham de autonomia técnica, a política falha.",
    "disponham",
    "Without municipalities having technical autonomy, the policy fails.",
    "Dispor follows pôr: disponham.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-19",
    "É imperativo revermos os critérios de seleção antes do próximo edital.",
    "revermos",
    "It is imperative that we review selection criteria before the next call.",
    "Edital = official public notice/call.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-20",
    "Apesar de haverem prometido celeridade, o processo arrastou-se por meses.",
    "haverem prometido",
    "Despite having promised speed, the process dragged on for months.",
    "Celeridade = swiftness/speed.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-21",
    "Para evitarmos ambiguidades contratuais, convém definir cada termo técnico.",
    "evitarmos",
    "To avoid contractual ambiguities, we should define each technical term.",
    "Para + personal infinitive.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-22",
    "O fato de eles discordarem da metodologia não invalida a boa-fé do debate.",
    "discordarem",
    "The fact that they disagree with the methodology does not invalidate good-faith debate.",
    "O fato de + personal infinitive.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-23",
    "Antes de adotarmos uma norma definitiva, testaremos o protocolo em três hospitais.",
    "adotarmos",
    "Before adopting a definitive standard, we will test the protocol in three hospitals.",
    "Antes de + personal infinitive.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-24",
    "Longe de resolverem o gargalo, as medidas paliativas apenas adiaram o ajuste.",
    "resolverem",
    "Far from resolving the bottleneck, palliative measures merely postponed the adjustment.",
    "Gargalo = bottleneck.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-25",
    "Em vez de disputarem verbas escassas, as duas fundações uniram esforços.",
    "disputarem",
    "Instead of competing for scarce funds, the two foundations joined forces.",
    "Verba = public/institutional funds.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-26",
    "Basta observarmos a curva demográfica para antecipar a pressão previdenciária.",
    "observarmos",
    "We need only observe the demographic curve to anticipate pension pressure.",
    "Previdenciário = pension/social security.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-27",
    "A hipótese de os arquivos terem sido extraviados causou apreensão.",
    "terem sido extraviados",
    "The hypothesis that the files had been misplaced caused apprehension.",
    "Passive compound personal infinitive.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-28",
    "Não obstante terem apresentado recursos sólidos, o pedido foi indeferido.",
    "terem apresentado",
    "Notwithstanding having submitted solid appeals, the request was denied.",
    "Indeferir = deny/reject (legal).",
    "Infinitivo Pessoal"
  ],
  [
    "pt-c1-29",
    "Conquanto os indicadores tenham melhorado, o desemprego juvenil preocupa.",
    "Conquanto",
    "Although the indicators have improved, youth unemployment is concerning.",
    "Conquanto (= embora) + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-30",
    "Não há evidência empírica que sustente uma conclusão tão taxativa.",
    "sustente",
    "There is no empirical evidence that supports such a sweeping conclusion.",
    "Negated antecedent + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-31",
    "Raros são os ensaios que consigam sintetizar rigor analítico e leveza.",
    "consigam",
    "Rare are the essays that manage to synthesize analytical rigor and lightness.",
    "Restrictive antecedent + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-32",
    "Qualquer que seja o desfecho das eleições, a agenda climática persistirá.",
    "Qualquer que seja",
    "Whatever the outcome of the elections may be, the climate agenda will persist.",
    "Desfecho = outcome.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-33",
    "Seja qual for a abordagem escolhida, a ética deve balizar o experimento.",
    "Seja qual for",
    "Whichever approach is chosen, ethics must guide the experiment.",
    "Balizar = guide/set boundaries for.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-34",
    "Por mais convincentes que pareçam as projeções, convém testar cenários adversos.",
    "pareçam",
    "However convincing the projections may seem, it is wise to stress-test adverse scenarios.",
    "Por mais... que + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-35",
    "Talvez jamais venhamos a saber o destino exato daquele manuscrito perdido.",
    "venhamos",
    "Perhaps we will never come to know the exact fate of that lost manuscript.",
    "Vir a + inf. in subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-36",
    "Oxalá as negociações bilaterais culminem num acordo duradouro e equitativo.",
    "culminem",
    "May the bilateral negotiations culminate in a lasting and equitable agreement.",
    "Oxalá + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-37",
    "Ainda que se multipliquem os sensores, a interpretação crítica continua humana.",
    "multipliquem",
    "Even if sensors multiply, critical interpretation remains human.",
    "Multiplicar → multipliquem.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-38",
    "Desde que se respeitem os prazos legais, o recurso será apreciado.",
    "respeitem",
    "Provided that legal deadlines are respected, the appeal will be heard.",
    "Desde que (\"provided that\") + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-39",
    "Contanto que haja transparência orçamentária, o conselho aprova o aditivo.",
    "Contanto que",
    "So long as there is budgetary transparency, the board approves the addendum.",
    "Contanto que = provided that.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-40",
    "Salvo se ocorrer força maior, a audiência acontecerá na data aprazada.",
    "ocorrer",
    "Unless force majeure occurs, the hearing will take place on the scheduled date.",
    "Salvo se + futuro do subjuntivo.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-41",
    "A menos que surjam novos indícios, o inquérito será arquivado em breve.",
    "surjam",
    "Unless new clues emerge, the inquiry will be shelved soon.",
    "Indício = clue/circumstantial evidence.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-42",
    "Não me parece que o regulamento vigente contemple esse caso específico.",
    "contemple",
    "It does not seem to me that the current regulation covers this specific case.",
    "Negated opinion + subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-43",
    "Importa que as universidades fomentem pesquisa básica sem pressões imediatistas.",
    "fomentem",
    "It matters that universities foster basic research without short-term pressures.",
    "Fomentar = foster/promote.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-44",
    "Temia-se que a estiagem prolongada comprometesse o abastecimento hídrico.",
    "comprometesse",
    "It was feared that the prolonged drought would compromise water supply.",
    "Estiagem = drought/dry spell.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-45",
    "Era inconcebível que um acervo tão valioso permanecesse sem climatização.",
    "permanecesse",
    "It was inconceivable that such a valuable archive remained without climate control.",
    "Acervo = collection/archive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-46",
    "Para que o laudo seja inequívoco, convém padronizar a terminologia descritiva.",
    "inequívoco",
    "For the report to be unambiguous, it is advisable to standardize descriptive terminology.",
    "Inequívoco = unambiguous.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-47",
    "Embora o texto houvesse sido revisado, escapou uma gralha na nota de rodapé.",
    "houvesse sido",
    "Although the text had been proofread, a typo slipped into the footnote.",
    "Gralha = typo (especially PT).",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-48",
    "Caso venham a surgir divergências, recorreremos à mediação independente.",
    "venham a surgir",
    "Should divergences come to arise, we will resort to independent mediation.",
    "Compound periphrasis in subjunctive.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-49",
    "Antes que se encerre o exercício fiscal, publicaremos o balanço auditado.",
    "encerre",
    "Before the fiscal year closes, we will publish the audited balance sheet.",
    "Balanço = balance sheet.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-50",
    "Sem que se articulem transporte e habitação, a metrópole seguirá congestionada.",
    "articulem",
    "Without coordinating transit and housing, the metropolis will remain congested.",
    "Articular = coordinate/link.",
    "Compound Subjunctive"
  ],
  [
    "pt-c1-51",
    "Dir-se-ia que a cidade inteira desacelerou durante a manhã de domingo.",
    "Dir-se-ia",
    "One might say that the entire city slowed down during Sunday morning.",
    "Classic conditional mesóclise.",
    "Mesóclise"
  ],
  [
    "pt-c1-52",
    "Far-se-á uma avaliação independente de impacto antes da segunda fase.",
    "Far-se-á",
    "An independent impact assessment will be carried out before phase two.",
    "Future mesóclise of fazer + se.",
    "Mesóclise"
  ],
  [
    "pt-c1-53",
    "Dar-lhe-ei uma resposta definitiva assim que o conselho se pronunciar.",
    "Dar-lhe-ei",
    "I will give you a final answer as soon as the council weighs in.",
    "Future mesóclise of dar + lhe.",
    "Mesóclise"
  ],
  [
    "pt-c1-54",
    "Realizar-se-ão em outubro as jornadas internacionais de radiologia.",
    "Realizar-se-ão",
    "The international radiology symposia will be held in October.",
    "Plural future mesóclise.",
    "Mesóclise"
  ],
  [
    "pt-c1-55",
    "Entregar-nos-iam os relatórios completos caso solicitássemos por ofício.",
    "Entregar-nos-iam",
    "They would hand us the full reports if we requested by formal memo.",
    "Conditional mesóclise with nos.",
    "Mesóclise"
  ],
  [
    "pt-c1-56",
    "Concluir-se-á a restauração da cúpula até o centenário do edifício.",
    "Concluir-se-á",
    "Restoration of the dome will be completed by the building's centenary.",
    "Future mesóclise.",
    "Mesóclise"
  ],
  [
    "pt-c1-57",
    "Tornar-se-ia impraticável manter o serviço sem atualização tecnológica.",
    "Tornar-se-ia",
    "It would become impractical to maintain the service without tech upgrades.",
    "Conditional mesóclise.",
    "Mesóclise"
  ],
  [
    "pt-c1-58",
    "Ver-se-á em breve se a reforma tributária simplifica de fato a arrecadação.",
    "Ver-se-á",
    "It will soon be seen whether the tax reform truly simplifies revenue collection.",
    "Arrecadação = tax collection.",
    "Mesóclise"
  ],
  [
    "pt-c1-59",
    "A implementação gradual reduziu atritos operacionais entre departamentos.",
    "implementação",
    "Gradual implementation reduced operational friction between departments.",
    "Nominalization (-ção).",
    "Nominalization"
  ],
  [
    "pt-c1-60",
    "O aprimoramento contínuo do protocolo elevou a confiabilidade dos exames.",
    "aprimoramento",
    "Continuous refinement of the protocol raised exam reliability.",
    "Nominalization (-mento).",
    "Nominalization"
  ],
  [
    "pt-c1-61",
    "A abrangência do levantamento permite comparações entre todas as macrorregiões.",
    "abrangência",
    "The scope of the survey allows comparisons across all macro-regions.",
    "Abrangência = scope/reach.",
    "Nominalization"
  ],
  [
    "pt-c1-62",
    "Questiona-se a viabilidade econômica de manter rotas aéreas deficitárias.",
    "viabilidade",
    "The economic viability of maintaining loss-making air routes is questioned.",
    "Viabilidade = viability.",
    "Nominalization"
  ],
  [
    "pt-c1-63",
    "A pertinência das observações levou a comissão a reescrever o parecer.",
    "pertinência",
    "The relevance of the observations led the committee to rewrite the opinion.",
    "Parecer = formal expert opinion.",
    "Nominalization"
  ],
  [
    "pt-c1-64",
    "O monitoramento por satélite detectou focos de incêndio em tempo real.",
    "monitoramento",
    "Satellite monitoring detected fire hotspots in real time.",
    "BR monitoramento / PT monitorização.",
    "Nominalization"
  ],
  [
    "pt-c1-65",
    "A desburocratização dos registros agilizou a abertura de pequenas empresas.",
    "desburocratização",
    "Cutting red tape in registries sped up opening small businesses.",
    "Compact C1 nominalization.",
    "Nominalization"
  ],
  [
    "pt-c1-66",
    "A interoperabilidade entre prontuários eletrônicos evita exames repetidos.",
    "prontuários",
    "Interoperability between electronic health records avoids repeat exams.",
    "Prontuário = medical chart/record.",
    "Clinical"
  ],
  [
    "pt-c1-67",
    "O laudo tomográfico descreveu nódulo pulmonar solitário de contornos regulares.",
    "laudo",
    "The CT report described a solitary pulmonary nodule with smooth margins.",
    "Laudo = diagnostic imaging report.",
    "Clinical"
  ],
  [
    "pt-c1-68",
    "Não se evidenciaram sinais de derrame pleural ou consolidação parenquimatosa.",
    "derrame pleural",
    "No signs of pleural effusion or parenchymal consolidation were evidenced.",
    "Clinical radiology phrasing.",
    "Clinical"
  ],
  [
    "pt-c1-69",
    "Recomenda-se controle evolutivo por ressonância magnética em seis meses.",
    "ressonância magnética",
    "Follow-up monitoring by MRI in six months is recommended.",
    "Controle evolutivo = follow-up.",
    "Clinical"
  ],
  [
    "pt-c1-70",
    "O achado incidental exige correlação com o quadro clínico e laboratorial.",
    "achado incidental",
    "The incidental finding requires correlation with clinical and lab findings.",
    "Core clinical communication.",
    "Clinical"
  ],
  [
    "pt-c1-71",
    "A biópsia guiada por ultrassonografia confirmou lesão de natureza benigna.",
    "ultrassonografia",
    "Ultrasound-guided biopsy confirmed a benign lesion.",
    "BR ultrassonografia / PT ecografia.",
    "Clinical"
  ],
  [
    "pt-c1-72",
    "O diagnóstico diferencial inclui causas inflamatórias, infecciosas e vasculares.",
    "diagnóstico diferencial",
    "The differential diagnosis includes inflammatory, infectious, and vascular causes.",
    "Differential diagnosis.",
    "Clinical"
  ],
  [
    "pt-c1-73",
    "O paciente evoluiu sem intercorrências no pós-operatório imediato.",
    "intercorrências",
    "The patient progressed without complications in the immediate post-op period.",
    "Intercorrência = clinical complication/event.",
    "Clinical"
  ],
  [
    "pt-c1-74",
    "A administração de contraste endovenoso permitiu melhor caracterização vascular.",
    "contraste",
    "Intravenous contrast administration enabled better vascular characterization.",
    "Radiology terminology.",
    "Clinical"
  ],
  [
    "pt-c1-75",
    "O encaminhamento precoce ao especialista reduziu a taxa de internação.",
    "encaminhamento",
    "Early referral to a specialist reduced the hospitalization rate.",
    "Encaminhamento = medical referral.",
    "Clinical"
  ],
  [
    "pt-c1-76",
    "A adesão terapêutica melhora quando o médico explica o tratamento sem jargão.",
    "adesão",
    "Treatment adherence improves when the physician explains therapy without jargon.",
    "Adesão terapêutica = adherence.",
    "Clinical"
  ],
  [
    "pt-c1-77",
    "A triagem eficiente no pronto-socorro prioriza pacientes com risco agudo.",
    "pronto-socorro",
    "Efficient ER triage prioritizes patients at acute risk.",
    "BR pronto-socorro / PT urgências.",
    "Clinical"
  ],
  [
    "pt-c1-78",
    "O ensaio clínico duplo-cego avaliou eficácia e perfil de segurança do fármaco.",
    "duplo-cego",
    "The double-blind clinical trial assessed the drug's efficacy and safety profile.",
    "Fármaco = pharmaceutical/drug.",
    "Clinical"
  ],
  [
    "pt-c1-79",
    "Os exames seriados demonstraram estabilidade completa das dimensões da lesão.",
    "estabilidade",
    "Serial exams demonstrated complete stability of the lesion's dimensions.",
    "Clinical follow-up phrasing.",
    "Clinical"
  ],
  [
    "pt-c1-80",
    "Convém solicitar os exames prévios para comparação evolutiva rigorosa.",
    "prévios",
    "It is advisable to request prior exams for rigorous longitudinal comparison.",
    "Exames prévios = prior studies.",
    "Clinical"
  ],
  [
    "pt-c1-81",
    "Deve ter havido uma falha na sincronização dos servidores durante a madrugada.",
    "Deve ter havido",
    "There must have been a server sync failure during the early morning hours.",
    "Epistemic past inference.",
    "Modality"
  ],
  [
    "pt-c1-82",
    "O tempo há de confirmar a solidez dessas reformas estruturais.",
    "há de",
    "Time is bound to confirm the soundness of these structural reforms.",
    "Haver de = confident projection.",
    "Modality"
  ],
  [
    "pt-c1-83",
    "A medida poderá vir a reduzir em quinze por cento o consumo de água.",
    "poderá vir a",
    "The measure may eventually reduce water consumption by fifteen percent.",
    "Cautious double epistemic hedge.",
    "Modality"
  ],
  [
    "pt-c1-84",
    "Tudo leva a crer que a inflação de serviços arrefeça no segundo semestre.",
    "arrefeça",
    "Everything leads one to believe that service inflation will cool in the second half.",
    "Arrefecer = cool down/subside.",
    "Modality"
  ],
  [
    "pt-c1-85",
    "É plausível que o manuscrito date da segunda metade do século XVII.",
    "plausível",
    "It is plausible that the manuscript dates from the second half of the 17th century.",
    "Epistemic adjective + subjunctive.",
    "Modality"
  ],
  [
    "pt-c1-86",
    "Ao que tudo indica, o comitê divulgará as diretrizes revisadas em novembro.",
    "Ao que tudo indica",
    "By all indications, the committee will release the revised guidelines in November.",
    "Journalistic hedging phrase.",
    "Modality"
  ],
  [
    "pt-c1-87",
    "Não se pode descartar a hipótese de uma revisão normativa ainda este ano.",
    "descartar",
    "One cannot rule out the hypothesis of a regulatory revision still this year.",
    "Descartar = rule out/discard.",
    "Modality"
  ],
  [
    "pt-c1-88",
    "Presume-se que a obra tenha sido encomendada por um mecenas portuense.",
    "Presume-se",
    "It is presumed that the work was commissioned by a Porto patron.",
    "Mecenas = arts patron.",
    "Modality"
  ],
  [
    "pt-c1-89",
    "É lícito supor que fatores culturais também influenciaram a resposta.",
    "lícito",
    "It is reasonable/permissible to suppose that cultural factors also shaped the response.",
    "Lícito = permissible/warranted.",
    "Modality"
  ],
  [
    "pt-c1-90",
    "A rigor, nenhum modelo estatístico captura todas as variáveis comportamentais.",
    "A rigor",
    "Strictly speaking, no statistical model captures all behavioral variables.",
    "A rigor = strictly speaking.",
    "Modality"
  ],
  [
    "pt-c1-91",
    "Naquela época ele ainda não compreendera o alcance real da sua descoberta.",
    "compreendera",
    "At that time he had not yet grasped the real scope of his discovery.",
    "Literary synthetic pluperfect.",
    "Literary Tenses"
  ],
  [
    "pt-c1-92",
    "Voltou à ilha onde crescera e encontrou o farol intacto sobre o rochedo.",
    "crescera",
    "He returned to the island where he had grown up and found the lighthouse intact on the crag.",
    "Rochedo = crag/rock cliff.",
    "Literary Tenses"
  ],
  [
    "pt-c1-93",
    "Jamais vira o rio Amazonas tão largo quanto naquela manhã de cheia.",
    "vira",
    "She had never seen the Amazon River so wide as on that flood-season morning.",
    "Ver → viram → vira.",
    "Literary Tenses"
  ],
  [
    "pt-c1-94",
    "Recordou a promessa que fizera ao mestre antes de embarcar para Lisboa.",
    "fizera",
    "He recalled the promise he had made to his mentor before sailing for Lisbon.",
    "Fazer → fizeram → fizera.",
    "Literary Tenses"
  ],
  [
    "pt-c1-95",
    "O viajante anotou no diário tudo o que ouvira nas conversas de cais.",
    "ouvira",
    "The traveler noted in his diary everything he had heard in harbor conversations.",
    "Ouvir → ouviram → ouvira.",
    "Literary Tenses"
  ],
  [
    "pt-c1-96",
    "Nem mesmo os arquitetos mais ousados haviam imaginado tamanha repercussão.",
    "tamanha",
    "Not even the boldest architects had imagined such great repercussion.",
    "Tamanha = so great / such.",
    "Literary Tenses"
  ],
  [
    "pt-c1-97",
    "Ela releu o rascunho que redigira às pressas durante a viagem de trem.",
    "redigira",
    "She reread the draft she had penned in a hurry during the train ride.",
    "Redigir = draft/compose.",
    "Literary Tenses"
  ],
  [
    "pt-c1-98",
    "A praça onde outrora funcionara o mercado tornou-se um jardim silencioso.",
    "outrora",
    "The square where the market had once operated became a quiet garden.",
    "Outrora = formerly/in times past.",
    "Literary Tenses"
  ],
  [
    "pt-c1-99",
    "Convenhamos que a transição digital ocorreu mais depressa do que se previa.",
    "Convenhamos",
    "Let us admit that the digital transition occurred faster than foreseen.",
    "Rhetorical invitation to agree.",
    "Rhetoric"
  ],
  [
    "pt-c1-100",
    "Diga-se de passagem, o relatório paralelo trouxe dados ainda mais incisivos.",
    "Diga-se de passagem",
    "Incidentally, the parallel report brought even more incisive data.",
    "Parenthetical rhetorical aside.",
    "Rhetoric"
  ],
  [
    "pt-c1-101",
    "Longe de encerrar a polêmica, o comunicado oficial apenas a acirrou.",
    "acirrou",
    "Far from ending the controversy, the official statement only intensified it.",
    "Acirrar = intensify/sharpen.",
    "Rhetoric"
  ],
  [
    "pt-c1-102",
    "Não passa despercebido o contraste entre o discurso solene e a prática tímida.",
    "despercebido",
    "The contrast between solemn rhetoric and timid practice does not go unnoticed.",
    "Passar despercebido = go unnoticed.",
    "Rhetoric"
  ],
  [
    "pt-c1-103",
    "A ironia fina do editorial desarmou até os críticos mais ferrenhos.",
    "ferrenhos",
    "The editorial's subtle irony disarmed even the staunchest critics.",
    "Ferrenho = staunch/fierce.",
    "Rhetoric"
  ],
  [
    "pt-c1-104",
    "Sob a aparência de neutralidade técnica, o texto esconde escolhas valorativas.",
    "valorativas",
    "Beneath the guise of technical neutrality, the text hides value-laden choices.",
    "Rhetorical analysis.",
    "Rhetoric"
  ],
  [
    "pt-c1-105",
    "Cumpre indagar se a solução proposta ataca a causa ou apenas o sintoma.",
    "indagar",
    "We must ask whether the proposed solution tackles the cause or merely the symptom.",
    "Indagar = inquire/question.",
    "Rhetoric"
  ],
  [
    "pt-c1-106",
    "A metáfora escolhida pelo cronista ilumina com humor a burocracia cotidiana.",
    "ilumina",
    "The metaphor chosen by the chronicler illuminates everyday bureaucracy with humor.",
    "Cronista = newspaper essayist.",
    "Rhetoric"
  ],
  [
    "pt-c1-107",
    "O autor recorre à hipérbole deliberada para ridicularizar modismos vazios.",
    "modismos",
    "The author resorts to deliberate hyperbole to ridicule empty fads.",
    "Modismo = fad/trend.",
    "Rhetoric"
  ],
  [
    "pt-c1-108",
    "É sintomático que o debate tenha ignorado justamente quem vive o problema.",
    "sintomático",
    "It is telling/symptomatic that the debate ignored precisely those living the problem.",
    "Sintomático = telling/symptomatic.",
    "Rhetoric"
  ],
  [
    "pt-c1-109",
    "O parecerista rebateu ponto a ponto as objeções metodológicas da banca.",
    "rebateu",
    "The reviewer countered the panel's methodological objections point by point.",
    "Rebater = rebut/counter.",
    "Rhetoric"
  ],
  [
    "pt-c1-110",
    "Sem meias palavras, a cientista alertou para a urgência do financiamento.",
    "Sem meias palavras",
    "Without mincing words, the scientist warned of the urgency of funding.",
    "Idiom: bluntly/directly.",
    "Rhetoric"
  ],
  [
    "pt-c1-111",
    "O artigo evita o tom panfletário e prefere persuadir pela força dos números.",
    "panfletário",
    "The article avoids a propagandistic tone and prefers persuading by force of numbers.",
    "Panfletário = polemical/pamphleteering.",
    "Rhetoric"
  ],
  [
    "pt-c1-112",
    "A retórica inflamada raramente sobrevive ao escrutínio sereno dos arquivos.",
    "escrutínio",
    "Inflamed rhetoric rarely survives the calm scrutiny of the archives.",
    "Escrutínio = scrutiny/ballot.",
    "Rhetoric"
  ],
  [
    "pt-c1-113",
    "Há uma lacuna evidente entre o que a lei proclama e o que o orçamento financia.",
    "lacuna",
    "There is an evident gap between what the law proclaims and what the budget funds.",
    "Lacuna = gap/lacuna.",
    "Rhetoric"
  ],
  [
    "pt-c1-114",
    "O silêncio da diretoria diante das perguntas soou mais eloquente que mil notas.",
    "eloquente",
    "The board's silence in face of the questions rang more eloquent than a thousand memos.",
    "Eloquente = eloquent.",
    "Rhetoric"
  ],
  [
    "pt-c1-115",
    "A própria cronologia dos fatos desmente a versão apresentada inicialmente.",
    "desmente",
    "The very chronology of the facts contradicts the version initially presented.",
    "Desmentir = refute/deny.",
    "Rhetoric"
  ],
  [
    "pt-c1-116",
    "Para além das manchetes alarmistas, os números mostram um quadro nuançado.",
    "nuançado",
    "Beyond alarmist headlines, the numbers show a nuanced picture.",
    "Nuançado = nuanced.",
    "Rhetoric"
  ],
  [
    "pt-c1-117",
    "A concisão do ensaio potencializa cada argumento sem fatigar o leitor.",
    "concisão",
    "The essay's concision amplifies each argument without fatiguing the reader.",
    "Concisão = concision.",
    "Rhetoric"
  ],
  [
    "pt-c1-118",
    "Não basta enunciar princípios nobres; é preciso instituir métricas verificáveis.",
    "enunciar",
    "It is not enough to state noble principles; one must institute verifiable metrics.",
    "Enunciar = state/formulate.",
    "Rhetoric"
  ],
  [
    "pt-c1-119",
    "O texto oscila habilmente entre o rigor documental e o lirismo memorialista.",
    "lirismo",
    "The text shifts skillfully between documentary rigor and memoir lyricism.",
    "Lirismo = lyricism.",
    "Rhetoric"
  ],
  [
    "pt-c1-120",
    "A lucidez da análise reside na recusa a respostas binárias e simplistas.",
    "binárias",
    "The lucidity of the analysis lies in refusing binary, simplistic answers.",
    "Binário = binary.",
    "Rhetoric"
  ],
  [
    "pt-c1-121",
    "O argumento circular desmorona assim que examinamos sua premissa oculta.",
    "premissa",
    "The circular argument collapses as soon as we examine its hidden premise.",
    "Premissa = premise.",
    "Rhetoric"
  ],
  [
    "pt-c1-122",
    "A imprensa investigativa desempenha papel insubstituível na vida republicana.",
    "insubstituível",
    "Investigative journalism plays an irreplaceable role in republican life.",
    "Insubstituível = irreplaceable.",
    "Society"
  ],
  [
    "pt-c1-123",
    "A liberdade de cátedra garante que a pesquisa avance sem censura ideológica.",
    "cátedra",
    "Academic freedom ensures research advances without ideological censorship.",
    "Liberdade de cátedra = academic freedom.",
    "Society"
  ],
  [
    "pt-c1-124",
    "O diálogo interdisciplinar fecundou soluções impossíveis dentro de um só campo.",
    "interdisciplinar",
    "Interdisciplinary dialogue yielded solutions impossible within a single field.",
    "Fecundar = fertilize/generate.",
    "Science"
  ],
  [
    "pt-c1-125",
    "A transparência algorítmica tornou-se tema central nos parlamentos europeus.",
    "algorítmica",
    "Algorithmic transparency has become a central theme in European parliaments.",
    "Modern policy register.",
    "Technology"
  ],
  [
    "pt-c1-126",
    "A gente vai se encontrar na esquina da livraria lá pelas seis, tá?",
    "A gente",
    "We're going to meet at the bookstore corner around six, okay?",
    "Colloquial BR: a gente = nós (+ 3sg verb).",
    "Colloquial BR"
  ],
  [
    "pt-c1-127",
    "Cadê aquele caderno azul que estava aqui em cima da escrivaninha?",
    "Cadê",
    "Where is that blue notebook that was right here on the desk?",
    "Universal Brazilian spoken \"where is\".",
    "Colloquial BR"
  ],
  [
    "pt-c1-128",
    "Uai, não sabia que você também tinha morado em Belo Horizonte!",
    "Uai",
    "Well hey, I didn't know you had also lived in Belo Horizonte!",
    "Signature Minas Gerais interjection.",
    "Regionalisms"
  ],
  [
    "pt-c1-129",
    "Oxente, pode entrar que o café acabou de sair bem quentinho!",
    "Oxente",
    "Come on in, the coffee just came out piping hot!",
    "Warm Northeastern Brazilian interjection.",
    "Regionalisms"
  ],
  [
    "pt-c1-130",
    "Bah, que frio gostoso faz na serra gaúcha durante o inverno!",
    "Bah",
    "Man, what a pleasant chill there is in the Rio Grande do Sul highlands in winter!",
    "Signature Gaúcho interjection.",
    "Regionalisms"
  ],
  [
    "pt-c1-131",
    "O trânsito hoje estava parado demais, né? Ainda bem que vim de metrô.",
    "né",
    "Traffic today was way too jammed, right? Good thing I took the subway.",
    "Né = não é? (ubiquitous BR tag).",
    "Colloquial BR"
  ],
  [
    "pt-c1-132",
    "Beleza, então combinamos tudo direitinho para o sábado de manhã!",
    "Beleza",
    "Awesome/sounds good, then we'll arrange everything neatly for Saturday morning!",
    "Colloquial BR agreement.",
    "Colloquial BR"
  ],
  [
    "pt-c1-133",
    "Que ideia tão gira, vamos já reservar os bilhetes para o concerto!",
    "gira",
    "What a lovely/cool idea, let's book the concert tickets right away!",
    "Classic European Portuguese adjective.",
    "Dialect"
  ],
  [
    "pt-c1-134",
    "Este novo espaço cultural junto ao Tejo é mesmo fixe.",
    "fixe",
    "This new cultural space by the Tagus is really cool.",
    "Classic PT-PT colloquial \"cool\".",
    "Dialect"
  ],
  [
    "pt-c1-135",
    "Em Angola e Moçambique, a oralidade vibrante renova constantemente a literatura.",
    "oralidade",
    "In Angola and Mozambique, vibrant oral tradition constantly renews literature.",
    "CPLP literary perspective.",
    "CPLP"
  ],
  [
    "pt-c1-136",
    "A morna cabo-verdiana carrega uma doçura melancólica que ecoa pelo Atlântico.",
    "morna",
    "Cape Verdean morna carries a melancholic sweetness that echoes across the Atlantic.",
    "Genre immortalized by Cesária Évora.",
    "CPLP"
  ],
  [
    "pt-c1-137",
    "A CPLP promove intercâmbio acadêmico e cooperação diplomática entre oito nações.",
    "intercâmbio",
    "The CPLP promotes academic exchange and diplomatic cooperation among eight nations.",
    "Intercâmbio = exchange.",
    "CPLP"
  ],
  [
    "pt-c1-138",
    "Compreendo integralmente a sua ressalva; ainda assim, sugiro mantermos o escopo.",
    "ressalva",
    "I fully understand your caveat; even so, I suggest we keep the scope.",
    "Ressalva = caveat/reservation.",
    "Diplomacy"
  ],
  [
    "pt-c1-139",
    "Permita-me apresentar uma contraproposta que contemple as prioridades de ambos.",
    "contraproposta",
    "Allow me to present a counterproposal that addresses both parties' priorities.",
    "Tactful executive phrasing.",
    "Diplomacy"
  ],
  [
    "pt-c1-140",
    "Ficamos alinhados quanto às entregas críticas desta primeira etapa?",
    "alinhados",
    "Are we aligned regarding the critical deliverables of this first phase?",
    "Corporate alignment phrase.",
    "Diplomacy"
  ],
  [
    "pt-c1-141",
    "Propomos um cronograma escalonado para mitigar riscos de transição.",
    "escalonado",
    "We propose a phased schedule to mitigate transition risks.",
    "Escalonado = phased/staggered.",
    "Diplomacy"
  ],
  [
    "pt-c1-142",
    "As delegações alcançaram um entendimento construtivo após três dias de negociação.",
    "entendimento",
    "The delegations reached a constructive understanding after three days of negotiation.",
    "Entendimento = understanding/agreement.",
    "Diplomacy"
  ],
  [
    "pt-c1-143",
    "Convém formalizar em ata todos os compromissos assumidos nesta sessão.",
    "em ata",
    "It is advisable to record in the minutes all commitments made in this session.",
    "Ata = official meeting minutes.",
    "Diplomacy"
  ],
  [
    "pt-c1-144",
    "Nossa posição permanece flexível quanto aos prazos, mas firme quanto à qualidade.",
    "flexível",
    "Our position remains flexible on timelines, yet firm on quality.",
    "Balanced negotiation framing.",
    "Diplomacy"
  ],
  [
    "pt-c1-145",
    "Antes de encerrarmos a pauta, gostaria de franquear a palavra aos parceiros.",
    "franquear",
    "Before closing the agenda, I would like to open the floor to our partners.",
    "Franquear a palavra = yield/open the floor.",
    "Diplomacy"
  ],
  [
    "pt-c1-146",
    "A mediação diplomática evitou o impasse e preservou o canal de diálogo.",
    "impasse",
    "Diplomatic mediation avoided deadlock and preserved the channel of dialogue.",
    "Impasse = deadlock/stalemate.",
    "Diplomacy"
  ],
  [
    "pt-c1-147",
    "O memorando de entendimento estabelece diretrizes claras de governança conjunta.",
    "governança",
    "The memorandum of understanding sets clear guidelines for joint governance.",
    "Governança = governance.",
    "Diplomacy"
  ],
  [
    "pt-c1-148",
    "O tropicalismo promoveu uma síntese audaciosa entre cultura popular e vanguarda.",
    "vanguarda",
    "Tropicalismo promoted a bold synthesis between popular culture and avant-garde.",
    "Cultural criticism.",
    "Culture"
  ],
  [
    "pt-c1-149",
    "A Semana de Arte Moderna de 1922 marcou uma ruptura estética decisiva no Brasil.",
    "ruptura",
    "The 1922 Modern Art Week marked a decisive aesthetic break in Brazil.",
    "Ruptura = rupture/break.",
    "Culture"
  ],
  [
    "pt-c1-150",
    "O cinema novo brasileiro levou às telas o sertão com câmera na mão e ideia na cabeça.",
    "sertão",
    "Brazilian Cinema Novo brought the backlands to screens with handheld camera and fierce vision.",
    "Sertão = Northeastern semi-arid backlands.",
    "Culture"
  ],
  [
    "pt-c1-151",
    "A arquitetura contemporânea portuguesa alia sobriedade geométrica e luz natural.",
    "sobriedade",
    "Contemporary Portuguese architecture combines geometric sobriety and natural light.",
    "Sobriedade = restraint/sobriety.",
    "Culture"
  ],
  [
    "pt-c1-152",
    "O diálogo intertextual enriquece a leitura quando reconhecemos os ecos clássicos.",
    "intertextual",
    "Intertextual dialogue enriches reading when we recognize classical echoes.",
    "Literary criticism.",
    "Culture"
  ],
  [
    "pt-c1-153",
    "A curadoria da bienal destacou artistas indígenas e quilombolas em pé de igualdade.",
    "em pé de igualdade",
    "The biennial's curation spotlighted Indigenous and Quilombola artists on equal footing.",
    "Em pé de igualdade = on equal footing.",
    "Culture"
  ],
  [
    "pt-c1-154",
    "O ensaio fotografa a tensão entre preservação patrimonial e especulação imobiliária.",
    "especulação",
    "The essay captures the tension between heritage preservation and real-estate speculation.",
    "Especulação imobiliária = real estate speculation.",
    "Society"
  ],
  [
    "pt-c1-155",
    "A acústica da sala de concertos permite ouvir até o sopro mais sutil da flauta.",
    "sutil",
    "The concert hall's acoustics let you hear even the subtlest breath of the flute.",
    "Sutil = subtle.",
    "Culture"
  ],
  [
    "pt-c1-156",
    "O romance estabelece um contraponto magistral entre memória íntima e história política.",
    "contraponto",
    "The novel establishes a masterly counterpoint between intimate memory and political history.",
    "Contraponto = counterpoint.",
    "Culture"
  ],
  [
    "pt-c1-157",
    "A obra resiste a interpretações apressadas e recompensa cada releitura atenta.",
    "releitura",
    "The work resists hasty interpretations and rewards every attentive rereading.",
    "Releitura = rereading.",
    "Culture"
  ],
  [
    "pt-c1-158",
    "O museu digitalizou cartas inéditas que lançam nova luz sobre o período.",
    "inéditas",
    "The museum digitized previously unpublished letters that shed new light on the period.",
    "Inédito = unpublished/unprecedented.",
    "Culture"
  ],
  [
    "pt-c1-159",
    "A reforma ortográfica manteve intactas as diferenças lexicais entre Brasil e Portugal.",
    "lexicais",
    "The orthographic reform left lexical differences between Brazil and Portugal intact.",
    "Lexical → lexicais.",
    "Language"
  ],
  [
    "pt-c1-160",
    "A etimologia revela influências árabes em palavras como azeite, alface e armazém.",
    "etimologia",
    "Etymology reveals Arabic influences in words like olive oil, lettuce, and warehouse.",
    "Over 1,000 Portuguese words come from Arabic!",
    "Language"
  ],
  [
    "pt-c1-161",
    "Vocábulos de origem tupi batizam rios, frutas e cidades por todo o território brasileiro.",
    "batizam",
    "Words of Tupi origin name rivers, fruits, and cities across the entire Brazilian territory.",
    "E.g. abacaxi, maracujá, Ipanema, Paraná.",
    "Language"
  ],
  [
    "pt-c1-162",
    "A contribuição das línguas africanas moldou profundamente o léxico e a prosódia do Brasil.",
    "prosódia",
    "The contribution of African languages deeply shaped Brazil's lexicon and prosody.",
    "Prosódia = speech rhythm/intonation.",
    "Language"
  ],
  [
    "pt-c1-163",
    "O domínio da colocação pronominal varia entre a fala espontânea e a redação formal.",
    "colocação",
    "Command of pronoun placement varies between spontaneous speech and formal writing.",
    "Colocação pronominal = clitic placement.",
    "Language"
  ],
  [
    "pt-c1-164",
    "A polissemia de certos verbos como \"dar\" e \"ficar\" surpreende quem vem do inglês.",
    "polissemia",
    "The polysemy of certain verbs like dar and ficar surprises learners coming from English.",
    "Polissemia = multiple meanings.",
    "Language"
  ],
  [
    "pt-c1-165",
    "O empréstimo linguístico convive naturalmente com neologismos criativos do português.",
    "empréstimo",
    "Linguistic borrowing coexists naturally with creative Portuguese neologisms.",
    "Empréstimo = loanword/loan.",
    "Language"
  ],
  [
    "pt-c1-166",
    "A regulação de plataformas digitais busca conciliar inovação com proteção de dados.",
    "conciliar",
    "Regulation of digital platforms seeks to reconcile innovation with data protection.",
    "Conciliar = reconcile.",
    "Technology"
  ],
  [
    "pt-c1-167",
    "A computação em nuvem reduziu barreiras de entrada para pequenas empresas de software.",
    "nuvem",
    "Cloud computing lowered barriers to entry for small software companies.",
    "Computação em nuvem = cloud computing.",
    "Technology"
  ],
  [
    "pt-c1-168",
    "A cibersegurança exige atualização constante diante de ameaças cada vez mais sofisticadas.",
    "ameaças",
    "Cybersecurity demands constant updating in the face of increasingly sophisticated threats.",
    "Ameaça = threat.",
    "Technology"
  ],
  [
    "pt-c1-169",
    "Modelos de linguagem treinados com acervos plurais preservam nuances regionais.",
    "plurais",
    "Language models trained on plural corpora preserve regional nuances.",
    "Plural → plurais.",
    "Technology"
  ],
  [
    "pt-c1-170",
    "A automação industrial desloca funções repetitivas e demanda requalificação profissional.",
    "requalificação",
    "Industrial automation displaces repetitive roles and calls for workforce reskilling.",
    "Requalificação = reskilling.",
    "Technology"
  ],
  [
    "pt-c1-171",
    "A descarbonização do transporte pesado permanece um dos gargalos mais complexos.",
    "descarbonização",
    "Decarbonizing heavy transport remains one of the most complex bottlenecks.",
    "Climate policy.",
    "Environment"
  ],
  [
    "pt-c1-172",
    "O mercado de créditos de carbono exige auditoria independente para evitar fraudes.",
    "auditoria",
    "The carbon credit market requires independent auditing to prevent fraud.",
    "Auditoria = audit.",
    "Environment"
  ],
  [
    "pt-c1-173",
    "A recuperação de pastagens degradadas pode ampliar a produção sem novos desmatamentos.",
    "pastagens",
    "Restoring degraded pastures can expand production without new deforestation.",
    "Pastagem = pasture.",
    "Environment"
  ],
  [
    "pt-c1-174",
    "Sistemas agroflorestais combinam árvores nativas com culturas de alto valor comercial.",
    "agroflorestais",
    "Agroforestry systems combine native trees with high-value commercial crops.",
    "Sustainable agriculture.",
    "Environment"
  ],
  [
    "pt-c1-175",
    "A gestão integrada de recursos hídricos previne crises de abastecimento em anos secos.",
    "hídricos",
    "Integrated water-resource management prevents supply crises in dry years.",
    "Recursos hídricos = water resources.",
    "Environment"
  ],
  [
    "pt-c1-176",
    "O licenciamento ambiental rigoroso equilibra obras de infraestrutura e conservação.",
    "licenciamento",
    "Rigorous environmental licensing balances infrastructure works and conservation.",
    "Licenciamento = licensing/permitting.",
    "Environment"
  ],
  [
    "pt-c1-177",
    "A economia circular projeta produtos pensando desde o início na desmontagem e reuso.",
    "reuso",
    "The circular economy designs products from the outset with disassembly and reuse in mind.",
    "Desmontagem = disassembly.",
    "Environment"
  ],
  [
    "pt-c1-178",
    "O investimento em ciência básica gera retornos incalculáveis ao longo de décadas.",
    "incalculáveis",
    "Investment in basic science generates incalculable returns over decades.",
    "Incalculável → incalculáveis.",
    "Science"
  ],
  [
    "pt-c1-179",
    "A revisão por pares continua sendo o filtro central da integridade científica.",
    "revisão por pares",
    "Peer review remains the central filter of scientific integrity.",
    "Revisão por pares = peer review.",
    "Science"
  ],
  [
    "pt-c1-180",
    "A reprodutibilidade dos experimentos distingue ciência robusta de achados casuais.",
    "reprodutibilidade",
    "Reproducibility of experiments distinguishes robust science from chance findings.",
    "Research methodology.",
    "Science"
  ],
  [
    "pt-c1-181",
    "O sequenciamento genômico acelerou a identificação de variantes virais em tempo recorde.",
    "sequenciamento",
    "Genomic sequencing accelerated identification of viral variants in record time.",
    "Biomedical vocabulary.",
    "Science"
  ],
  [
    "pt-c1-182",
    "A física quântica desafia a intuição cotidiana, mas sustenta tecnologias essenciais hoje.",
    "quântica",
    "Quantum physics defies everyday intuition, yet underpins essential technologies today.",
    "Sustentar = underpin/sustain.",
    "Science"
  ],
  [
    "pt-c1-183",
    "Observatórios no hemisfério sul oferecem janelas privilegiadas para o centro da galáxia.",
    "privilegiadas",
    "Observatories in the Southern Hemisphere offer privileged windows onto the galactic center.",
    "Hemisfério sul = Southern Hemisphere.",
    "Science"
  ],
  [
    "pt-c1-184",
    "A educação financeira na escola prepara cidadãos para decisões conscientes de crédito.",
    "crédito",
    "Financial education in school prepares citizens for informed credit decisions.",
    "Decision-making register.",
    "Economics"
  ],
  [
    "pt-c1-185",
    "A produtividade do trabalho cresce quando há investimento contínuo em capital humano.",
    "produtividade",
    "Labor productivity grows when there is ongoing investment in human capital.",
    "Economics register.",
    "Economics"
  ],
  [
    "pt-c1-186",
    "A estabilidade macroeconômica favorece investimentos produtivos de maturação longa.",
    "maturação",
    "Macroeconomic stability favors long-horizon productive investments.",
    "Maturação = maturation/payoff horizon.",
    "Economics"
  ],
  [
    "pt-c1-187",
    "Cadeias globais de suprimentos tornaram-se mais resilientes após a diversificação regional.",
    "suprimentos",
    "Global supply chains became more resilient after regional diversification.",
    "Cadeia de suprimentos = supply chain.",
    "Economics"
  ],
  [
    "pt-c1-188",
    "O microcrédito orientado impulsiona empreendedores em comunidades antes desassistidas.",
    "impulsiona",
    "Guided microcredit boosts entrepreneurs in previously underserved communities.",
    "Impulsionar = boost/propel.",
    "Economics"
  ],
  [
    "pt-c1-189",
    "A segurança jurídica é condição prévia para atrair projetos de infraestrutura sustentável.",
    "segurança jurídica",
    "Legal certainty is a precondition for attracting sustainable infrastructure projects.",
    "Segurança jurídica = legal certainty.",
    "Law"
  ],
  [
    "pt-c1-190",
    "O estatuto da entidade define atribuições claras para a diretoria executiva.",
    "atribuições",
    "The organization's bylaws define clear responsibilities for the executive board.",
    "Atribuição = remit/duty.",
    "Law"
  ],
  [
    "pt-c1-191",
    "A cláusula de confidencialidade vigora mesmo após o encerramento do contrato.",
    "vigora",
    "The confidentiality clause remains in force even after the contract ends.",
    "Vigorar = remain in force.",
    "Law"
  ],
  [
    "pt-c1-192",
    "A arbitragem comercial oferece resolução célere para disputas empresariais complexas.",
    "célere",
    "Commercial arbitration offers swift resolution for complex business disputes.",
    "Célere = swift/speedy.",
    "Law"
  ],
  [
    "pt-c1-193",
    "O parecer jurídico recomendou ajustes preventivos antes da assinatura definitiva.",
    "preventivos",
    "The legal opinion recommended preventive adjustments prior to final signing.",
    "Preventivo = preventive.",
    "Law"
  ],
  [
    "pt-c1-194",
    "A participação cidadã no orçamento participativo aproxima prefeitura e moradores.",
    "orçamento participativo",
    "Citizen participation in participatory budgeting brings city hall and residents closer.",
    "Pioneered in Porto Alegre, Brazil!",
    "Society"
  ],
  [
    "pt-c1-195",
    "A preservação de línguas indígenas ameaçadas salvaguarda patrimônio humano irrepetível.",
    "salvaguarda",
    "Preserving endangered Indigenous languages safeguards irreplaceable human heritage.",
    "Salvaguardar = safeguard.",
    "Society"
  ],
  [
    "pt-c1-196",
    "O planejamento urbano voltado a pedestres revitaliza o comércio local dos bairros.",
    "pedestres",
    "Pedestrian-oriented urban planning revitalizes local neighborhood commerce.",
    "BR pedestre / PT peão.",
    "Society"
  ],
  [
    "pt-c1-197",
    "O envelhecimento ativo combina vínculos comunitários, autonomia e cuidado integral.",
    "vínculos",
    "Active aging combines community ties, autonomy, and comprehensive care.",
    "Vínculo = bond/tie.",
    "Society"
  ],
  [
    "pt-c1-198",
    "A diplomacia cultural abre portas onde a negociação estritamente comercial estagna.",
    "estagna",
    "Cultural diplomacy opens doors where strictly commercial negotiation stalls.",
    "Estagnar = stagnate/stall.",
    "Diplomacy"
  ],
  [
    "pt-c1-199",
    "O rigor metodológico não exclui a criatividade; ao contrário, oferece-lhe alicerce.",
    "alicerce",
    "Methodological rigor does not exclude creativity; on the contrary, it gives it foundation.",
    "Alicerce = foundation.",
    "Science"
  ],
  [
    "pt-c1-200",
    "A escuta empática desativa defesas e transforma reuniões tensas em trabalho conjunto.",
    "empática",
    "Empathetic listening lowers defenses and turns tense meetings into joint work.",
    "Empático/a = empathetic.",
    "Work"
  ],
  [
    "pt-c1-201",
    "O domínio da síntese executiva permite comunicar um estudo complexo em cinco minutos.",
    "executiva",
    "Mastery of executive synthesis lets you communicate a complex study in five minutes.",
    "Síntese executiva = executive summary.",
    "Work"
  ],
  [
    "pt-c1-202",
    "A resiliência institucional testa-se justamente nos momentos de crise inesperada.",
    "resiliência",
    "Institutional resilience is tested precisely in moments of unexpected crisis.",
    "Resiliência = resilience.",
    "Society"
  ],
  [
    "pt-c1-203",
    "A sobriedade nos gastos públicos amplia a margem de manobra em cenários adversos.",
    "margem de manobra",
    "Frugality in public spending widens room for maneuver in adverse scenarios.",
    "Margem de manobra = room for maneuver.",
    "Economics"
  ],
  [
    "pt-c1-204",
    "O incentivo à leitura desde a primeira infância transforma trajetórias escolares.",
    "trajetórias",
    "Encouraging reading from early childhood transforms educational trajectories.",
    "Trajetória = trajectory/path.",
    "Society"
  ],
  [
    "pt-c1-205",
    "A arquitetura bioclimática aproveita ventilação cruzada para reduzir consumo energético.",
    "ventilação cruzada",
    "Bioclimatic architecture harnesses cross-ventilation to cut energy consumption.",
    "Architecture vocabulary.",
    "Environment"
  ],
  [
    "pt-c1-206",
    "O intercâmbio entre universidades lusófonas fortalece a produção científica em português.",
    "produção",
    "Exchange among Lusophone universities strengthens scientific output in Portuguese.",
    "CPLP academic life.",
    "CPLP"
  ],
  [
    "pt-c1-207",
    "A memória oral dos mais velhos preserva detalhes que raramente chegam aos manuais.",
    "manuais",
    "The oral memory of elders preserves details that rarely reach textbooks.",
    "Manual → manuais.",
    "Culture"
  ],
  [
    "pt-c1-208",
    "O jornalismo de dados traduz bases imensas em narrativas visuais compreensíveis.",
    "narrativas",
    "Data journalism translates huge datasets into understandable visual narratives.",
    "Media vocabulary.",
    "Society"
  ],
  [
    "pt-c1-209",
    "A fotografia documental registra transformações urbanas antes que desapareçam da vista.",
    "documental",
    "Documentary photography records urban transformations before they vanish from sight.",
    "Documental = documentary.",
    "Culture"
  ],
  [
    "pt-c1-210",
    "O equilíbrio fiscal e a proteção social não precisam ser objetivos excludentes.",
    "excludentes",
    "Fiscal balance and social protection need not be mutually exclusive goals.",
    "Excludente = mutually exclusive.",
    "Economics"
  ],
  [
    "pt-c1-211",
    "A mediação escolar ensina jovens a negociar conflitos por meio da palavra.",
    "conflitos",
    "School mediation teaches young people to negotiate conflicts through dialogue.",
    "Por meio de = by means of.",
    "Society"
  ],
  [
    "pt-c1-212",
    "O mapeamento genético da flora nativa abre horizontes inéditos para a farmacologia.",
    "horizontes",
    "Genetic mapping of native flora opens unprecedented horizons for pharmacology.",
    "Farmacologia = pharmacology.",
    "Science"
  ],
  [
    "pt-c1-213",
    "A autonomia universitária protege o pensamento crítico contra pressões conjunturais.",
    "conjunturais",
    "University autonomy protects critical thinking against short-term political pressures.",
    "Conjuntural = situational/short-term.",
    "Society"
  ],
  [
    "pt-c1-214",
    "O patrimônio imaterial inclui saberes culinários, festas populares e cantos de trabalho.",
    "imaterial",
    "Intangible heritage includes culinary knowledge, folk festivals, and work songs.",
    "Patrimônio imaterial = intangible heritage.",
    "Culture"
  ],
  [
    "pt-c1-215",
    "A tradução simultânea exige agilidade cognitiva excepcional sob pressão constante.",
    "simultânea",
    "Simultaneous interpretation demands exceptional cognitive agility under constant pressure.",
    "Tradução simultânea = simultaneous interpretation.",
    "Language"
  ],
  [
    "pt-c1-216",
    "A clareza estilística conquista o leitor muito antes de qualquer virtuosismo vocabular.",
    "virtuosismo",
    "Stylistic clarity wins over the reader long before any lexical virtuosity.",
    "Virtuosismo = virtuosity.",
    "Language"
  ],
  [
    "pt-c1-217",
    "O debate científico progride pela falsificabilidade das hipóteses e abertura à crítica.",
    "falsificabilidade",
    "Scientific debate progresses through falsifiability of hypotheses and openness to critique.",
    "Philosophy of science.",
    "Science"
  ],
  [
    "pt-c1-218",
    "A transição para cidades esponja reduz enchentes ao devolver permeabilidade ao solo.",
    "permeabilidade",
    "Transitioning to sponge cities cuts floods by restoring permeability to the ground.",
    "Urban resilience.",
    "Environment"
  ],
  [
    "pt-c1-219",
    "O acervo cartográfico da Biblioteca Nacional guarda raridades de cinco séculos.",
    "cartográfico",
    "The National Library's cartographic collection holds rarities spanning five centuries.",
    "Rio de Janeiro landmark.",
    "Culture"
  ],
  [
    "pt-c1-220",
    "A coesão textual depende tanto de conectores precisos quanto da progressão temática.",
    "coesão",
    "Textual cohesion depends as much on precise connectors as on thematic progression.",
    "Writing craft.",
    "Language"
  ],
  [
    "pt-c1-221",
    "O uso criterioso da voz passiva evita responsabilização vaga em relatórios técnicos.",
    "criterioso",
    "Judicious use of passive voice avoids vague accountability in technical reports.",
    "Criterioso = judicious/discerning.",
    "Language"
  ],
  [
    "pt-c1-222",
    "A empatia histórica ajuda a compreender o passado sem justificar seus erros.",
    "justificar",
    "Historical empathy helps understand the past without justifying its errors.",
    "Nuanced critical thinking.",
    "History"
  ],
  [
    "pt-c1-223",
    "A preservação dos manguezais protege costas inteiras contra ressacas e tempestades.",
    "ressacas",
    "Preserving mangroves protects entire coastlines against storm surges and tempests.",
    "Ressaca = ocean storm surge (or hangover!).",
    "Environment"
  ],
  [
    "pt-c1-224",
    "A fluência em nível C1 manifesta-se na capacidade de improvisar com precisão.",
    "improvisar",
    "Fluency at C1 manifests in the ability to improvise with precision.",
    "Improvisar = improvise.",
    "Learning"
  ],
  [
    "pt-c1-225",
    "Com domínio sólido do C1, resta apenas o refinamento literário e pragmático do C2.",
    "refinamento",
    "With solid C1 command, all that remains is the literary and pragmatic refinement of C2.",
    "Refinamento = refinement.",
    "Learning"
  ],
  [
    "pt-c1-226",
    "A reforma portuária integrou terminais ferroviários ao escoamento agrícola.",
    "escoamento",
    "The port reform integrated rail terminals into agricultural distribution.",
    "Escoamento = outflow/distribution.",
    "Economics"
  ],
  [
    "pt-c1-227",
    "O laudo pericial descartou falhas estruturais na fundação da ponte antiga.",
    "pericial",
    "The expert forensic report ruled out structural flaws in the old bridge's foundation.",
    "Laudo pericial = expert/forensic report.",
    "Law"
  ],
  [
    "pt-c1-228",
    "A cooperação transfronteiriça agiliza o combate a crimes ambientais na floresta.",
    "transfronteiriça",
    "Cross-border cooperation speeds up combating environmental crimes in the forest.",
    "Transfronteiriço/a = cross-border.",
    "Environment"
  ],
  [
    "pt-c1-229",
    "A sensibilidade acústica do teatro foi restaurada sem alterar o projeto original.",
    "restaurada",
    "The theater's acoustic sensitivity was restored without altering the original design.",
    "Passive participle agreement.",
    "Culture"
  ],
  [
    "pt-c1-230",
    "O painel multidisciplinar reuniu arquitetos, sociólogos e engenheiros sanitários.",
    "sanitários",
    "The multidisciplinary panel brought together architects, sociologists, and sanitary engineers.",
    "Engenharia sanitária = sanitary engineering.",
    "Society"
  ],
  [
    "pt-c1-231",
    "A descentralização administrativa aproximou as decisões orçamentárias dos bairros.",
    "descentralização",
    "Administrative decentralization brought budget decisions closer to neighborhoods.",
    "Public administration register.",
    "Society"
  ],
  [
    "pt-c1-232",
    "O cronista observou com humor cortês as pequenas manias da vida metropolitana.",
    "cortês",
    "The chronicler observed with courteous humor the small quirks of metropolitan life.",
    "Cortês = courteous/polite.",
    "Literature"
  ],
  [
    "pt-c1-233",
    "A preservação das sementes crioulas protege a soberania alimentar das comunidades.",
    "soberania alimentar",
    "Preserving heirloom seeds protects communities' food sovereignty.",
    "Semente crioula = heirloom seed.",
    "Environment"
  ],
  [
    "pt-c1-234",
    "O estudo longitudinal acompanhou três mil participantes ao longo de quinze anos.",
    "longitudinal",
    "The longitudinal study followed three thousand participants over fifteen years.",
    "Research design vocabulary.",
    "Science"
  ],
  [
    "pt-c1-235",
    "A clareza dos gráficos evitou leituras distorcidas durante a audiência técnica.",
    "distorcidas",
    "The clarity of the charts prevented distorted readings during the technical hearing.",
    "Distorcido/a = distorted.",
    "Work"
  ],
  [
    "pt-c1-236",
    "O tratado bilateral facilitou o reconhecimento recíproco de diplomas universitários.",
    "recíproco",
    "The bilateral treaty facilitated reciprocal recognition of university degrees.",
    "Reconhecimento recíproco = mutual recognition.",
    "Diplomacy"
  ],
  [
    "pt-c1-237",
    "A literatura de cordel nordestina alia métrica rigorosa, xilogravura e sátira social.",
    "xilogravura",
    "Northeastern cordel literature blends strict meter, woodcut art, and social satire.",
    "Iconic Brazilian literary tradition.",
    "Culture"
  ],
  [
    "pt-c1-238",
    "A restauração dos afrescos revelou pigmentos minerais intactos sob camadas de cal.",
    "pigmentos",
    "Restoration of the frescoes revealed intact mineral pigments beneath layers of limewash.",
    "Art conservation vocabulary.",
    "Culture"
  ],
  [
    "pt-c1-239",
    "O algoritmo de triagem reduziu o tempo de espera em casos de acidente vascular.",
    "acidente vascular",
    "The triage algorithm cut wait times in stroke cases.",
    "AVC = acidente vascular cerebral (stroke).",
    "Clinical"
  ],
  [
    "pt-c1-240",
    "A transparência nos critérios de revisão aumentou a confiança dos pesquisadores.",
    "critérios",
    "Transparency in review criteria increased researchers' confidence.",
    "Critério = criterion.",
    "Science"
  ],
  [
    "pt-c1-241",
    "O seminário internacional debateu os limites éticos da edição genética humana.",
    "edição genética",
    "The international seminar debated the ethical limits of human gene editing.",
    "Bioethics vocabulary.",
    "Science"
  ],
  [
    "pt-c1-242",
    "A revitalização da zona portuária transformou armazéns ociosos em centros culturais.",
    "ociosos",
    "Revitalization of the port district turned idle warehouses into cultural centers.",
    "Ocioso = idle/unused.",
    "Society"
  ],
  [
    "pt-c1-243",
    "O regimento interno estabelece quórum qualificado para alterações estatutárias.",
    "quórum",
    "The internal bylaws establish a supermajority quorum for charter amendments.",
    "Institutional governance.",
    "Law"
  ],
  [
    "pt-c1-244",
    "A pesquisa etnográfica valorizou a escuta paciente das lideranças comunitárias.",
    "etnográfica",
    "Ethnographic research prized patient listening to community leaders.",
    "Social science register.",
    "Society"
  ],
  [
    "pt-c1-245",
    "O relatório anual detalhou ganhos de eficiência energética em todas as unidades.",
    "eficiência energética",
    "The annual report detailed energy efficiency gains across all facilities.",
    "Sustainability reporting.",
    "Environment"
  ],
  [
    "pt-c1-246",
    "A música barroca mineira renasceu graças à catalogação de partituras em igrejas.",
    "partituras",
    "Minas Gerais Baroque music was reborn thanks to cataloging sheet music in churches.",
    "Partitura = musical score.",
    "Culture"
  ],
  [
    "pt-c1-247",
    "A diplomacia científica constrói pontes duradouras mesmo em conjunturas tensas.",
    "conjunturas",
    "Science diplomacy builds lasting bridges even in tense circumstances.",
    "Conjuntura = broader situation/juncture.",
    "Diplomacy"
  ],
  [
    "pt-c1-248",
    "O modelo híbrido de ensino exige metodologias ativas para manter o engajamento.",
    "engajamento",
    "Hybrid teaching requires active methodologies to sustain engagement.",
    "Education register.",
    "Society"
  ],
  [
    "pt-c1-249",
    "A proteção da fauna marinha depende da ampliação de reservas oceânicas fiscalizadas.",
    "fiscalizadas",
    "Protecting marine wildlife depends on expanding monitored ocean reserves.",
    "Fiscalizar = monitor/inspect.",
    "Environment"
  ],
  [
    "pt-c1-250",
    "A maturidade argumentativa revela-se quando mudamos de opinião diante de fatos novos.",
    "maturidade",
    "Argumentative maturity shows when we change our mind in the face of new facts.",
    "Critical thinking.",
    "Rhetoric"
  ]
];

export const ptDeckC1Extra: DeckCard[] = mapPtDeck('C1', 'advanced', ROWS);
