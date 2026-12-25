// German page content. an = Arbeitnehmer view, ag = Arbeitgeber view.
export const HERO = {
  an: { img: 'hero-an', alt: 'Hände halten ein Schreiben des Arbeitgebers, daneben ein gelber Textmarker', h: ['Gekündigt?', 'Sie haben', '<mark>drei Wochen.</mark>'],
    p: 'Wer sich gegen eine Kündigung wehren will, muss innerhalb von drei Wochen Klage erheben. Wir prüfen Ihr Schreiben und sagen Ihnen, wo Sie stehen.',
    cta: ['#check', 'Frist berechnen'] },
  ag: { img: 'hero-ag', alt: 'Hände blättern in einer Personalakte auf einem Schreibtisch im Büro', h: ['Trennung geplant?', 'Erst prüfen,', '<mark>dann schreiben.</mark>'],
    p: 'Form, Frist, Betriebsrat, Sonderkündigungsschutz: Fehler zeigen sich oft erst vor Gericht. Wir prüfen vorher und gestalten die Trennung rechtssicher.',
    cta: ['#kontakt', 'Vorhaben besprechen'] }
};

export const INTRO = {
  an: 'Ein Arbeitsvertrag ist schnell unterschrieben. Was darin steht, wird oft erst wichtig, wenn es <mark>Streit</mark> gibt. Dann zählen <mark>Fristen</mark>, <mark>Formulierungen</mark> und ein Plan.',
  ag: 'Personalentscheidungen kosten Zeit und Geld, wenn sie nicht halten. Gute Beratung beginnt <mark>vor der Unterschrift</mark>: beim <mark>Vertrag</mark>, bei der <mark>Abmahnung</mark> und vor jeder <mark>Kündigung</mark>.'
};

export const STATIONS = [
  { id: 'arbeitsvertrag', p: 'Bevor es Streit gibt, entscheidet der Wortlaut.', k: 'Einstieg', t: 'Arbeitsvertrag', img: 'vertrag', alt: 'Zwei Personen mit einem Vertrag am Besprechungstisch',
    an: ['Klauseln vor der Unterschrift prüfen', 'Befristung und Probezeit einordnen', 'Wettbewerbsverbot und Rückzahlungsklauseln'],
    ag: ['Verträge aktuell und wirksam gestalten', 'Befristungen formgerecht vereinbaren', 'Klauseln, die der AGB-Kontrolle standhalten'] },
  { id: 'abmahnung', p: 'Oft der erste Schritt zu einer späteren Kündigung.', k: 'Konflikt', t: 'Abmahnung', img: 'abmahnung', alt: 'Ein Schreiben liegt auf einer Werkbank neben Arbeitshandschuhen',
    an: ['Vorwurf und Form prüfen', 'Gegendarstellung zur Personalakte', 'Entfernung aus der Akte verlangen'],
    ag: ['Pflichtverstoß konkret benennen', 'Warnfunktion richtig formulieren', 'Spätere Kündigung sauber vorbereiten'] },
  { id: 'kuendigung', p: 'Jetzt zählen Fristen und saubere Form.', k: 'Trennung', t: 'Kündigung', img: 'kuendigung', alt: 'Ein gepackter Karton mit Zimmerpflanze auf einem leeren Schreibtisch',
    an: ['Kündigungsschutzklage fristgerecht erheben', 'Sonderkündigungsschutz prüfen', 'Weiterbeschäftigung oder Abfindung verhandeln'],
    ag: ['Kündigungsgrund und Sozialauswahl prüfen', 'Betriebsrat ordnungsgemäß anhören', 'Zustellung beweisbar organisieren'] },
  { id: 'aufhebungsvertrag', p: 'Ein Ende im Einvernehmen, mit Folgen für beide Seiten.', k: 'Einigung', t: 'Aufhebungsvertrag', img: 'aufhebung', alt: 'Ein Stift liegt auf einem mehrseitigen Vertrag, eine Hand zögert darüber',
    an: ['Sperrzeit beim Arbeitslosengeld vermeiden', 'Abfindung, Freistellung und Urlaub regeln', 'Nie unter Zeitdruck unterschreiben'],
    ag: ['Faire Verhandlung führen und dokumentieren', 'Ausgleichsklausel rechtssicher fassen', 'Offene Ansprüche abschließend regeln'] },
  { id: 'arbeitszeugnis', p: 'Wenige Sätze, die den nächsten Schritt prägen.', k: 'Abschluss', t: 'Arbeitszeugnis', img: 'zeugnis', alt: 'Ein Zeugnis in einer Dokumentenmappe auf einem Schreibtisch',
    an: ['Zeugnissprache entschlüsseln', 'Berichtigung verlangen', 'Note und Schlussformel verhandeln'],
    ag: ['Wahr und wohlwollend formulieren', 'Berichtigungsstreit vermeiden', 'Zeugnis im Vergleich mitregeln'] },
  { id: 'betriebsrat', p: 'Wo es einen Betriebsrat gibt, redet er mit.', k: 'Mitbestimmung', t: 'Betriebsrat', img: 'betriebsrat', alt: 'Ein kleiner Besprechungsraum mit Stühlen, Unterlagen und Kaffeetassen',
    an: ['Rechte bei Versetzung und Kündigung', 'Sozialplan und Interessenausgleich', 'Ansprüche aus Betriebsvereinbarungen'],
    ag: ['Mitbestimmungsrechte richtig einordnen', 'Betriebsvereinbarungen verhandeln', 'Umstrukturierungen planen'] }
];

