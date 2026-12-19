import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Kaum hatte der erste Morgenschimmer die Berggipfel berührt, da verstummte der nächtliche Wind.",
    "Kaum hatte",
    "Scarcely had the first glimmer of dawn touched the mountain peaks when the nocturnal wind fell silent.",
    "Literary inversion: Kaum hatte ... da ...",
    "Literary Style"
  ],
  [
    "Erst im zeitlichen Abstand erschließt sich die volle Tragweite jenes stillen Entschlusses.",
    "Tragweite",
    "Only at a distance in time does the full scope of that quiet resolve reveal itself.",
    "die Tragweite = far-reaching significance.",
    "Literary Style"
  ],
  [
    "Was dem flüchtigen Blick wie bloße Strenge anmutet, zeugt bei näherem Hinsehen von großer Fürsorge.",
    "anmutet",
    "What strikes the fleeting gaze as mere severity testifies upon closer inspection to great care.",
    "anmuten = seem/appear (literary).",
    "Literary Style"
  ],
  [
    "Hinter der kargen Fassade des alten Speichers verbarg sich ein lichtdurchfluteter Innenhof.",
    "kargen",
    "Behind the austere facade of the old warehouse hid a light-flooded courtyard.",
    "karg = austere/barren/sparse.",
    "Literary Style"
  ],
  [
    "Ein feiner Schleier aus Herbstnebel schwebte lautlos über den glatten Wassern der Alster.",
    "Schleier",
    "A delicate veil of autumn mist hovered soundlessly over the smooth waters of the Alster.",
    "der Schleier = veil.",
    "Literary Style"
  ],
  [
    "Die Worte des Briefes hallten noch lange in ihrem Gedächtnis nach.",
    "hallten",
    "The words of the letter echoed in her memory for a long time.",
    "nachhallen = resonate/reverberate.",
    "Literary Style"
  ],
  [
    "In jener schlaflosen Nacht kreisten seine Gedanken unablässig um das eine ungesagte Wort.",
    "unablässig",
    "During that sleepless night his thoughts circled incessantly around that one unspoken word.",
    "unablässig = ceaselessly.",
    "Literary Style"
  ],
  [
    "Das alte Tagebuch atmet noch immer den eigentümlichen Geist einer längst versunkenen Epoche.",
    "versunkenen",
    "The old diary still breathes the peculiar spirit of a long-vanished epoch.",
    "versunken = sunken/vanished.",
    "Literary Style"
  ],
  [
    "Mit bemerkenswerter Leichtigkeit verwebt die Erzählerin historische Chronik und leise Ironie.",
    "verwebt",
    "With remarkable lightness the narrator weaves together historical chronicle and quiet irony.",
    "verweben = interweave.",
    "Literary Style"
  ],
  [
    "Jeder Satz dieses Essays sitzt wie ein geschliffener Stein in einem kunstvollen Mosaik.",
    "geschliffener",
    "Every sentence of this essay sits like a polished stone in an artful mosaic.",
    "geschliffen = polished/honed (style).",
    "Literary Style"
  ],
  [
    "Es bedurfte keines einzigen lauten Wortes, um die plötzlich entstandene Spannung zu spüren.",
    "bedurfte",
    "It required not a single loud word to sense the tension that had suddenly arisen.",
    "bedürfen (+ gen.) → Präteritum bedurfte.",
    "Literary Style"
  ],
  [
    "Wohl mag die Reform zunächst auf Widerstand stoßen; gleichwohl führt an ihr kein Weg vorbei.",
    "gleichwohl",
    "The reform may indeed initially meet with resistance; nevertheless there is no getting around it.",
    "Wohl mag ...; gleichwohl ... (rhetorical pivot).",
    "Rhetoric"
  ],
  [
    "Es geht hierbei keineswegs um kosmetische Korrekturen, sondern um eine grundlegende Erneuerung.",
    "kosmetische",
    "This is by no means about cosmetic corrections, but about fundamental renewal.",
    "Antithesis: keineswegs X, sondern Y.",
    "Rhetoric"
  ],
  [
    "Wer den Mut zur klaren Benennung scheut, überlässt die Debatte den lautesten Stimmen.",
    "scheut",
    "Whoever shies away from the courage of clear naming leaves the debate to the loudest voices.",
    "scheuen = shy away from.",
    "Rhetoric"
  ],
  [
    "Nicht der bloße Besitz von Information macht weise, sondern die Kunst ihrer kritischen Prüfung.",
    "Prüfung",
    "Not the mere possession of information makes one wise, but the art of its critical scrutiny.",
    "Rhetorical antithesis.",
    "Rhetoric"
  ],
  [
    "Eine überzeugende Rede wirkt durch Klarheit, Maß und gedankliche Konsequenz.",
    "Maß",
    "A convincing speech works through clarity, proportion, and intellectual consistency.",
    "Classical tricolon (triad).",
    "Rhetoric"
  ],
  [
    "Mithin stellt sich nicht die Frage, ob wir handeln, sondern mit welcher Weitsicht.",
    "Mithin",
    "Consequently the question is not whether we act, but with what foresight.",
    "mithin = consequently/thus (elevated).",
    "Rhetoric"
  ],
  [
    "Indes wäre es kurzsichtig, die historischen Wurzeln dieses Konflikts schlicht auszublenden.",
    "Indes",
    "However, it would be shortsighted to simply tune out the historical roots of this conflict.",
    "indes = however/meanwhile (elevated).",
    "Rhetoric"
  ],
  [
    "Man sollte nicht das Kind mit dem Bade ausschütten und Bewährtes vorschnell verwerfen.",
    "Bewährtes",
    "One should not throw the baby out with the bathwater and rashly discard what has proven itself.",
    "das Bewährte = the tried-and-true.",
    "Rhetoric"
  ],
  [
    "Gerade in unübersichtlichen Zeiten bewährt sich die Nüchternheit der Vernunft.",
    "Nüchternheit",
    "Precisely in confusing times the sobriety of reason proves its worth.",
    "die Nüchternheit = sober-mindedness.",
    "Rhetoric"
  ],
  [
    "Dieser Vorschlag böte beiden Ländern eine historische Chance zur engeren Verzahnung.",
    "böte",
    "This proposal would offer both countries a historic chance for closer interlocking.",
    "Elevated Konj. II of bieten: böte.",
    "Elevated Konjunktiv"
  ],
  [
    "Es stünde dem Vorstand gut zu Gesicht, die berechtigte Kritik offen anzuerkennen.",
    "stünde",
    "It would reflect well on the board to openly acknowledge the justified criticism.",
    "Elevated Konj. II of stehen: stünde.",
    "Elevated Konjunktiv"
  ],
  [
    "Es läge durchaus nahe, diese beiden Forschungsstränge künftig enger zu verknüpfen.",
    "läge",
    "It would stand quite to reason to link these two strands of research more closely in the future.",
    "Elevated Konj. II of liegen: läge.",
    "Elevated Konjunktiv"
  ],
  [
    "Zöge man sämtliche Folgekosten in Betracht, sähe die Bilanz deutlich nüchterner aus.",
    "Zöge",
    "If one took all consequential costs into account, the balance sheet would look far more sober.",
    "Elevated Konj. II of ziehen: zöge.",
    "Elevated Konjunktiv"
  ],
  [
    "Gewönne diese Haltung die Oberhand, verlöre das Gespräch rasch jede Offenheit.",
    "Gewönne",
    "Were this attitude to gain the upper hand, the conversation would quickly lose all openness.",
    "Literary Konj. II of gewinnen: gewönne.",
    "Elevated Konjunktiv"
  ],
  [
    "Hülfe allein guter Wille, wären die meisten Probleme längst aus der Welt geschafft.",
    "Hülfe",
    "If good will alone helped, most problems would long since have been cleared from the world.",
    "Archaic/literary Konj. II of helfen: hülfe.",
    "Elevated Konjunktiv"
  ],
  [
    "Erwiese sich diese Annahme als irrig, müsste die gesamte Theorie revidiert werden.",
    "Erwiese",
    "Should this assumption prove erroneous, the entire theory would have to be revised.",
    "Elevated Konj. II of erweisen: erwiese.",
    "Elevated Konjunktiv"
  ],
  [
    "Schiene die Lösung auch noch so verlockend, bliebe das finanzielle Risiko untragbar.",
    "Schiene",
    "However tempting the solution might seem, the financial risk would remain untenable.",
    "Elevated Konj. II of scheinen: schiene.",
    "Elevated Konjunktiv"
  ],
  [
    "Fände der Vorschlag eine breite Mehrheit, ließe sich der Umbau zügig einleiten.",
    "Fände",
    "Were the proposal to find a broad majority, the conversion could be initiated swiftly.",
    "Direct Konj. II of finden: fände.",
    "Elevated Konjunktiv"
  ],
  [
    "Träte das Gesetz in dieser Form in Kraft, ergäben sich zahlreiche Auslegungsfragen.",
    "Träte",
    "Were the law to enter into force in this form, numerous questions of interpretation would arise.",
    "Direct Konj. II of treten: träte.",
    "Elevated Konjunktiv"
  ],
  [
    "Spräche man offen über die Engpässe, gewänne das gesamte Verfahren an Glaubwürdigkeit.",
    "Spräche",
    "If one spoke openly about the bottlenecks, the entire procedure would gain credibility.",
    "Direct Konj. II of sprechen: spräche.",
    "Elevated Konjunktiv"
  ],
  [
    "Bliebe dieser Widerspruch ungelöst, drohte das gesamte Vorhaben zu scheitern.",
    "Bliebe",
    "Were this contradiction to remain unresolved, the entire undertaking would threaten to fail.",
    "Direct Konj. II of bleiben: bliebe.",
    "Elevated Konjunktiv"
  ],
  [
    "Nähme man das Argument beim Wort, führte es unweigerlich zu einem Paradoxon.",
    "Nähme",
    "If one took the argument at its word, it would inevitably lead to a paradox.",
    "Direct Konj. II of nehmen: nähme.",
    "Elevated Konjunktiv"
  ],
  [
    "Gälte diese Regel ausnahmslos, müssten selbst historische Denkmäler umgebaut werden.",
    "Gälte",
    "Were this rule to apply without exception, even historic monuments would have to be rebuilt.",
    "Direct Konj. II of gelten: gälte.",
    "Elevated Konjunktiv"
  ],
  [
    "Ginge es allein nach der Effizienz, verarmte das städtische Leben zusehends.",
    "Ginge",
    "If it were solely about efficiency, urban life would grow visibly impoverished.",
    "Direct Konj. II of gehen: ginge.",
    "Elevated Konjunktiv"
  ],
  [
    "Des Rätsels Lösung verbarg sich in einer unscheinbaren Fußnote am Ende des Kapitels.",
    "Des Rätsels Lösung",
    "The solution to the riddle lay hidden in an inconspicuous footnote at the end of the chapter.",
    "Preposed literary genitive.",
    "Literary Style"
  ],
  [
    "Eines Tages wird man auf diese Dekade als eine Zeit tiefer geistiger Umwälzung zurückblicken.",
    "Umwälzung",
    "One day people will look back on this decade as a time of deep intellectual upheaval.",
    "die Umwälzung = upheaval/revolution.",
    "Literary Style"
  ],
  [
    "Die Stille nach dem Schlussakkord wirkte eindringlicher als jeder tosende Applaus.",
    "eindringlicher",
    "The silence after the final chord felt more poignant than any thunderous applause.",
    "eindringlich = poignant/insistent.",
    "Literary Style"
  ],
  [
    "Mit einer knappen, geradezu lakonischen Bemerkung entkräftete er den gesamten Vorwurf.",
    "lakonischen",
    "With a brief, downright laconic remark he dismantled the entire accusation.",
    "lakonisch = laconic/terse.",
    "Literary Style"
  ],
  [
    "Ihre Prosa besticht durch eine seltene Klarheit, frei von jedem modischen Pathos.",
    "Pathos",
    "Her prose captivates with a rare clarity, free of any fashionable pathos.",
    "das Pathos = grandiosity/pathos.",
    "Literary Style"
  ],
  [
    "Was vordergründig wie ein Nebenschauplatz erscheint, entpuppt sich als entscheidender Hebel.",
    "vordergründig",
    "What superficially appears like a sideshow turns out to be the decisive lever.",
    "vordergründig = superficial/ostensible.",
    "Rhetoric"
  ],
  [
    "Die Debatte droht in eine unfruchtbare Schwarz-Weiß-Malerei abzugleiten.",
    "Schwarz-Weiß-Malerei",
    "The debate threatens to slide into an unproductive black-and-white portrayal.",
    "abgleiten in = slide/degenerate into.",
    "Rhetoric"
  ],
  [
    "Ohne historische Tiefenschärfe gerät jedes Gegenwartsbild rasch verzerrt.",
    "Tiefenschärfe",
    "Without historical depth of field, every portrait of the present quickly becomes distorted.",
    "die Tiefenschärfe = depth of field.",
    "Rhetoric"
  ],
  [
    "Seine Rede verband analytische Schärfe mit einer wohltuenden menschlichen Wärme.",
    "wohltuenden",
    "His speech combined analytical sharpness with a soothing human warmth.",
    "wohltuend = soothing/refreshing.",
    "Rhetoric"
  ],
  [
    "Man spürte förmlich, wie das Publikum an seinen Lippen hing.",
    "förmlich",
    "One could literally feel how the audience hung on his every word.",
    "förmlich = practically/positively.",
    "Literary Style"
  ],
  [
    "Die Erinnerung an jene Sommerabende ist im Laufe der Jahrzehnte seltsam entrückt.",
    "entrückt",
    "The memory of those summer evenings has grown strangely distant over the decades.",
    "entrückt = removed/otherworldly.",
    "Literary Style"
  ],
  [
    "Ein flüchtiger Gedanke streifte ihn, verflüchtigte sich jedoch, ehe er ihn fassen konnte.",
    "verflüchtigte sich",
    "A fleeting thought brushed past him, yet evaporated before he could grasp it.",
    "sich verflüchtigen = evaporate/vanish.",
    "Literary Style"
  ],
  [
    "Im gedämpften Licht der Bibliothek schienen die Jahrhunderte einander mühelos zu berühren.",
    "gedämpften",
    "In the muted light of the library the centuries seemed to touch one another effortlessly.",
    "gedämpft = muted/subdued.",
    "Literary Style"
  ],
  [
    "Die Kunst des Weglassens entscheidet oft über die wirkliche Eleganz eines Textes.",
    "Weglassens",
    "The art of omission often decides the true elegance of a text.",
    "weglassen → das Weglassen.",
    "Style"
  ],
  [
    "Kein noch so kunstvolles Zitat ersetzt einen eigenständig durchdachten Gedanken.",
    "eigenständig",
    "No quotation, however artful, replaces an independently thought-out idea.",
    "noch so = however (concessive).",
    "Rhetoric"
  ],
  [
    "Zwischen Begeisterung und Skepsis spannt sich ein weiter, produktiver Bogen.",
    "spannt sich",
    "Between enthusiasm and skepticism stretches a wide, productive arc.",
    "sich spannen = stretch/span.",
    "Literary Style"
  ],
  [
    "Die eigentliche Pointe der Geschichte erschließt sich erst beim zweiten Lesen.",
    "Pointe",
    "The real punchline/twist of the story reveals itself only on a second reading.",
    "die Pointe (French loanword).",
    "Literary Style"
  ],
  [
    "Mancher vermeintliche Umweg erweist sich rückblickend als der kürzeste Weg zur Erkenntnis.",
    "vermeintliche",
    "Many a supposed detour proves in hindsight to be the shortest path to insight.",
    "vermeintlich = supposed/alleged.",
    "Literary Style"
  ],
  [
    "In der gelassenen Kürze seiner Antwort lag eine unüberhörbare Entschlossenheit.",
    "unüberhörbare",
    "In the calm brevity of his answer lay an unmistakable determination.",
    "unüberhörbar = unmistakable/impossible to miss.",
    "Literary Style"
  ],
  [
    "So schließt sich der Kreis einer Erzählung, die zugleich persönlich und zeitlos bleibt.",
    "schließt sich der Kreis",
    "Thus the circle closes on a narrative that remains at once personal and timeless.",
    "Idiom: der Kreis schließt sich.",
    "Literary Style"
  ],
  [
    "Gemäß Paragraph vierzehn des Vertrags sind Änderungen nur in Schriftform wirksam.",
    "Gemäß",
    "Pursuant to section fourteen of the contract, amendments are effective only in writing.",
    "gemäß + dative/genitive.",
    "Legal"
  ],
  [
    "Die Zusage erfolgt ausdrücklich vorbehaltlich der endgültigen Zustimmung des Gremiums.",
    "vorbehaltlich",
    "The commitment is made expressly subject to the final approval of the board.",
    "vorbehaltlich + genitive.",
    "Legal"
  ],
  [
    "Unbeschadet etwaiger Schadensersatzansprüche bleibt das Rücktrittsrecht unberührt.",
    "Unbeschadet",
    "Without prejudice to any claims for damages, the right of withdrawal remains unaffected.",
    "unbeschadet + genitive.",
    "Legal"
  ],
  [
    "Der Mangel ist dem Verkäufer unverzüglich nach Entdeckung schriftlich anzuzeigen.",
    "unverzüglich",
    "The defect must be reported to the seller in writing without undue delay upon discovery.",
    "Legal term: ohne schuldhaftes Zögern.",
    "Legal"
  ],
  [
    "In Ermangelung einer abweichenden Vereinbarung gelten die gesetzlichen Fristen.",
    "In Ermangelung",
    "In the absence of a deviating agreement, the statutory deadlines apply.",
    "in Ermangelung + genitive.",
    "Legal"
  ],
  [
    "Soweit nichts anderes geregelt ist, tragen beide Vertragsparteien ihre Kosten selbst.",
    "Soweit",
    "Unless otherwise stipulated, both contracting parties bear their own costs.",
    "Standard German contract clause.",
    "Legal"
  ],
  [
    "Die Behörde erließ einen rechtskräftigen Bescheid mit klarer Begründung.",
    "Bescheid",
    "The authority issued a legally binding notice with clear justification.",
    "der Bescheid = official administrative ruling.",
    "Legal"
  ],
  [
    "Gegen den Beschluss kann binnen eines Monats schriftlich Widerspruch eingelegt werden.",
    "Widerspruch",
    "An objection may be lodged in writing against the ruling within one month.",
    "Widerspruch einlegen = file an appeal/objection.",
    "Legal"
  ],
  [
    "Die Beweislast liegt in diesem Zivilverfahren eindeutig bei der klagenden Partei.",
    "Beweislast",
    "The burden of proof in this civil proceeding clearly rests with the plaintiff.",
    "die Beweislast = burden of proof.",
    "Legal"
  ],
  [
    "Eine rückwirkende Anwendung der Steuervorschrift wurde vom Gericht für unzulässig erklärt.",
    "rückwirkende",
    "A retroactive application of the tax provision was declared inadmissible by the court.",
    "rückwirkend = retroactive.",
    "Legal"
  ],
  [
    "Die Verhältnismäßigkeit jeder staatlichen Maßnahme unterliegt strenger gerichtlicher Kontrolle.",
    "Verhältnismäßigkeit",
    "The proportionality of every state measure is subject to strict judicial review.",
    "Key principle of German constitutional law!",
    "Legal"
  ],
  [
    "Der Rechtsanwalt legte fristgerecht Berufung gegen das erstinstanzliche Urteil ein.",
    "Berufung",
    "The attorney filed an appeal in due time against the first-instance judgment.",
    "Berufung einlegen = lodge an appeal.",
    "Legal"
  ],
  [
    "Sämtliche Urheberrechte verbleiben uneingeschränkt bei der jeweiligen Urheberin.",
    "Urheberrechte",
    "All copyrights remain without restriction with the respective creator.",
    "das Urheberrecht = copyright.",
    "Legal"
  ],
  [
    "Die Klausel erwies sich als sittenwidrig und damit von Anfang an nichtig.",
    "nichtig",
    "The clause proved unconscionable and thus null and void from the outset.",
    "nichtig = null and void.",
    "Legal"
  ],
  [
    "Im Zweifelsfall greift im Strafrecht zwingend der Grundsatz der Unschuldsvermutung.",
    "Unschuldsvermutung",
    "In case of doubt, the principle of the presumption of innocence mandatorily applies in criminal law.",
    "Unschuld + s + Vermutung.",
    "Legal"
  ],
  [
    "Der Notar beurkundete den Kaufvertrag nach vollständiger Verlesung beiderseits.",
    "beurkundete",
    "The notary notarized the purchase contract after full reading aloud to both sides.",
    "beurkunden = certify/notarize.",
    "Legal"
  ],
  [
    "Die Haftung für leichte Fahrlässigkeit wird im Rahmen des gesetzlich Zulässigen begrenzt.",
    "Fahrlässigkeit",
    "Liability for slight negligence is limited within the scope legally permissible.",
    "die Fahrlässigkeit = negligence.",
    "Legal"
  ],
  [
    "Ein mündlicher Vorvertrag entfaltet bei Grundstücksgeschäften keinerlei Bindungswirkung.",
    "Bindungswirkung",
    "An oral preliminary contract has no binding effect whatsoever in real-estate transactions.",
    "die Bindungswirkung.",
    "Legal"
  ],
  [
    "Die Schiedsstelle vermittelte zwischen beiden Parteien einen tragfähigen Vergleich.",
    "Vergleich",
    "The arbitration board mediated a viable settlement between both parties.",
    "der Vergleich = legal settlement (or comparison).",
    "Legal"
  ],
  [
    "Die Satzung des Vereins kann nur mit Zweidrittelmehrheit der Mitgliederversammlung geändert werden.",
    "Satzung",
    "The association’s bylaws can only be amended by a two-thirds majority of the general assembly.",
    "die Satzung = statutes/bylaws.",
    "Legal"
  ],
  [
    "Dank seiner schnellen Reaktion konnte er das Hindernis auf der Landstraße noch umfahren.",
    "umfahren",
    "Thanks to his quick reaction he managed to drive around the obstacle on the country road.",
    "Inseparable umFAHREN = drive around (vs. UMfahren = run over!).",
    "Dual-Prefix Verbs"
  ],
  [
    "Der unachtsame Lieferwagen hat beim Rückwärtsfahren beinahe ein Verkehrsschild umgefahren.",
    "umgefahren",
    "While reversing, the careless delivery van nearly knocked over a traffic sign.",
    "Separable UMfahren (with -ge-) = run over/knock down!",
    "Dual-Prefix Verbs"
  ],
  [
    "Die erfahrene Dolmetscherin hat den gesamten Festvortrag simultan ins Deutsche übersetzt.",
    "übersetzt",
    "The experienced interpreter translated the entire keynote speech simultaneously into German.",
    "Inseparable überSETZEN (no ge-) = translate.",
    "Dual-Prefix Verbs"
  ],
  [
    "Der Fährmann hat die Radgruppe pünktlich ans andere Elbufer übergesetzt.",
    "übergesetzt",
    "The ferryman ferried the cycling group punctually across to the other bank of the Elbe.",
    "Separable ÜBERsetzen (with -ge-) = ferry across.",
    "Dual-Prefix Verbs"
  ],
  [
    "Sie durchschaute das geschickt eingefädelte Manöver bereits nach wenigen Minuten.",
    "durchschaute",
    "She saw through the cleverly engineered maneuver after just a few minutes.",
    "Inseparable durchSCHAUEN = see through a trick.",
    "Dual-Prefix Verbs"
  ],
  [
    "Wir schauten durch das beschlagene Fenster durch, um die Berge zu erkennen.",
    "schauten",
    "We looked through the fogged-up window to make out the mountains.",
    "Separable DURCHschauen = look physically through.",
    "Dual-Prefix Verbs"
  ],
  [
    "Mit einer kurzen Geste überging der Redner die provozierende Zwischenfrage souverän.",
    "überging",
    "With a brief gesture the speaker smoothly passed over the provocative heckle.",
    "Inseparable überGEHEN = skip/ignore.",
    "Dual-Prefix Verbs"
  ],
  [
    "Nach einer lebhaften Einleitung ging sie nahtlos zum Hauptteil ihres Vortrags über.",
    "ging",
    "After a lively introduction she transitioned seamlessly to the main part of her talk.",
    "Separable ÜBERgehen = transition to.",
    "Dual-Prefix Verbs"
  ],
  [
    "Diese wiederholten Skandale haben das Vertrauen der Öffentlichkeit nachhaltig untergraben.",
    "untergraben",
    "These repeated scandals have lastingly undermined public trust.",
    "Inseparable unterGRABEN = undermine.",
    "Dual-Prefix Verbs"
  ],
  [
    "Ein unerwarteter Kälteeinbruch durchkreuzte unsere gesamten Pläne für die Hochtour.",
    "durchkreuzte",
    "An unexpected cold snap thwarted all our plans for the high-alpine tour.",
    "Inseparable durchKREUZEN = thwart/foil.",
    "Dual-Prefix Verbs"
  ],
  [
    "Er wiederholte seine Kernaussage noch einmal langsam, damit kein Missverständnis blieb.",
    "wiederholte",
    "He repeated his core statement slowly once more so no misunderstanding remained.",
    "Inseparable wiederHOLEN = repeat.",
    "Dual-Prefix Verbs"
  ],
  [
    "Der treue Hund holte den geworfenen Ball unermüdlich aus dem Wasser wieder.",
    "holte",
    "The loyal dog tirelessly fetched the thrown ball back from the water.",
    "Separable WIEDERholen = fetch back.",
    "Dual-Prefix Verbs"
  ],
  [
    "Der Architekt überlegte sorgfältig, wie sich die alte Fassade am besten erhalten ließe.",
    "überlegte",
    "The architect pondered carefully how the old facade could best be preserved.",
    "Inseparable überLEGEN = consider/think over.",
    "Dual-Prefix Verbs"
  ],
  [
    "Auf der kühlen Terrasse legte sie sich eine weiche Wolldecke über.",
    "legte",
    "On the cool terrace she draped a soft wool blanket over herself.",
    "Separable ÜBERlegen = lay/drape over.",
    "Dual-Prefix Verbs"
  ],
  [
    "Die Zeugin umging die heikle Frage geschickt, ohne eine Unwahrheit zu sagen.",
    "umging",
    "The witness skillfully sidestepped the delicate question without telling an untruth.",
    "Inseparable umGEHEN = evade/bypass.",
    "Dual-Prefix Verbs"
  ],
  [
    "Sie geht mit unerwarteten Krisen bemerkenswert ruhig und umsichtig um.",
    "geht",
    "She handles unexpected crises remarkably calmly and prudently.",
    "Separable UMgehen mit = deal with.",
    "Dual-Prefix Verbs"
  ],
  [
    "Die Jury übernahm einstimmig die Empfehlung des unabhängigen Fachbeirats.",
    "übernahm",
    "The jury unanimously adopted the recommendation of the independent advisory board.",
    "Inseparable überNEHMEN = take over/adopt.",
    "Dual-Prefix Verbs"
  ],
  [
    "Er unterstellte seinem Kollegen keineswegs böse Absicht, sondern bloße Eile.",
    "unterstellte",
    "He by no means imputed ill intent to his colleague, only sheer haste.",
    "Inseparable unterSTELLEN = insinuate/impute.",
    "Dual-Prefix Verbs"
  ],
  [
    "Bei dem plötzlichen Platzregen stellten wir uns rasch unter dem Vordach unter.",
    "stellten",
    "In the sudden downpour we quickly took shelter under the canopy.",
    "Separable UNTERstellen = take shelter.",
    "Dual-Prefix Verbs"
  ],
  [
    "Die historische Debatte bewegt sich im Spannungsfeld zwischen individueller Freiheit und Gemeinwohl.",
    "Spannungsfeld",
    "The historic debate moves in the field of tension between individual freedom and the common good.",
    "das Spannungsfeld = field of tension.",
    "Philosophy"
  ],
  [
    "Im Zeitalter sozialer Medien kämpfen zahllose Akteure um die gesellschaftliche Deutungshoheit.",
    "Deutungshoheit",
    "In the age of social media countless actors vie for societal interpretive authority.",
    "die Deutungshoheit = narrative control.",
    "Philosophy"
  ],
  [
    "Ohne eine kritische Reflexion der eigenen Prämissen bleibt der Erkenntnisgewinn gering.",
    "Erkenntnisgewinn",
    "Without critical reflection on one’s own premises, the gain in insight remains small.",
    "der Erkenntnisgewinn.",
    "Philosophy"
  ],
  [
    "Kants berühmter Leitspruch der Aufklärung fordert den Mut, sich des eigenen Verstandes zu bedienen.",
    "Verstandes",
    "Kant’s famous motto of the Enlightenment demands the courage to use one’s own reason.",
    "sich bedienen + genitive (elevated).",
    "Philosophy"
  ],
  [
    "Der jeweilige Zeitgeist prägt nicht nur Mode und Kunst, sondern auch wissenschaftliche Fragestellungen.",
    "Zeitgeist",
    "The respective spirit of the age shapes not only fashion and art, but also scientific questions.",
    "der Zeitgeist.",
    "Philosophy"
  ],
  [
    "Sprache ist für das menschliche Denken kein äußerliches Kleid, sondern konstitutiv.",
    "konstitutiv",
    "For human thought, language is no external garment, but constitutive.",
    "konstitutiv = foundational/constitutive.",
    "Philosophy"
  ],
  [
    "Zwischen Wahrnehmung und Deutung besteht eine untrennbare Wechselbeziehung.",
    "Wechselbeziehung",
    "Between perception and interpretation exists an inseparable reciprocal relationship.",
    "die Wechselbeziehung.",
    "Philosophy"
  ],
  [
    "Seine Weltanschauung war geprägt von einem tiefen humanistischen Respekt vor der Würde des Einzelnen.",
    "Weltanschauung",
    "His worldview was shaped by a deep humanistic respect for the dignity of the individual.",
    "die Weltanschauung.",
    "Philosophy"
  ],
  [
    "Im Hinblick auf die ethischen Folgen neuer Biotechnologien bedarf es eines breiten Diskurses.",
    "Im Hinblick auf",
    "With regard to the ethical consequences of new biotechnologies, a broad discourse is needed.",
    "im Hinblick auf + acc.",
    "Philosophy"
  ],
  [
    "Das Werk entzieht sich jeder vereinfachenden Einordnung in eine einzige Epoche.",
    "entzieht sich",
    "The work eludes any simplistic classification into a single era.",
    "sich entziehen (+ dat.) = elude/evade.",
    "Philosophy"
  ],
  [
    "Die Dialektik von Tradition und Erneuerung durchzieht die gesamte europäische Ideengeschichte.",
    "Dialektik",
    "The dialectic of tradition and renewal runs through the entire European history of ideas.",
    "die Ideengeschichte = history of ideas.",
    "Philosophy"
  ],
  [
    "Ein aufgeklärter Skeptizismus prüft Behauptungen streng, ohne in bloßen Zynismus zu verfallen.",
    "Skeptizismus",
    "An enlightened skepticism scrutinizes claims strictly without lapsing into mere cynicism.",
    "verfallen in = lapse into.",
    "Philosophy"
  ],
  [
    "Die Phänomenologie richtet ihr Augenmerk auf das unmittelbare Erleben des Bewusstseins.",
    "Augenmerk",
    "Phenomenology directs its attention to the immediate lived experience of consciousness.",
    "sein Augenmerk richten auf.",
    "Philosophy"
  ],
  [
    "Wer Geschichte ausschließlich aus heutiger Sicht bewertet, erliegt leicht einem Anachronismus.",
    "erliegt",
    "Whoever evaluates history solely from today’s perspective easily succumbs to anachronism.",
    "erliegen (+ dat.) = succumb to.",
    "Philosophy"
  ],
  [
    "Die Ästhetik der Romantik entdeckte im Unvollendeten und Fragmentarischen eine eigene Schönheit.",
    "Fragmentarischen",
    "The aesthetics of Romanticism discovered a beauty of its own in the unfinished and fragmentary.",
    "Nominalized adjective.",
    "Philosophy"
  ],
  [
    "Verantwortungsethik fragt nicht nur nach der reinen Gesinnung, sondern nach den absehbaren Folgen.",
    "Gesinnung",
    "An ethics of responsibility asks not only about pure conviction, but about foreseeable consequences.",
    "Max Weber’s classic distinction!",
    "Philosophy"
  ],
  [
    "Gerechtigkeit erschöpft sich nicht in formaler Gleichbehandlung, sondern verlangt Augenmaß.",
    "erschöpft sich",
    "Justice does not exhaust itself in formal equal treatment, but requires a sense of proportion.",
    "sich erschöpfen in = be limited to.",
    "Philosophy"
  ],
  [
    "Die Hermeneutik lehrt, dass jedes Verstehen ein lebendiges Gespräch zwischen Text und Leser ist.",
    "Hermeneutik",
    "Hermeneutics teaches that every act of understanding is a living dialogue between text and reader.",
    "die Hermeneutik = art of interpretation.",
    "Philosophy"
  ],
  [
    "Freiheit ohne Bindung an ein gemeinsames Maß droht in pure Beliebigkeit umzuschlagen.",
    "Beliebigkeit",
    "Freedom untethered to a shared standard threatens to tip into sheer arbitrariness.",
    "die Beliebigkeit = arbitrariness.",
    "Philosophy"
  ],
  [
    "Die Ambivalenz des technischen Fortschritts begleitet die Moderne seit ihren Anfängen.",
    "Ambivalenz",
    "The ambivalence of technological progress has accompanied modernity since its beginnings.",
    "die Ambivalenz.",
    "Philosophy"
  ],
  [
    "Kritische Urteilskraft bildet das zuverlässigste Gegengewicht zu gedankenlosem Konformismus.",
    "Urteilskraft",
    "Critical power of judgment forms the most reliable counterweight to thoughtless conformism.",
    "die Urteilskraft (Kant!).",
    "Philosophy"
  ],
  [
    "Die Legitimität politischer Institutionen speist sich aus ihrer dauerhaften Bewährung im Alltag.",
    "speist sich",
    "The legitimacy of political institutions draws its nourishment from proving themselves daily.",
    "sich speisen aus = feed/draw from.",
    "Philosophy"
  ],
  [
    "Ein echter Dialog setzt die Bereitschaft voraus, die eigene Position im Lichte besserer Gründe zu korrigieren.",
    "im Lichte",
    "A genuine dialogue presupposes the willingness to correct one’s own position in light of better reasons.",
    "im Lichte + genitive.",
    "Philosophy"
  ],
  [
    "Das Paradoxon liegt darin, dass gerade die Beschleunigung oft das Gefühl von Zeitmangel verstärkt.",
    "Paradoxon",
    "The paradox lies in the fact that acceleration itself often intensifies the feeling of time scarcity.",
    "das Paradoxon.",
    "Philosophy"
  ],
  [
    "Die Diskrepanz zwischen verkündetem Anspruch und tatsächlicher Praxis weckte berechtigten Zweifel.",
    "Diskrepanz",
    "The discrepancy between proclaimed aspiration and actual practice aroused justified doubt.",
    "die Diskrepanz.",
    "Academic"
  ],
  [
    "Seine Thesen lösten eine überaus fruchtbare Kontroverse in den einschlägigen Fachzeitschriften aus.",
    "einschlägigen",
    "His theses triggered an exceedingly fruitful controversy in the relevant specialist journals.",
    "einschlägig = relevant/pertinent.",
    "Academic"
  ],
  [
    "Die Studie beleuchtet exemplarisch, wie lokale Erinnerungskultur nationale Identität mitprägt.",
    "exemplarisch",
    "The study illustrates exemplarily how local memory culture helps shape national identity.",
    "exemplarisch = as a prime example.",
    "Academic"
  ],
  [
    "Hinter der scheinbaren Selbstverständlichkeit alltäglicher Rituale verbergen sich tief verwurzelte Normen.",
    "verwurzelte",
    "Behind the seeming obviousness of everyday rituals hide deeply rooted norms.",
    "tief verwurzelt = deeply rooted.",
    "Philosophy"
  ],
  [
    "Die Pluralität der Lebensentwürfe verlangt eine Kultur der gegenseitigen Toleranz.",
    "Lebensentwürfe",
    "The plurality of life paths demands a culture of mutual tolerance.",
    "der Lebensentwurf = life plan/way of life.",
    "Society"
  ],
  [
    "Wer die Geschichte der Wissenschaft studiert, erkennt die produktive Rolle schöpferischer Irrtümer.",
    "schöpferischer",
    "Whoever studies the history of science recognizes the productive role of creative errors.",
    "schöpferisch = creative/generative.",
    "Philosophy"
  ],
  [
    "Im Schnittpunkt von Ökonomie, Recht und Ökologie entstehen heute die spannendsten Forschungsfragen.",
    "Schnittpunkt",
    "At the intersection of economics, law, and ecology arise today’s most exciting research questions.",
    "der Schnittpunkt = intersection.",
    "Academic"
  ],
  [
    "Die Kontinuität demokratischer Spielregeln schützt das Gemeinwesen vor plötzlicher Willkür.",
    "Willkür",
    "The continuity of democratic ground rules protects the commonwealth from sudden arbitrariness.",
    "die Willkür = arbitrariness/despotism.",
    "Policy"
  ],
  [
    "Eine lebendige Erinnerungskultur verharrt nicht in der Vergangenheit, sondern schärft die Wachsamkeit für heute.",
    "Wachsamkeit",
    "A living culture of remembrance does not dwell in the past, but sharpens vigilance for today.",
    "die Wachsamkeit = vigilance.",
    "Society"
  ],
  [
    "Das kulturelle Gedächtnis einer Nation erneuert sich mit jeder Generation, die es kritisch aneignet.",
    "aneignet",
    "A nation’s cultural memory renews itself with every generation that critically appropriates it.",
    "sich etwas aneignen = make one’s own.",
    "Culture"
  ],
  [
    "Die Grenze zwischen legitimer Vereinfachung und unzulässiger Verfälschung ist mitunter hauchdünn.",
    "hauchdünn",
    "The boundary between legitimate simplification and inadmissible distortion is sometimes wafer-thin.",
    "hauchdünn = paper-thin/razor-thin.",
    "Academic"
  ],
  [
    "In der Musik wie in der Sprache entsteht Ausdruck oft gerade aus den bewussten Pausen.",
    "Pausen",
    "In music as in language, expression often arises precisely from deliberate pauses.",
    "die Pause = rest/pause.",
    "Culture"
  ],
  [
    "Die Architektur einer Stadt spiegelt die Hoffnungen und Widersprüche ihrer jeweiligen Erbauer wider.",
    "spiegelt",
    "The architecture of a city reflects the hopes and contradictions of its respective builders.",
    "widerspiegeln splits: spiegelt ... wider.",
    "Culture"
  ],
  [
    "Wo das Staunen lebendig bleibt, verliert das Lernen niemals seinen ursprünglichen Zauber.",
    "Staunen",
    "Where wonder stays alive, learning never loses its original magic.",
    "das Staunen = astonishment/wonder.",
    "Philosophy"
  ],
  [
    "Die Präzision eines Begriffs entscheidet oft darüber, ob ein Problem überhaupt lösbar wird.",
    "Begriffs",
    "The precision of a concept often decides whether a problem becomes solvable at all.",
    "der Begriff = term/concept.",
    "Philosophy"
  ],
  [
    "Ein reifer Stil verzichtet auf gesuchte Fremdwörter, wenn ein klares deutsches Wort genau trifft.",
    "gesuchte",
    "A mature style dispenses with affected loanwords when a clear German word hits the mark exactly.",
    "gesucht = contrived/affected.",
    "Style"
  ],
  [
    "Die Vielstimmigkeit einer offenen Gesellschaft ist keine Schwäche, sondern ihre größte Stärke.",
    "Vielstimmigkeit",
    "The polyphony of an open society is not a weakness, but its greatest strength.",
    "die Vielstimmigkeit = polyphony.",
    "Society"
  ],
  [
    "Man versteht eine Epoche erst dann wirklich, wenn man auch ihre vergessenen Nebenstimmen hört.",
    "Nebenstimmen",
    "One truly understands an era only when one also hears its forgotten minor voices.",
    "die Nebenstimme = secondary voice.",
    "History"
  ],
  [
    "Die geduldige Pflege der Sprache bewahrt die Fähigkeit zu feinen gedanklichen Unterscheidungen.",
    "Unterscheidungen",
    "Patient cultivation of language preserves the capacity for fine intellectual distinctions.",
    "die Unterscheidung = distinction.",
    "Language"
  ],
  [
    "Wo Begriffe unscharf werden, verliert auch das politische Urteil an Klarheit.",
    "unscharf",
    "Where concepts grow blurry, political judgment also loses clarity.",
    "unscharf = blurred/imprecise.",
    "Philosophy"
  ],
  [
    "Das eigentliche Maß geistiger Reife ist die Fähigkeit, zwei scheinbar widerstreitende Wahrheiten auszuhalten.",
    "widerstreitende",
    "The true measure of intellectual maturity is the capacity to hold two seemingly conflicting truths.",
    "widerstreitend = conflicting/competing.",
    "Philosophy"
  ],
  [
    "Jede große Übersetzung ist zugleich ein stiller Liebesdienst an zwei verschiedenen Kulturen.",
    "Liebesdienst",
    "Every great translation is at the same time a quiet labor of love for two different cultures.",
    "der Liebesdienst = labor of love.",
    "Culture"
  ],
  [
    "Am Horizont des Verstehens tauchen stets neue Fragen auf, die den Geist wachhalten.",
    "wachhalten",
    "On the horizon of understanding, new questions constantly appear that keep the mind awake.",
    "wachhalten = keep awake/alive.",
    "Philosophy"
  ],
  [
    "Die wahre Kunst des Gesprächs besteht darin, dem anderen zuzuhören, als könnte er recht haben.",
    "recht haben",
    "The true art of conversation consists in listening to the other person as if they might be right.",
    "Hans-Georg Gadamer’s famous insight!",
    "Philosophy"
  ],
  [
    "Wer das Maß bewahrt, gewinnt in stürmischen Debatten eine stille, nachhaltige Autorität.",
    "Autorität",
    "Whoever keeps proportion gains a quiet, lasting authority in stormy debates.",
    "Maß bewahren = keep a sense of proportion.",
    "Rhetoric"
  ],
  [
    "Geistige Unabhängigkeit verlangt den Mut, auch gegen bequeme Mehrheitsmeinungen zu denken.",
    "Unabhängigkeit",
    "Intellectual independence requires the courage to think even against comfortable majority opinions.",
    "die Unabhängigkeit.",
    "Philosophy"
  ],
  [
    "Die Kraft der Sprache liegt darin, Brücken über Gräben zu schlagen, die unüberwindbar schienen.",
    "unüberwindbar",
    "The power of language lies in building bridges across chasms that seemed insurmountable.",
    "unüberwindbar = insurmountable.",
    "Language"
  ],
  [
    "Genau in diesem unscheinbaren Detail liegt, mit Goethe gesprochen, des Pudels Kern.",
    "des Pudels Kern",
    "Precisely in this inconspicuous detail lies, to speak with Goethe, the heart of the matter.",
    "Famous allusion to Goethe’s Faust.",
    "Proverbs"
  ],
  [
    "Man soll den Tag nicht vor dem Abend loben — warten wir erst die endgültigen Zahlen ab!",
    "vor dem Abend",
    "Don’t praise the day before evening — let’s wait for the final figures first!",
    "Classic German proverb.",
    "Proverbs"
  ],
  [
    "In der Kürze liegt die Würze, besonders bei einer Präsentation vor dem Vorstand.",
    "Kürze",
    "Brevity is the soul of wit, especially in a presentation before the board.",
    "Classic German proverb.",
    "Proverbs"
  ],
  [
    "Stille Wasser sind tief — hinter ihrer ruhigen Art verbirgt sich ein scharfer Verstand.",
    "Stille Wasser",
    "Still waters run deep — behind her quiet manner hides a sharp intellect.",
    "Classic proverb.",
    "Proverbs"
  ],
  [
    "Wer rastet, der rostet: geistige wie körperliche Beweglichkeit will täglich geübt sein.",
    "rastet",
    "If you rest, you rust: mental as well as physical agility wants to be practiced daily.",
    "rasten = rest; rosten = rust.",
    "Proverbs"
  ],
  [
    "Der Teufel steckt bekanntlich im Detail, weshalb wir jede Anlage sorgfältig prüfen.",
    "im Detail",
    "The devil is famously in the detail, which is why we check every appendix carefully.",
    "Universal idiom.",
    "Proverbs"
  ],
  [
    "Viele Köche verderben den Brei — benennen wir lieber eine einzige Projektverantwortliche.",
    "Brei",
    "Too many cooks spoil the broth — let’s rather name a single project lead.",
    "der Brei = porridge/broth.",
    "Proverbs"
  ],
  [
    "Wer A sagt, muss auch B sagen und die Konsequenzen seiner Entscheidung mittragen.",
    "A sagt",
    "Whoever says A must also say B and help bear the consequences of their decision.",
    "Commitment proverb.",
    "Proverbs"
  ],
  [
    "Morgenstund hat Gold im Mund, jedenfalls wenn man die erste Bahn im Morgengrauen nimmt.",
    "Morgenstund",
    "The early bird catches the worm (lit. morning hour has gold in its mouth), at least when taking the first train at dawn.",
    "Classic German proverb.",
    "Proverbs"
  ],
  [
    "Andere Länder, andere Sitten — genau das macht das Reisen doch so reizvoll.",
    "Sitten",
    "Different countries, different customs — that is precisely what makes traveling so charming.",
    "die Sitte = custom/norm.",
    "Proverbs"
  ],
  [
    "Not macht erfinderisch: Aus dem knappen Budget entstand unsere kreativste Lösung.",
    "erfinderisch",
    "Necessity is the mother of invention: our most creative solution emerged from the tight budget.",
    "erfinderisch = inventive.",
    "Proverbs"
  ],
  [
    "Kommt Zeit, kommt Rat — schlafen wir erst einmal eine Nacht über den Vorschlag.",
    "Kommt Zeit",
    "Time will tell / counsel comes with time — let’s first sleep on the proposal for a night.",
    "Calm German proverb.",
    "Proverbs"
  ],
  [
    "Hast du mal ’nen kurzen Moment? Ich hab ’ne Frage zur Abrechnung.",
    "’nen kurzen",
    "Got a quick moment? I’ve got a question about the invoice.",
    "Natural spoken contractions: ’nen = einen, ’ne = eine.",
    "Spoken German"
  ],
  [
    "Na ja, schwamm drüber — Hauptsache, am Ende hat alles reibungslos hingehauen!",
    "schwamm drüber",
    "Oh well, water under the bridge — main thing is everything worked out smoothly in the end!",
    "hinhauen (coll.) = work out.",
    "Spoken German"
  ],
  [
    "Das Wetter am Bodensee war heute echt der Hammer, gell?",
    "gell",
    "The weather at Lake Constance was seriously awesome today, right?",
    "Southern/Austrian warm tag question.",
    "Spoken German"
  ],
  [
    "Geh’n wir noch kurz auf ’nen Absacker in die Kneipe an der Ecke?",
    "Absacker",
    "Shall we pop over for a quick nightcap at the pub on the corner?",
    "der Absacker = nightcap drink.",
    "Spoken German"
  ],
  [
    "Ich bin heute völlig platt — die ganze Woche war ein einziger Marathon.",
    "platt",
    "I’m completely wiped out today — the whole week was one continuous marathon.",
    "platt sein (coll.) = exhausted/speechless.",
    "Spoken German"
  ],
  [
    "Kein Thema, ich springe morgen früh gern kurzfristig für dich ein.",
    "Kein Thema",
    "No problem at all, I’ll gladly fill in for you at short notice tomorrow morning.",
    "Kein Thema = no worries/no problem.",
    "Spoken German"
  ],
  [
    "Mal ehrlich: Das hätt’ ich dir vor zwei Jahren nie im Leben zugetraut!",
    "zugetraut",
    "Honestly: two years ago I never in my life would have thought you capable of that!",
    "jemandem etwas zutrauen.",
    "Spoken German"
  ],
  [
    "Lass gut sein, wir reden morgen mit kühlem Kopf noch einmal in Ruhe drüber.",
    "drüber",
    "Leave it be for now, we’ll talk it over calmly tomorrow with a cool head.",
    "drüber = spoken contraction of darüber.",
    "Spoken German"
  ],
  [
    "Ach, was soll’s — man lebt nur einmal, gönnen wir uns noch ein Stück Sachertorte!",
    "was soll’s",
    "Oh, what the heck — you only live once, let’s treat ourselves to another slice of Sachertorte!",
    "was soll’s = oh well / what the heck.",
    "Spoken German"
  ],
  [
    "Das klappt wie am Schnürchen, wenn alle Hand in Hand arbeiten.",
    "wie am Schnürchen",
    "That runs like clockwork when everyone works hand in hand.",
    "wie am Schnürchen = smoothly/like clockwork.",
    "Spoken German"
  ],
  [
    "Durch die gut gemeinte Reform wurde das Antragsformular leider bloß verschlimmbessert.",
    "verschlimmbessert",
    "Through the well-meaning reform, the application form was unfortunately merely made worse while trying to improve it.",
    "Iconic German satirical blend!",
    "Satire"
  ],
  [
    "Verlieren wir uns bitte nicht in kleinlicher Erbsenzählerei über drei Cent Differenz.",
    "Erbsenzählerei",
    "Let’s please not lose ourselves in petty nitpicking over a three-cent difference.",
    "Literally \"pea-counting\".",
    "Satire"
  ],
  [
    "Im sonntäglichen Feuilleton zerlegte der Kritiker den neuen Film mit feiner, trockener Ironie.",
    "Feuilleton",
    "In the Sunday arts section the critic dissected the new film with fine, dry irony.",
    "das Feuilleton = culture/essay pages.",
    "Satire"
  ],
  [
    "Seine scheinbar harmlose Lobeshymne triefte bei genauerem Hinhören vor feinem Spott.",
    "Spott",
    "Upon closer listening his seemingly harmless hymn of praise dripped with subtle mockery.",
    "der Spott = mockery/derision.",
    "Satire"
  ],
  [
    "Mit bissiger Satire hielt das Münchner Kabarett der Bürokratie den Spiegel vor.",
    "bissiger",
    "With biting satire the Munich cabaret held up a mirror to bureaucracy.",
    "bissig = biting/caustic.",
    "Satire"
  ],
  [
    "Die Polemik in jenem Leitartikel schoss stellenweise deutlich über das Ziel hinaus.",
    "Polemik",
    "The polemic in that editorial overshot the mark noticeably in places.",
    "übers Ziel hinausschießen.",
    "Satire"
  ],
  [
    "Ein trockener Seitenhieb genügte, um die aufgeblasene Rhetorik zum Einsturz zu bringen.",
    "Seitenhieb",
    "One dry dig/swipe sufficed to collapse the inflated rhetoric.",
    "der Seitenhieb = side-swipe/dig.",
    "Satire"
  ],
  [
    "Man sollte seine Schadenfreude zügeln — morgen könnte einem dasselbe Missgeschick passieren.",
    "Schadenfreude",
    "One should curb one’s gloating — tomorrow the same mishap could happen to oneself.",
    "Schaden + Freude.",
    "Satire"
  ],
  [
    "Die groteske Überzeichnung im Stück entlarvte die Absurdität leerer Managementfloskeln.",
    "Überzeichnung",
    "The grotesque exaggeration in the play exposed the absurdity of empty management clichés.",
    "die Überzeichnung = caricature/overstatement.",
    "Satire"
  ],
  [
    "Selbstironie ist die sympathischste Form von Humor, weil sie niemanden herabsetzt.",
    "Selbstironie",
    "Self-deprecating humor is the most likeable form of humor because it puts nobody down.",
    "die Selbstironie.",
    "Satire"
  ],
  [
    "Aktuell liegen uns noch keine endgültigen Zahlen vor, tatsächlich rechnen wir erst am Montag damit.",
    "tatsächlich",
    "Currently we do not yet have final figures; actually we don’t expect them until Monday.",
    "False friend: aktuell = current, tatsächlich = actually!",
    "False Friends"
  ],
  [
    "Eventuell verschieben wir den Workshop, aber schließlich werden alle Themen behandelt.",
    "Eventuell",
    "Possibly we will postpone the workshop, yet eventually all topics will be covered.",
    "False friend: eventuell = possibly, schließlich = eventually!",
    "False Friends"
  ],
  [
    "Eine vernünftige Entscheidung erfordert gerade in heiklen Lagen eine sensible Gesprächsführung.",
    "vernünftige",
    "A sensible decision requires sensitive communication especially in delicate situations.",
    "False friend: vernünftig = sensible, sensibel = sensitive!",
    "False Friends"
  ],
  [
    "Die neue Kollegin wirkte auf Anhieb sympathisch und zeigte sich äußerst mitfühlend.",
    "sympathisch",
    "The new colleague came across as immediately likeable and showed herself deeply sympathetic.",
    "False friend: sympathisch = likeable, mitfühlend = sympathetic!",
    "False Friends"
  ],
  [
    "Nach dem Studium bekam er eine Stelle in München und wurde bald Teamleiter.",
    "bekam",
    "After university he received a position in Munich and soon became team lead.",
    "False friend: bekommen = receive, werden = become!",
    "False Friends"
  ],
  [
    "Das alte Fabrikgebäude aus Backstein wurde in ein modernes Kunstzentrum umgewandelt.",
    "Fabrikgebäude",
    "The old brick factory building was converted into a modern art center.",
    "False friend: die Fabrik = factory (NOT fabric = der Stoff!).",
    "False Friends"
  ],
  [
    "Das Rathaus stammt aus der Renaissance und beherbergt heute ein kleines Stadtarchiv.",
    "Rathaus",
    "The town hall dates from the Renaissance and today houses a small city archive.",
    "False friend: das Rathaus = city hall (NOT rat house!).",
    "False Friends"
  ],
  [
    "Vorsicht bei Lebensmitteln: „Gift“ bedeutet im Deutschen niemals Geschenk, sondern Toxin!",
    "Gift",
    "Careful with food: \"Gift\" in German never means present (das Geschenk), but poison!",
    "Classic English–German false friend.",
    "False Friends"
  ],
  [
    "Ich habe mein Smartphone im Zug leider nicht wiedergefunden — es war schlicht unauffindbar.",
    "unauffindbar",
    "Unfortunately I didn’t find my smartphone on the train — it was simply nowhere to be found.",
    "Handy = mobile phone (pseudo-anglicism!).",
    "False Friends"
  ],
  [
    "Bei dieser anspruchsvollen Aufgabe brauchen wir ein hohes Maß an Konsequenz und Ausdauer.",
    "Konsequenz",
    "For this demanding task we need a high degree of consistency and perseverance.",
    "Konsequenz = consistency (as well as consequence)!",
    "False Friends"
  ],
  [
    "Ein seriöser Journalist prüft jede Behauptung, bevor er sie in den Druck gibt.",
    "seriöser",
    "A reputable/trustworthy journalist verifies every claim before sending it to print.",
    "seriös = reputable/solid (not merely serious = ernst).",
    "False Friends"
  ],
  [
    "Die Bedienung im kleinen Gasthof war ausgesprochen zuvorkommend und herzlich.",
    "zuvorkommend",
    "The service in the small inn was remarkably courteous and warm.",
    "zuvorkommend = obliging/courteous.",
    "Culture"
  ],
  [
    "In diesem Punkt sind wir gern bereit, Ihnen beim Liefertermin spürbar entgegenzukommen.",
    "entgegenzukommen",
    "On this point we are glad to meet you noticeably halfway on the delivery date.",
    "jemandem entgegenkommen = make a concession.",
    "Negotiation"
  ],
  [
    "Lassen Sie uns gemeinsam ausloten, wo ein für beide Seiten tragfähiger Kompromiss liegt.",
    "tragfähiger",
    "Let us explore together where a viable compromise for both sides lies.",
    "tragfähig = sustainable/viable.",
    "Negotiation"
  ],
  [
    "Darf ich an dieser Stelle kurz einhaken und einen alternativen Vorschlag unterbreiten?",
    "unterbreiten",
    "May I chime in briefly at this point and submit an alternative proposal?",
    "einen Vorschlag unterbreiten.",
    "Negotiation"
  ],
  [
    "Beim Qualitätsstandard steht ein Nachlass für unser Haus allerdings außer Frage.",
    "außer Frage",
    "On the quality standard, however, a reduction is out of the question for our firm.",
    "außer Frage stehen = be beyond question.",
    "Negotiation"
  ],
  [
    "Ich schlage vor, die strittigen Einzelheiten zunächst auszuklammern und das Grundgerüst festzuzurren.",
    "auszuklammern",
    "I propose setting aside the disputed details for now and locking in the core framework.",
    "ausklammern = bracket out/set aside.",
    "Negotiation"
  ],
  [
    "Wir sollten unsere Kerninteressen klar benennen, ohne die Gegenseite in die Ecke zu drängen.",
    "drängen",
    "We should name our core interests clearly without backing the other side into a corner.",
    "in die Ecke drängen.",
    "Negotiation"
  ],
  [
    "Durch das gegenseitige Einlenken konnte eine kostspielige Eskalation gerade noch abgewendet werden.",
    "Einlenken",
    "Through mutual yielding, a costly escalation could just be averted.",
    "einlenken = give in/relent constructively.",
    "Negotiation"
  ],
  [
    "Die Geschäftsführung hält sich vorerst sämtliche strategischen Optionen offen.",
    "offen",
    "Management is keeping all strategic options open for the time being.",
    "sich etwas offenhalten.",
    "Negotiation"
  ],
  [
    "Eine belastbare Partnerschaft lebt von klaren Zusagen und verlässlicher Umsetzung.",
    "belastbare",
    "A resilient partnership thrives on clear commitments and reliable execution.",
    "belastbar = resilient/robust.",
    "Negotiation"
  ],
  [
    "Wir nehmen Ihren konstruktiven Einwand gern mit und melden uns mit einer überarbeiteten Fassung.",
    "überarbeiteten",
    "We gladly take your constructive objection on board and will get back to you with a revised version.",
    "überarbeiten = revise/rework.",
    "Negotiation"
  ],
  [
    "Im Sinne einer zügigen Einigung schlagen wir eine hälftige Teilung der Zusatzkosten vor.",
    "hälftige",
    "In the interest of a swift agreement we propose a fifty-fifty split of the additional costs.",
    "hälftig = fifty-fifty/in half.",
    "Negotiation"
  ],
  [
    "Der Vorstand betonte, man strebe kein kurzfristiges Strohfeuer, sondern nachhaltiges Wachstum an.",
    "Strohfeuer",
    "The board emphasized they were aiming not for a short-lived flash in the pan, but sustainable growth.",
    "das Strohfeuer = flash in the pan.",
    "Negotiation"
  ],
  [
    "Die Verhandlungsatmosphäre blieb selbst in den zähesten Stunden erfreulich sachorientiert.",
    "sachorientiert",
    "The negotiating atmosphere remained gratifyingly issue-focused even in the toughest hours.",
    "sachorientiert = focused on substance.",
    "Negotiation"
  ],
  [
    "Ohne eine realistische Risikoabschätzung wäre jede Expansionsstrategie reiner Blindflug.",
    "Blindflug",
    "Without a realistic risk assessment, any expansion strategy would be flying blind.",
    "der Blindflug = flying blind.",
    "Negotiation"
  ],
  [
    "Die erfolgreiche Fusion verlangte neben finanzieller Disziplin vor allem kulturelles Fingerspitzengefühl.",
    "Fingerspitzengefühl",
    "The successful merger demanded cultural tact above all alongside financial discipline.",
    "das Fingerspitzengefühl = delicate tact/intuition.",
    "Negotiation"
  ],
  [
    "Der Entwurf wurde nach drei Überarbeitungsrunden einvernehmlich verabschiedet.",
    "einvernehmlich",
    "After three rounds of revision the draft was adopted by mutual consent.",
    "einvernehmlich = amicable/by mutual consent.",
    "Negotiation"
  ],
  [
    "Die klare Abgrenzung der Zuständigkeiten verhinderte spätere Reibungsverluste zwischen den Abteilungen.",
    "Reibungsverluste",
    "Clear demarcation of responsibilities prevented later friction losses between departments.",
    "der Reibungsverlust = friction loss.",
    "Negotiation"
  ],
  [
    "In heiklen Gesprächen zahlt sich souveräne Gelassenheit fast immer aus.",
    "zahlt sich",
    "In delicate talks poised composure almost always pays off.",
    "sich auszahlen = pay off.",
    "Negotiation"
  ],
  [
    "Gute Sprache glänzt nicht durch gestelzte Schwere, sondern durch mühelose Treffsicherheit.",
    "Treffsicherheit",
    "Good language shines not through stilted heaviness, but through effortless precision.",
    "die Treffsicherheit = sureness of aim.",
    "Mastery"
  ],
  [
    "Wer zwischen saloppem Alltagston und geschliffenem Essay wechseln kann, beherrscht die volle Klaviatur.",
    "Klaviatur",
    "Whoever can switch between casual everyday tone and polished essay commands the full keyboard.",
    "die volle Klaviatur beherrschen.",
    "Mastery"
  ],
  [
    "Die feinsten Bedeutungsunterschiede offenbaren sich oft im direkten Vergleich scheinbarer Synonyme.",
    "Bedeutungsunterschiede",
    "The finest shades of meaning often reveal themselves in direct comparison of apparent synonyms.",
    "Bedeutung + s + Unterschied.",
    "Mastery"
  ],
  [
    "Stilistische Eleganz entsteht, wenn jedes Wort genau das trägt, was der Gedanke verlangt.",
    "Eleganz",
    "Stylistic elegance arises when every word carries precisely what the thought demands.",
    "C2 prose ideal.",
    "Mastery"
  ],
  [
    "Das Deutsche erlaubt durch seine freie Vorfeldbesetzung eine außergewöhnliche rhythmische Vielfalt.",
    "Vorfeldbesetzung",
    "Through its flexible Vorfeld placement, German permits extraordinary rhythmic variety.",
    "Vorfeld + Besetzung.",
    "Mastery"
  ],
  [
    "Wer Gedichte von Rilke oder Erzählungen von Kafka im Original liest, hört ihre unverwechselbare Musik.",
    "unverwechselbare",
    "Whoever reads poems by Rilke or stories by Kafka in the original hears their unmistakable music.",
    "unverwechselbar = unmistakable.",
    "Literature"
  ],
  [
    "In den Romanen von Thomas Mann entfaltet sich die Kunst des langen, meisterhaft gebauten Satzes.",
    "entfaltet sich",
    "In Thomas Mann’s novels unfolds the art of the long, masterfully constructed sentence.",
    "sich entfalten = unfold/blossom.",
    "Literature"
  ],
  [
    "Die schlichte Klarheit von Ingeborg Bachmanns Prosa berührt noch Jahrzehnte später unmittelbar.",
    "unmittelbar",
    "The unadorned clarity of Ingeborg Bachmann’s prose still moves readers directly decades later.",
    "unmittelbar = immediate/direct.",
    "Literature"
  ],
  [
    "Im Deutschsprachigen begegnen sich norddeutsche Kargheit, rheinische Lebensfreude und alpine Herzlichkeit.",
    "Lebensfreude",
    "In the German-speaking world, northern austerity, Rhenish joie de vivre, and Alpine warmth meet.",
    "die Lebensfreude.",
    "Culture"
  ],
  [
    "Die Wiener Klassik von Haydn, Mozart und Beethoven prägte die Musikgeschichte der gesamten Welt.",
    "Musikgeschichte",
    "Viennese Classicism of Haydn, Mozart, and Beethoven shaped the music history of the entire world.",
    "die Musikgeschichte.",
    "Culture"
  ],
  [
    "In Zürich, Basel und Bern verbindet sich jahrhundertealte Demokratietradition mit weltweiter Forschung.",
    "Demokratietradition",
    "In Zurich, Basel, and Bern, centuries-old democratic tradition combines with global research.",
    "Compound noun mastery.",
    "DACH"
  ],
  [
    "Der Hamburger Hafen bildet seit Jahrhunderten das wirtschaftliche Tor Norddeutschlands zur Welt.",
    "Tor",
    "For centuries the Port of Hamburg has formed northern Germany’s economic gateway to the world.",
    "das Tor zur Welt.",
    "Geography"
  ],
  [
    "Zwischen den barocken Kuppeln Dresdens und den modernen Vierteln Berlins liegen faszinierende Kontraste.",
    "Kuppeln",
    "Between the baroque domes of Dresden and the modern districts of Berlin lie fascinating contrasts.",
    "die Kuppel = dome.",
    "Geography"
  ],
  [
    "Der Kölner Dom überragt mit seinen beiden gotischen Türmen noch heute das gesamte Rheintal.",
    "überragt",
    "With its twin Gothic towers Cologne Cathedral still towers over the entire Rhine valley today.",
    "überragen (inseparable) = tower above.",
    "Geography"
  ],
  [
    "Die Heidelberger Altstadt zwischen Neckar und Schlossberg inspirierte ganze Generationen von Dichtern.",
    "inspirierte",
    "Heidelberg’s old town between the Neckar and Castle Hill inspired entire generations of poets.",
    "inspirieren = inspire.",
    "Geography"
  ],
  [
    "In Salzburg klingen die Glocken der Altstadt an klaren Sommertagen bis weit in die Berge hinauf.",
    "klingen",
    "In Salzburg the bells of the old town ring far up into the mountains on clear summer days.",
    "klingen = sound/ring.",
    "Geography"
  ],
  [
    "Wer die Alpen zu Fuß überquert, erlebt die allmähliche Verwandlung von Sprache, Küche und Licht.",
    "Verwandlung",
    "Whoever crosses the Alps on foot experiences the gradual transformation of language, cuisine, and light.",
    "die Verwandlung = transformation/metamorphosis.",
    "Travel"
  ],
  [
    "Die Auseinandersetzung mit einer zweiten Sprache erweitert nicht nur den Horizont, sondern das Herz.",
    "Auseinandersetzung",
    "Engaging deeply with a second language widens not only the horizon, but the heart.",
    "die Auseinandersetzung = deep engagement.",
    "Language"
  ],
  [
    "In jedem gut geführten Gespräch schwingt die Freude an gemeinsamem Denken mit.",
    "schwingt",
    "In every well-conducted conversation resonates the joy of thinking together.",
    "mitschwingen = resonate along.",
    "Communication"
  ],
  [
    "Die Gabe, Kompliziertes einfach und dennoch genau auszudrücken, bleibt das höchste Kennzeichen von Meisterschaft.",
    "Kennzeichen",
    "The gift of expressing what is complex simply and yet accurately remains the highest hallmark of mastery.",
    "das Kennzeichen = hallmark/mark.",
    "Mastery"
  ],
  [
    "Selbst nach vielen Jahren entdeckt man im Deutschen immer wieder Wendungen von überraschender Schönheit.",
    "Wendungen",
    "Even after many years one keeps discovering turns of phrase of surprising beauty in German.",
    "die Wendung = turn of phrase.",
    "Language"
  ],
  [
    "Ein wacher Geist verknüpft Wissen aus verschiedenen Welten zu völlig neuen Perspektiven.",
    "verknüpft",
    "An alert mind links knowledge from different worlds into entirely new perspectives.",
    "verknüpfen = link/connect.",
    "Philosophy"
  ],
  [
    "Wer gelassen zuhört, bevor er antwortet, verleiht seinen eigenen Worten doppeltes Gewicht.",
    "verleiht",
    "Whoever listens calmly before answering lends double weight to their own words.",
    "verleihen (+ dat.) = lend/bestow.",
    "Communication"
  ],
  [
    "Die Schönheit präziser Sprache liegt darin, dass sie Gedanken sichtbar macht, die zuvor nur geahnt wurden.",
    "geahnt",
    "The beauty of precise language lies in making visible thoughts that previously were only sensed.",
    "ahnen = sense/divine.",
    "Language"
  ],
  [
    "Jede gemeisterte Hürde auf dem Weg von A1 bis C2 stärkt das Vertrauen in die eigene Lernfähigkeit.",
    "Lernfähigkeit",
    "Every mastered hurdle on the path from A1 to C2 strengthens confidence in one’s own capacity to learn.",
    "die Lernfähigkeit.",
    "Education"
  ],
  [
    "Sprachbeherrschung ist kein starrer Endpunkt, sondern eine lebenslange, bereichernde Entdeckungsreise.",
    "Entdeckungsreise",
    "Language mastery is no rigid endpoint, but a lifelong, enriching voyage of discovery.",
    "die Entdeckungsreise.",
    "Mastery"
  ],
  [
    "Zwischen den Wörtern wächst jene stille Vertrautheit, in der eine fremde Sprache zur eigenen Stimme wird.",
    "Vertrautheit",
    "Between the words grows that quiet familiarity in which a foreign language becomes one’s own voice.",
    "die Vertrautheit = familiarity/intimacy.",
    "Mastery"
  ],
  [
    "Auf den ersten Blick unscheinbar, erweist sich die Geduld als der zuverlässigste Motor jedes Erfolgs.",
    "unscheinbar",
    "Inconspicuous at first glance, patience proves to be the most reliable engine of every success.",
    "unscheinbar = unassuming/inconspicuous.",
    "Mastery"
  ],
  [
    "Wo Neugier und Disziplin Hand in Hand gehen, öffnen sich selbst die anspruchsvollsten Texte mühelos.",
    "mühelos",
    "Where curiosity and discipline walk hand in hand, even the most demanding texts open effortlessly.",
    "mühelos = effortlessly.",
    "Mastery"
  ],
  [
    "Ein präzises Bild sagt oft mehr als drei abstrakte Absätze voller Fachjargon.",
    "Fachjargon",
    "A precise image often says more than three abstract paragraphs full of technical jargon.",
    "der Fachjargon.",
    "Style"
  ],
  [
    "Die souveräne Beherrschung von Konjunktiv, Partizipialattribut und Modalpartikeln verleiht Ihrem Deutsch mühelosen Glanz.",
    "Glanz",
    "Confident command of subjunctive, participial attributes, and modal particles lends your German effortless luster.",
    "der Glanz = sheen/luster.",
    "Mastery"
  ],
  [
    "Möge Ihnen die deutsche Sprache fortan Türen zu Büchern, Gesprächen und Freundschaften öffnen!",
    "Möge",
    "May the German language henceforth open doors for you to books, conversations, and friendships!",
    "Optative Konjunktiv I: Möge...!",
    "Mastery"
  ],
  [
    "Bleiben Sie neugierig, lesen Sie weit über den eigenen Horizont hinaus und genießen Sie jede feine Nuance.",
    "genießen Sie",
    "Stay curious, read far beyond your own horizon, and enjoy every fine nuance.",
    "Formal imperative.",
    "Mastery"
  ],
  [
    "Die feine Balance zwischen Direktheit und Höflichkeit prägt den besten deutschsprachigen Umgangston.",
    "Umgangston",
    "The fine balance between directness and courtesy shapes the finest German-speaking tone of interaction.",
    "der Umgangston = manner/tone of address.",
    "Culture"
  ],
  [
    "Im Wechselspiel von Regel und Freiheit entfaltet jede große Kultursprache ihren unverwechselbaren Reiz.",
    "Wechselspiel",
    "In the interplay of rule and freedom, every great cultural language unfolds its unmistakable charm.",
    "das Wechselspiel = interplay.",
    "Language"
  ],
  [
    "Wer heute ein deutsches Buch aufschlägt, betritt einen lebendigen Gesprächsraum über Jahrhunderte hinweg.",
    "aufschlägt",
    "Whoever opens a German book today enters a living space of conversation spanning centuries.",
    "ein Buch aufschlagen = open a book.",
    "Literature"
  ],
  [
    "Jede souverän gemeisterte Debatte beginnt mit der aufrichtigen Wertschätzung für gute Gegenargumente.",
    "Wertschätzung",
    "Every confidently mastered debate begins with sincere appreciation for good counterarguments.",
    "die Wertschätzung = appreciation/esteem.",
    "Rhetoric"
  ],
  [
    "Zwischen klarem Gedanken und klarem Ausdruck besteht eine untrennbare, wechselseitige Freundschaft.",
    "wechselseitige",
    "Between clear thought and clear expression exists an inseparable, mutual friendship.",
    "wechselseitig = mutual/reciprocal.",
    "Style"
  ],
  [
    "Selbst in der nüchternsten Fachsprache bleibt Raum für Rhythmus, Klarheit und menschliche Präsenz.",
    "Präsenz",
    "Even in the most sober technical language there remains room for rhythm, clarity, and human presence.",
    "die Präsenz = presence.",
    "Style"
  ],
  [
    "Die Kunst des Fragens hält jedes Gespräch lebendig, lange nachdem die ersten Antworten gefunden sind.",
    "Fragens",
    "The art of questioning keeps every conversation alive long after the first answers are found.",
    "Nominalized infinitive.",
    "Communication"
  ],
  [
    "Wer eine Sprache bis in ihre leisesten Untertöne versteht, begegnet ihren Sprechern auf wahrer Augenhöhe.",
    "Augenhöhe",
    "Whoever understands a language down to its quietest undertones meets its speakers on true equal footing.",
    "auf Augenhöhe = at eye level / as equals.",
    "Mastery"
  ],
  [
    "Mit diesem letzten Satz schließen Sie den großen Bogen von den ersten Grüßen bis zur vollen C2-Meisterschaft.",
    "Bogen",
    "With this final sentence you close the grand arc from first greetings to full C2 mastery.",
    "den Bogen schließen.",
    "Mastery"
  ],
  [
    "Willkommen auf dem Gipfel der deutschen Sprache — die Aussicht von hier oben ist schlicht unvergleichlich!",
    "unvergleichlich",
    "Welcome to the summit of the German language — the view from up here is simply incomparable!",
    "unvergleichlich = incomparable.",
    "Mastery"
  ]
];

export const germanC2ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-c2-' + (i + 1),
  level: 'C2',
  freqBand: 'advanced',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));
