// Services page: per station id. an = Arbeitnehmer, ag = Arbeitgeber.
export const DETAIL = {
  arbeitsvertrag: {
    lead: 'Der Arbeitsvertrag regelt mehr als Gehalt und Urlaub. Befristung, Probezeit, Überstunden, Wettbewerbsverbot und Ausschlussfristen entscheiden später oft über Ansprüche.',
    an: ['Nicht unter Zeitdruck unterschreiben', 'Zusagen schriftlich festhalten lassen', 'Ausschlussfristen im Vertrag markieren'],
    ag: ['Befristung vor Arbeitsbeginn schriftlich vereinbaren', 'Wesentliche Bedingungen nach dem Nachweisgesetz dokumentieren', 'Ältere Vertragsmuster auf unwirksame Klauseln prüfen'],
    faq: [['Gilt auch ein mündlicher Arbeitsvertrag?', 'Ja, ein unbefristetes Arbeitsverhältnis kann mündlich zustande kommen. Die wesentlichen Bedingungen muss der Arbeitgeber dennoch nach dem Nachweisgesetz dokumentieren. Eine Befristung braucht die Schriftform (§ 14 Abs. 4 TzBfG).'],
      ['Was sind Ausschlussfristen?', 'Klauseln, nach denen Ansprüche verfallen, wenn sie nicht innerhalb einer bestimmten Zeit geltend gemacht werden. Oft sind es nur wenige Monate.']]
  },
  abmahnung: {
    lead: 'Eine Abmahnung rügt ein konkretes Verhalten und warnt vor Folgen für das Arbeitsverhältnis. Ist sie ungenau oder unberechtigt, kann man sich dagegen wehren.',
    an: ['Nichts unterschreiben, was den Vorwurf bestätigt', 'Den Ablauf mit Datum und Zeugen notieren', 'Vor einer Gegendarstellung beraten lassen'],
    ag: ['Verhalten mit Ort, Datum und Uhrzeit beschreiben', 'Klar benennen, was künftig erwartet wird', 'Den Zugang beweisbar dokumentieren'],
    faq: [['Gibt es eine Frist gegen eine Abmahnung?', 'Eine gesetzliche Klagefrist gibt es nicht. Ausschlussfristen aus Vertrag oder Tarifvertrag sollten dennoch geprüft werden.'],
      ['Braucht es vor einer Kündigung immer eine Abmahnung?', 'Bei steuerbarem Fehlverhalten in der Regel ja. Bei besonders schweren Pflichtverletzungen kann sie entbehrlich sein.']]
  },
  kuendigung: {
    lead: 'Bei einer Kündigung zählt jeder Tag. Innerhalb von drei Wochen ab Zugang muss die Klage beim Arbeitsgericht sein, sonst gilt die Kündigung in der Regel als wirksam.',
    an: ['Den Zugangstag sofort notieren', 'Bei der Agentur für Arbeit melden', 'Nichts unterschreiben, bevor es geprüft ist'],
    ag: ['Kündigungsgrund und Unterlagen zusammenstellen', 'Den Betriebsrat vor der Kündigung anhören', 'Sonderkündigungsschutz abfragen, etwa bei Schwangerschaft, Schwerbehinderung oder Elternzeit'],
    faq: [['Gilt das Kündigungsschutzgesetz für mich?', 'In der Regel, wenn das Arbeitsverhältnis länger als sechs Monate besteht und der Betrieb mehr als zehn Beschäftigte hat. Die Klagefrist von drei Wochen gilt auch in Kleinbetrieben.'],
      ['Kann während einer Krankheit gekündigt werden?', 'Ja. Eine Krankheit verhindert nicht, dass eine Kündigung zugeht. Ob sie wirksam ist, hängt von den Gründen ab.']]
  },
  aufhebungsvertrag: {
    lead: 'Ein Aufhebungsvertrag beendet das Arbeitsverhältnis einvernehmlich, ohne Kündigungsfrist und ohne Kündigungsschutz. Einmal unterschrieben, lässt er sich nur selten rückgängig machen.',
    an: ['Bedenkzeit verlangen', 'Folgen für das Arbeitslosengeld prüfen lassen', 'Freistellung, Urlaub und Zeugnis mitregeln'],
    ag: ['Das Angebot ohne Drucksituation unterbreiten', 'Die Schriftform einhalten (§ 623 BGB)', 'Offene Ansprüche abschließend erfassen'],
    faq: [['Kann ich den Vertrag widerrufen?', 'In der Regel nicht, auch wenn er zu Hause unterschrieben wurde. In Einzelfällen kann das Gebot fairen Verhandelns verletzt sein.'],
      ['Droht eine Sperrzeit beim Arbeitslosengeld?', 'Möglich. Wer am Verlust des Arbeitsplatzes mitwirkt, riskiert eine Sperrzeit, wenn kein wichtiger Grund vorliegt.']]
  },
  arbeitszeugnis: {
    lead: 'Das Zeugnis begleitet jede Bewerbung. Formulierungen, die freundlich klingen, können eine schwache Note bedeuten.',
    an: ['Bei Anlass ein Zwischenzeugnis verlangen', 'Den Entwurf mit den eigenen Aufgaben vergleichen', 'Korrekturen zeitnah fordern'],
    ag: ['Das Zeugnis zeitnah ausstellen', 'Aufgaben vollständig und konkret beschreiben', 'Bewertungen belegbar und einheitlich formulieren'],
    faq: [['Habe ich Anspruch auf ein Zeugnis?', 'Ja, beim Ende des Arbeitsverhältnisses (§ 109 GewO). Auf Wunsch als qualifiziertes Zeugnis mit Angaben zu Leistung und Verhalten.'],
      ['Kann ich Dank und gute Wünsche verlangen?', 'Nach der Rechtsprechung besteht darauf grundsätzlich kein Anspruch. Häufig lässt sich die Schlussformel aber verhandeln.']]
  },
  betriebsrat: {
    lead: 'Wo es einen Betriebsrat gibt, redet er bei Kündigungen, Versetzungen und Umstrukturierungen mit. Das Betriebsverfassungsgesetz legt fest, wie weit.',
    an: ['Die Anhörung vor der Kündigung prüfen lassen', 'Widerspruch des Betriebsrats und Weiterbeschäftigung klären', 'Ansprüche aus dem Sozialplan berechnen lassen'],
    ag: ['Beteiligungsrechte vor jeder Maßnahme prüfen', 'Vollständig und rechtzeitig unterrichten', 'Interessenausgleich und Sozialplan früh planen'],
    faq: [['Was passiert, wenn der Betriebsrat nicht angehört wurde?', 'Die Kündigung ist dann unwirksam (§ 102 Abs. 1 BetrVG).'],
      ['Beraten Sie auch Betriebsräte?', 'Ja. In derselben Angelegenheit vertreten wir jedoch immer nur eine Seite.']]
  }
};

export const FAQ_KONTAKT = [
  ['Die Frist endet in wenigen Tagen. Was tun?', 'Rufen Sie an, statt nur das Formular zu nutzen. Halten Sie das Kündigungsschreiben und den Tag des Zugangs bereit.'],
  ['Was kostet mich eine Anfrage?', 'Die Anfrage verpflichtet Sie zu nichts. Über Kosten sprechen wir, bevor Sie uns beauftragen.'],
  ['Sind meine Angaben vertraulich?', 'Ja. Anwältinnen und Anwälte unterliegen der Verschwiegenheit. Schicken Sie über das Formular trotzdem nur, was für die erste Einordnung nötig ist.']
];