export const CLAUSES = [
  { id: 'art', txt: 'hiermit kündigen wir das mit Ihnen bestehende Arbeitsverhältnis <mark>außerordentlich, hilfsweise ordentlich</mark>,', ref: '§ 626 BGB', t: 'Art der Kündigung',
    an: 'Eine fristlose Kündigung braucht einen wichtigen Grund und muss binnen zwei Wochen ab Kenntnis erklärt werden. Beides lässt sich angreifen.',
    ag: 'Fristlos nur mit wichtigem Grund und innerhalb von zwei Wochen. Die hilfsweise ordentliche Kündigung sichert ab, braucht aber eine eigene Prüfung.' },
  { id: 'frist', txt: 'und zwar <mark>zum nächstmöglichen Zeitpunkt</mark>.', ref: '§ 622 BGB', t: 'Kündigungsfrist',
    an: 'Welcher Tag gemeint ist, ergibt sich aus Gesetz, Vertrag oder Tarifvertrag. Eine zu kurz berechnete Frist kostet Sie Gehalt.',
    ag: 'Gesetz, Vertrag und Tarifvertrag abgleichen. Ein klares Enddatum vermeidet Streit über die Auslegung.' },
  { id: 'frei', txt: 'Ab sofort sind Sie <mark>unter Anrechnung Ihres Resturlaubs freigestellt</mark>.', ref: 'Freistellung', t: 'Freistellung und Urlaub',
    an: 'Urlaub ist damit nur verbraucht, wenn die Freistellung unwiderruflich ist. Auch Boni, Dienstwagen und Zwischenverdienst gehören geprüft.',
    ag: 'Die Anrechnung wirkt nur bei unwiderruflicher Freistellung. Vergütung und Zwischenverdienst sollten geregelt sein.' },
  { id: 'agentur', txt: 'Bitte <mark>melden Sie sich unverzüglich arbeitsuchend</mark>.', ref: '§ 38 SGB III', t: 'Meldung bei der Agentur',
    an: 'Liegen weniger als drei Monate bis zum Ende, bleiben Ihnen dafür nur drei Tage. Sonst droht eine Sperrzeit.',
    ag: 'Arbeitgeber sollen auf die Meldepflicht hinweisen (§ 2 SGB III). Der Satz gehört deshalb ins Schreiben.' },
  { id: 'form', txt: 'Mit freundlichen Grüßen<span class="sign" aria-hidden="true"></span><mark>Unterschrift im Original</mark>', ref: '§ 623 BGB', t: 'Schriftform',
    an: 'E-Mail, Fax oder Messenger genügen nicht. Unterschreibt ein Vertreter ohne Vollmachtsurkunde, ist sofortiges Zurückweisen möglich (§ 174 BGB).',
    ag: 'Nur das eigenhändig unterschriebene Original wirkt. Vollmacht beilegen und den Zugang beweisbar machen.' }
];

export const STAGES = [
  { t: 'Klage', w: 'innerhalb von 3 Wochen', p: 'Die Klage geht zum Arbeitsgericht. Damit bleibt die Kündigung angreifbar.' },
  { t: 'Gütetermin', w: 'meist nach wenigen Wochen', p: 'Ein erster Termin allein mit der Vorsitzenden oder dem Vorsitzenden. Viele Verfahren enden hier mit einem Vergleich.' },
  { t: 'Kammertermin', w: 'einige Monate später', p: 'Gelingt keine Einigung, verhandelt die Kammer mit zwei ehrenamtlichen Richterinnen oder Richtern.' },
  { t: 'Urteil oder Vergleich', w: 'Abschluss', p: 'Weiterbeschäftigung, Beendigung mit Abfindung oder ein anderes Ergebnis. Gegen Urteile ist oft Berufung möglich.' }
];

export const FAQ = [
  ['Wie lange habe ich nach einer Kündigung Zeit?', 'Drei Wochen ab Zugang der schriftlichen Kündigung, um Kündigungsschutzklage beim Arbeitsgericht zu erheben (§ 4 KSchG). Wird die Frist versäumt, gilt die Kündigung in der Regel als wirksam.'],
  ['Habe ich Anspruch auf eine Abfindung?', 'Nicht automatisch. Abfindungen entstehen meist durch Verhandlung oder Vergleich, außerdem aus Sozialplänen oder einem Angebot nach § 1a KSchG.'],
  ['Soll ich einen Aufhebungsvertrag unterschreiben?', 'Nicht ungeprüft. Er beendet das Arbeitsverhältnis ohne Kündigungsschutz und kann eine Sperrzeit beim Arbeitslosengeld auslösen.'],
  ['Ist eine Kündigung per E-Mail wirksam?', 'Nein. Die Kündigung eines Arbeitsverhältnisses braucht die Schriftform mit eigenhändiger Unterschrift (§ 623 BGB).'],
  ['Wer zahlt die Anwaltskosten im Arbeitsgericht?', 'In der ersten Instanz trägt jede Seite ihre Anwaltskosten selbst, auch wenn sie gewinnt (§ 12a ArbGG). Eine Rechtsschutzversicherung kann die Kosten übernehmen.'],
  ['Beraten Sie Arbeitnehmer und Arbeitgeber?', 'Ja, beide Seiten, aber in derselben Angelegenheit immer nur eine. Vor jeder Annahme prüfen wir, ob ein Interessenkonflikt besteht.']
];
