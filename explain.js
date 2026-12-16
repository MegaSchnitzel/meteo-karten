/* Deutsche Erklärungen zu jeder Regel: Text und Werte [Wert, wofür/wann].
   Geschrieben nach dem Originaltext in data/rules.json (Stand siehe EXPLAIN_STAND). Ändert die EASA eine Regel, markiert die App die Erklärung zum Prüfen. */
window.EXPLAIN_STAND={"air-ops": "Revision 24, March 2026", "sera": "Revision from August 2025", "aircrew": "Revision from October 2026"};
window.EXPLAIN={
"NCO.GEN.100": [
"Welche Behörde für dich zuständig ist, hängt vom Eintragungsstaat des Luftfahrzeugs ab: Zuständig ist die Behörde, die der EU-Mitgliedstaat bestimmt, in dem das Flugzeug eingetragen ist. Ist das Flugzeug in einem Drittstaat (außerhalb der EU) eingetragen, ist die Behörde des Mitgliedstaats zuständig, in dem der Betreiber seinen Hauptsitz hat, niedergelassen ist oder wohnt.",
[
[
"Eintragungsstaat (EU)",
"zuständige Behörde für EU-registrierte Luftfahrzeuge"
],
[
"Sitz/Wohnort des Betreibers",
"zuständige Behörde, wenn das Luftfahrzeug in einem Drittstaat registriert ist"
]
]
],
"NCO.GEN.103": [
"Einführungsflüge (Schnupperflüge) nach Artikel 6(4a)(c) dürfen nach Part-NCO durchgeführt werden, wenn alle Bedingungen erfüllt sind: Start und Landung am selben Flugplatz oder Landeplatz, nur VFR bei Tag, eine benannte verantwortliche Person überwacht die Sicherheit, und alle weiteren Auflagen der Behörde werden eingehalten.",
[
[
"gleicher Platz",
"Start und Ende am selben Flugplatz/Landeplatz"
],
[
"VFR bei Tag",
"einzige erlaubte Flugart"
],
[
"benannte Person",
"verantwortlich für die Sicherheit der Einführungsflüge"
]
]
],
"NCO.GEN.105": [
"Der verantwortliche Pilot (PIC) trägt die Verantwortung für die Sicherheit des Luftfahrzeugs, der Besatzung, der Passagiere und der Fracht. Er entscheidet über Beginn, Fortsetzung, Abbruch oder Umleitung des Flugs und sorgt dafür, dass Verfahren und Checklisten eingehalten werden.\n\nEr darf einen Flug nur beginnen, wenn: das Luftfahrzeug lufttüchtig und ordnungsgemäß eingetragen ist; die nötigen Instrumente und Ausrüstungen eingebaut und funktionsfähig sind (außer die MEL erlaubt den Ausfall); Masse und Schwerpunkt innerhalb der Grenzen liegen; Ausrüstung, Gepäck und Fracht richtig verladen und gesichert sind und eine Notevakuierung möglich bleibt; die Betriebsgrenzen aus dem Flughandbuch (AFM) nie überschritten werden; und eine nötige PBN-Navigationsdatenbank passt und aktuell ist.\n\nEr fliegt nicht, wenn er durch Verletzung, Krankheit, Müdigkeit oder psychoaktive Substanzen beeinträchtigt ist. Ist seine Leistungsfähigkeit im Flug deutlich vermindert (z. B. Müdigkeit, Krankheit, Sauerstoffmangel), fliegt er nicht über den nächsten wettermäßig geeigneten Flugplatz hinaus.\n\nWeitere Pflichten: Entscheidung über die Annahme des Flugzeugs mit Mängeln nach CDL/MEL; Eintrag von Betriebsdaten und Mängeln im Bordbuch nach dem Flug; in kritischen Flugphasen sitzen alle Besatzungsmitglieder auf ihren Plätzen und tun nur sicherheitsnötige Dinge; er darf gefährliche Personen, Gepäck oder Fracht ablehnen oder von Bord bringen; er meldet gefährliches Wetter oder gefährliche Flugbedingungen sofort an ATS; im Notfall darf er von Regeln abweichen; im Flug bleibt er angeschnallt und an den Steuern (außer ein anderer Pilot übernimmt); er meldet unrechtmäßige Eingriffe sofort der Behörde und Unfälle mit schwerer Verletzung, Tod oder erheblichem Schaden auf dem schnellsten Weg.",
[
[
"kritische Flugphasen",
"Besatzung angeschnallt auf ihren Plätzen, keine Nebentätigkeiten"
],
[
"nächster wettermäßig geeigneter Platz",
"nicht weiterfliegen, wenn Leistungsfähigkeit deutlich vermindert"
],
[
"Bordbuch / technisches Bordbuch",
"Betriebsdaten und Mängel nach Flug oder Flugserie eintragen"
],
[
"sofort",
"Meldung gefährlicher Wetter- oder Flugbedingungen an ATS"
],
[
"schnellstmöglich",
"Unfallmeldung bei schwerer Verletzung, Tod oder erheblichem Schaden"
]
]
],
"NCO.GEN.110": [
"Der PIC muss die Gesetze, Vorschriften und Verfahren der Staaten einhalten, in denen er fliegt. Er muss die Regeln für die überflogenen Gebiete, die benutzten Flugplätze und die zugehörigen Navigationseinrichtungen kennen, soweit sie für seine Aufgaben wichtig sind.",
[]
],
"NCO.GEN.115": [
"Ein Flugzeug oder Tragschrauber darf auf der Bewegungsfläche nur gerollt werden, wenn am Steuer ein entsprechend qualifizierter Pilot sitzt oder eine vom Betreiber bestimmte Person, die: im Rollen dieses Musters ausgebildet ist, im Sprechfunk ausgebildet ist (wenn Funk nötig ist), über Flugplatzlayout, Rollwege, Schilder, Markierungen, Befeuerung, ATC-Signale, Sprechgruppen und Verfahren unterwiesen ist, und die Standards für sicheres Rollen am Flugplatz einhalten kann.",
[]
],
"NCO.GEN.120": [
"Der Rotor eines Hubschraubers darf zum Zweck eines Flugs nur mit Motorkraft gedreht werden, wenn ein qualifizierter Pilot an den Steuern sitzt.",
[]
],
"NCO.GEN.125": [
"Tragbare elektronische Geräte (PED), auch ein elektronisches Flight Bag (EFB), sind an Bord nicht erlaubt, wenn sie die Systeme und die Ausrüstung des Luftfahrzeugs stören oder den Piloten beim Fliegen beeinträchtigen könnten. Der PIC entscheidet darüber.",
[]
],
"NCO.GEN.130": [
"Außer bei Flügen mit Start und Landung am selben Platz muss der Betreiber jederzeit Listen über die an Bord mitgeführte Not- und Überlebensausrüstung bereithalten, damit sie sofort an Rettungsleitstellen (RCC) weitergegeben werden können.",
[
[
"RCC",
"Rettungsleitstelle, bekommt die Ausrüstungsliste sofort"
],
[
"Ausnahme",
"Start und Landung am selben Platz"
]
]
],
"NCO.GEN.135": [
"An Bord müssen bei jedem Flug (als Original oder Kopie, wenn nicht anders angegeben) mitgeführt werden: Flughandbuch (AFM); Original des Eintragungsscheins; Original des Lufttüchtigkeitszeugnisses (CofA); Lärmschutzzeugnis (falls vorhanden); Liste besonderer Genehmigungen (falls vorhanden); Funklizenz (falls vorhanden); Haftpflicht-Versicherungsnachweis; Bordbuch; Angaben zum aufgegebenen Flugplan (falls vorhanden); aktuelle Luftfahrtkarten für die Strecke und mögliche Ausweichstrecken; Verfahren und Sichtzeichen für das Abfangen; MEL oder CDL (falls vorhanden); und alle weiteren nötigen Unterlagen.\n\nAusnahme: Bei Flügen mit Start und Landung am selben Platz oder innerhalb eines von der Behörde festgelegten Gebiets dürfen Eintragungsschein bis Bordbuch (Punkte 2 bis 8) am Platz bleiben. Auf Verlangen der Behörde muss der PIC die Unterlagen in angemessener Zeit vorlegen.",
[
[
"Original",
"Eintragungsschein und Lufttüchtigkeitszeugnis"
],
[
"Punkte (a)(2)–(8)",
"dürfen am Platz bleiben bei lokalen Flügen oder im festgelegten Gebiet"
],
[
"Abfangverfahren",
"Verfahren und Sichtzeichen müssen an Bord sein"
]
]
],
"NCO.GEN.140": [
"Gefahrgut wird nach ICAO Anhang 18 und den Technischen Anweisungen (Doc 9284) transportiert. Gefahrgut dürfen nur Betreiber mit Genehmigung nach Part-SPA Subpart G befördern. Ausnahmen: Stoffe, die nicht unter die Technischen Anweisungen fallen; Dinge, die Passagiere oder der PIC nach Teil 8 der Anweisungen bei sich oder im Gepäck tragen; Betreiber von ELA2-Luftfahrzeugen.\n\nDer PIC verhindert, dass Gefahrgut unbeabsichtigt an Bord kommt, meldet Gefahrgut-Unfälle und -Vorfälle sofort der Behörde und dem Staat des Ereignisses und informiert die Passagiere über Gefahrgut. Gegenstände, die der Flugsicherheit dienen (z. B. Feuerlöscher), gelten als erlaubt; der PIC sorgt dafür, dass sie sicher verpackt und verladen sind.",
[
[
"ICAO Anhang 18 / Doc 9284",
"Grundlage für Gefahrguttransport"
],
[
"Part-SPA Subpart G",
"Genehmigung für Gefahrguttransport"
],
[
"ELA2",
"Betreiber dieser Luftfahrzeuge sind ausgenommen"
]
]
],
"NCO.GEN.145": [
"Der Betreiber muss Sicherheitsmaßnahmen umsetzen, die die Behörde anordnet, und verbindliche Sicherheitsinformationen der EASA befolgen, insbesondere Lufttüchtigkeitsanweisungen (Airworthiness Directives, AD).",
[]
],
"NCO.GEN.150": [
"Für jeden Flug oder jede Flugserie werden Angaben zum Luftfahrzeug, zur Besatzung und zu jeder Reise in einem Bordbuch (journey log) oder etwas Gleichwertigem aufbewahrt.",
[]
],
"NCO.GEN.155": [
"Eine Mindestausrüstungsliste (MEL) kann erstellt werden. Sie erlaubt den Betrieb mit bestimmten ausgefallenen Instrumenten oder Ausrüstungen bei Flugbeginn unter festgelegten Bedingungen. Sie wird für jedes einzelne Luftfahrzeug erstellt, beruht auf der Master-MEL (MMEL) des Herstellers und darf nicht weniger streng sein als diese. Die MEL und jede Änderung werden der Behörde gemeldet (nicht genehmigt).",
[
[
"MMEL",
"Grundlage der MEL, die MEL darf nicht weniger streng sein"
],
[
"melden",
"MEL und Änderungen werden der Behörde mitgeteilt"
]
]
],
"NCO.OP.100": [
"Der PIC darf nur Flugplätze und Landeplätze nutzen, die für das Muster und die Art des Betriebs geeignet sind.",
[]
],
"NCO.OP.101": [
"Vor jedem Abflug prüft der PIC, dass der Höhenmesser richtig funktioniert. In allen Flugphasen verwendet er die passende Höhenmessereinstellung und beachtet die Verfahren des Flugplatz- oder Luftraumstaats.",
[]
],
"NCO.OP.111": [
"Bei Instrumentenanflügen darf die Entscheidungshöhe (DH) bzw. Sinkflugmindesthöhe (MDH) nicht unter dem höchsten dieser Werte liegen: Hindernisfreiheitshöhe (OCH) der Luftfahrzeugkategorie, veröffentlichte DH/MDH des Verfahrens, Systemminimum aus Tabelle 1, Mindest-DH/MDH laut Flughandbuch. Die DH gilt für 3D-Anflüge und für 2D-Anflüge mit CDFA-Technik, die MDH für 2D-Anflüge ohne CDFA.",
[
[
"200 ft",
"ILS/MLS/GLS, GNSS/SBAS (LPV), PAR"
],
[
"250 ft",
"GNSS/SBAS (LP), GNSS (LNAV), LNAV/VNAV, LOC, VOR/DME, Hubschrauber-PinS, SRA bis ½ NM"
],
[
"300 ft",
"VOR, NDB/DME, SRA bis 1 NM"
],
[
"350 ft",
"NDB, VDF, SRA bis 2 NM oder mehr"
]
]
],
"NCO.OP.112": [
"Beim Platzrundenanflug (Circling) mit Flugzeugen darf die MDH nicht unter dem höchsten dieser Werte liegen: veröffentlichte Circling-OCH, Wert aus Tabelle 1, DH/MDH des vorherigen Instrumentenanflugs. Die Mindestsicht ist der höhere Wert aus veröffentlichter Circling-Sicht und Tabelle 1.",
[
[
"Kat. A: 400 ft / 1 500 m",
"MDH und Mindestsicht Circling"
],
[
"Kat. B: 500 ft / 1 500 m",
"MDH und Mindestsicht Circling"
],
[
"Kat. C: 600 ft / 2 400 m",
"MDH und Mindestsicht Circling"
],
[
"Kat. D: 700 ft / 3 600 m",
"MDH und Mindestsicht Circling"
]
]
],
"NCO.OP.115": [
"Der PIC benutzt die vom Flugplatzstaat veröffentlichten Abflug- und Anflugverfahren für die verwendete Piste/FATO. Er darf davon abweichen, wenn die Hindernisfreiheit gewahrt bleibt, die Betriebsbedingungen voll berücksichtigt werden und eine ATC-Freigabe eingehalten wird, oder wenn er von ATC per Radar geführt wird (Radar-Vektoren).",
[]
],
"NCO.OP.120": [
"Der PIC berücksichtigt veröffentlichte Lärmminderungsverfahren. Sicherheit hat aber immer Vorrang vor Lärmminderung.",
[]
],
"NCO.OP.125": [
"Der PIC sorgt dafür, dass genug Kraftstoff/Energie und Öl an Bord ist. Dabei berücksichtigt er das Wetter, alles was die Flugleistung beeinflusst, erwartete Verzögerungen und vernünftigerweise zu erwartende Unwägbarkeiten.\n\nEr plant eine Endreserve (final reserve fuel), die für eine sichere Landung geschützt bleibt. Für ihre Menge berücksichtigt er in dieser Reihenfolge: 1. wie gefährlich eine Notlandung ohne Kraftstoff für Menschen und Sachen wäre, 2. wie wahrscheinlich es ist, dass die Reserve durch Unerwartetes nicht mehr geschützt werden kann.\n\nStarten darf er nur mit genug Kraftstoff: ohne vorgeschriebenen Ausweichflugplatz bis zum geplanten Landeplatz plus Endreserve; mit Ausweichflugplatz bis zum Ziel, dann weiter zum Ausweichflugplatz, plus Endreserve. Die konkreten Minuten für die Endreserve stehen in AMC1 NCO.OP.125.",
[
[
"Endreserve",
"immer geschützt, damit eine sichere Landung möglich bleibt"
],
[
"Priorität 1",
"Gefahr bei Notlandung nach Kraftstoffmangel"
],
[
"Priorität 2",
"Wahrscheinlichkeit, dass die Reserve nicht geschützt werden kann"
],
[
"ohne Ausweichplatz",
"Ziel + Endreserve"
],
[
"mit Ausweichplatz",
"Ziel + Ausweichplatz + Endreserve"
]
]
],
"AMC1 NCO.OP.125": [
"Die Endreserve (FRF) muss mindestens für folgende Flugzeiten reichen.\n\nFlugzeuge: 10 Minuten mit maximaler Dauerreiseleistung in 1 500 ft über dem Ziel bei VFR am Tag, wenn Start und Landung am selben Platz sind und man immer in Sicht des Platzes bleibt; 30 Minuten mit Wartefluggeschwindigkeit in 1 500 ft über dem Ziel bei VFR am Tag; 45 Minuten mit Wartefluggeschwindigkeit in 1 500 ft über Ziel oder Ausweichflugplatz bei VFR in der Nacht und bei IFR.\n\nDrehflügler (Hubschrauber): 10 Minuten mit Reichweitengeschwindigkeit bei VFR am Tag, Start und Landung am selben Platz, immer innerhalb 25 NM, wenn für spezialisierte Einsätze nötig; 20 Minuten mit Reichweitengeschwindigkeit bei anderen VFR-Flügen; 30 Minuten Warteflug in 1 500 ft über Ziel oder Ausweichplatz bei IFR.",
[
[
"10 min",
"Flugzeug, VFR Tag, lokal in Sicht des Platzes, max. Dauerreiseleistung, 1 500 ft"
],
[
"30 min",
"Flugzeug, VFR Tag, Wartefluggeschwindigkeit, 1 500 ft über Ziel"
],
[
"45 min",
"Flugzeug, VFR Nacht und IFR, 1 500 ft über Ziel oder Ausweichplatz"
],
[
"1 500 ft (450 m)",
"Höhe über dem Ziel für die Reserveberechnung"
],
[
"10 min / 25 NM",
"Hubschrauber, VFR Tag lokal, spezialisierter Betrieb"
],
[
"20 min",
"Hubschrauber, andere VFR-Flüge, Reichweitengeschwindigkeit"
],
[
"30 min",
"Hubschrauber, IFR, Warteflug 1 500 ft"
]
]
],
"AMC2 NCO.OP.125": [
"Die Menge der Endreserve wird vor dem Flug festgelegt. Sie soll eine leicht zu merkende Zahl sein, mit der der PIC im Flug den aktuellen Kraftstoffstand schnell vergleichen kann.",
[]
],
"AMC3 NCO.OP.125": [
"Die geplante Endreserve wird im Normalbetrieb geschützt und nie als Zusatzkraftstoff (contingency) verwendet. Fällt der Kraftstoff an Bord unter die Endreserve, ist das ein Notfall. Kann die Endreserve nicht mehr geschützt werden, erklärt der PIC eine Kraftstoff-Notlage (MAYDAY FUEL) und prüft jede Landemöglichkeit; dabei darf er im Interesse der Sicherheit von Regeln und Verfahren abweichen.",
[
[
"unter Endreserve",
"Notfall"
],
[
"MAYDAY FUEL",
"wenn die Endreserve nicht mehr geschützt werden kann"
]
]
],
"NCO.OP.130": [
"Der PIC sorgt dafür, dass die Passagiere vor dem Flug oder, wenn passend, während des Flugs über Notausrüstung und Notverfahren unterwiesen werden.",
[]
],
"NCO.OP.135": [
"Vor dem Flug klärt der PIC mit allen vertretbaren Mitteln, dass die für den sicheren Flug direkt nötigen Einrichtungen ausreichen: satellitengestützte Einrichtungen, Boden- und Wassereinrichtungen, Funk und Navigationshilfen.\n\nEr muss alle verfügbaren Wetterinformationen für den Flug kennen. Bei Flügen weg von der Umgebung des Startplatzes und bei jedem IFR-Flug gehört dazu: aktuelle Wettermeldungen und Vorhersagen studieren und eine Alternative planen, falls der Flug wegen des Wetters nicht wie geplant zu Ende geführt werden kann.",
[
[
"Umgebung des Startplatzes verlassen",
"Wetter studieren und Alternative planen ist Pflicht"
],
[
"jeder IFR-Flug",
"Wetter studieren und Alternative planen ist Pflicht"
]
]
],
"NCO.OP.140": [
"Bei IFR-Flügen gibt der PIC im Flugplan mindestens einen Ausweichflugplatz an. Ausnahme: Die aktuellen Wetterinformationen für das Ziel zeigen im Zeitraum von 1 h vor bis 1 h nach der voraussichtlichen Ankunft (ETA) – oder von der tatsächlichen Abflugzeit bis 1 h nach ETA, wenn das kürzer ist – eine Wolkenuntergrenze von mindestens 1 000 ft über der DH/MDH eines verfügbaren Instrumentenanflugs und eine Sicht von mindestens 5 000 m.",
[
[
"1 h vor bis 1 h nach ETA",
"Betrachtungszeitraum (oder ab Abflug, wenn kürzer)"
],
[
"1 000 ft über DH/MDH",
"Mindest-Wolkenuntergrenze, damit kein Ausweichplatz nötig ist"
],
[
"5 000 m",
"Mindestsicht, damit kein Ausweichplatz nötig ist"
]
]
],
"NCO.OP.143": [
"Ein Flugplatz darf nur als Ausweichflugplatz angegeben werden, wenn das Wetter im Zeitraum von 1 h vor bis 1 h nach ETA (oder ab Abflug, wenn kürzer) mindestens diese Werte zeigt. Instrumentenanflug mit DH unter 250 ft: Wolken mindestens 200 ft über DH/MDH und Sicht mindestens 1 500 m. Anflug mit DH/MDH 250 ft oder mehr: Wolken mindestens 400 ft über DH/MDH und Sicht mindestens 3 000 m. Ohne Instrumentenanflug: Wolken mindestens 2 000 ft oder die sichere IFR-Mindesthöhe (der höhere Wert) und Sicht mindestens 5 000 m.",
[
[
"+200 ft / 1 500 m",
"Ausweichplatz mit Anflug DH unter 250 ft"
],
[
"+400 ft / 3 000 m",
"Ausweichplatz mit Anflug DH/MDH 250 ft oder mehr"
],
[
"2 000 ft / 5 000 m",
"Ausweichplatz ohne Instrumentenanflug (oder IFR-Mindesthöhe, falls höher)"
],
[
"±1 h um ETA",
"Betrachtungszeitraum"
]
]
],
"NCO.OP.145": [
"Mit AVGAS oder Wide-Cut-Kraftstoff (oder einer Mischung) darf nicht betankt werden, während Passagiere einsteigen, an Bord sind oder aussteigen. Bei anderen Kraftstoffen nur dann, wenn der PIC oder anderes qualifiziertes Personal dabei ist, das sofort eine Evakuierung einleiten und leiten kann.",
[
[
"AVGAS / Wide-Cut",
"nie betanken mit Passagieren an Bord oder beim Ein-/Aussteigen"
],
[
"andere Kraftstoffe",
"nur mit qualifizierter Aufsicht, bereit zur Evakuierung"
]
]
],
"NCO.OP.150": [
"Vor und während Rollen, Start und Landung sowie immer, wenn es aus Sicherheitsgründen nötig ist, sitzt jeder Passagier auf einem Sitz oder Liegeplatz und ist richtig angeschnallt.",
[]
],
"NCO.OP.155": [
"Der PIC erlaubt kein Rauchen an Bord, wenn es aus Sicherheitsgründen nötig ist, und nie während des Betankens.",
[]
],
"NCO.OP.160": [
"Einen VFR-Flug beginnt oder setzt der PIC nur fort, wenn die neuesten Wetterinformationen zeigen, dass das Wetter auf der Strecke und am Ziel zur voraussichtlichen Zeit mindestens den VFR-Minima entspricht. Einen IFR-Flug zum Ziel beginnt oder setzt er nur fort, wenn das Wetter zur ETA am Ziel oder an mindestens einem Ausweichflugplatz mindestens den Flugplatz-Betriebsminima entspricht. Bei gemischten VFR/IFR-Flügen gilt jeweils der passende Teil.",
[]
],
"NCO.OP.165": [
"Der PIC startet nur, wenn das Luftfahrzeug frei von Ablagerungen (z. B. Eis, Schnee, Reif) ist, die Leistung oder Steuerbarkeit verschlechtern könnten, außer das Flughandbuch erlaubt es.",
[]
],
"NCO.OP.170": [
"Ein Flug in erwartete oder tatsächliche Vereisung ist nur erlaubt, wenn das Luftfahrzeug dafür zugelassen und ausgerüstet ist. Wird die Vereisung stärker als zugelassen, oder gerät ein nicht zugelassenes Luftfahrzeug in Vereisung, verlässt der PIC die Vereisung sofort durch Höhen- und/oder Kursänderung, wenn nötig mit Erklärung eines Notfalls an ATC.",
[]
],
"NCO.OP.175": [
"Vor dem Start muss der PIC überzeugt sein, dass Wetter und Pistenzustand einen sicheren Start und Abflug nicht verhindern, und dass die gewählten Minima zu den funktionierenden Bodeneinrichtungen, den Flugzeugsystemen, der Flugleistung und der Qualifikation der Besatzung passen.",
[]
],
"NCO.OP.180": [
"Mit Passagieren oder Fracht an Bord darf der PIC weder Notfall- oder abnormale Situationen noch Flug unter Instrumentenwetterbedingungen (IMC) simulieren. Ausnahme: Ausbildungsflüge einer Ausbildungsorganisation mit Flugschülern an Bord.",
[]
],
"NCO.OP.185": [
"Der PIC überwacht den nutzbaren Kraftstoff, damit er geschützt bleibt und nie weniger ist als für den Flug zu einem Platz mit sicherer Landung nötig.\n\nIm kontrollierten Flug meldet er ATC 'MINIMUM FUEL', wenn er sich auf einen Landeplatz festgelegt hat und jede Änderung der Freigabe oder Verzögerung zu einer Landung mit weniger als der geplanten Endreserve führen könnte. Er erklärt 'MAYDAY MAYDAY MAYDAY FUEL', wenn der bei Landung am nächsten geeigneten Platz verbleibende Kraftstoff unter der geplanten Endreserve liegt.",
[
[
"MINIMUM FUEL",
"Landeplatz festgelegt, jede Änderung könnte unter die Endreserve führen (keine Notlage)"
],
[
"MAYDAY MAYDAY MAYDAY FUEL",
"voraussichtlich Landung unter der Endreserve (Notlage)"
]
]
],
"NCO.OP.190": [
"Wenn der PIC feststellt, dass Sauerstoffmangel in der geplanten Höhe die Besatzung beeinträchtigen könnte, benutzen alle Besatzungsmitglieder mit wichtigen Aufgaben ständig zusätzlichen Sauerstoff, und für Passagiere steht Sauerstoff bereit.\n\nKann er das nicht beurteilen, gilt: Besatzungsmitglieder mit wichtigen Aufgaben nutzen Sauerstoff, wenn die Kabinendruckhöhe länger als 30 Minuten zwischen 10 000 ft und 13 000 ft liegt; alle Insassen nutzen Sauerstoff, solange die Kabinendruckhöhe über 13 000 ft liegt.",
[
[
"10 000–13 000 ft, über 30 min",
"Besatzung mit wichtigen Aufgaben braucht Sauerstoff"
],
[
"über 13 000 ft",
"alle Insassen brauchen Sauerstoff, sofort"
]
]
],
"NCO.OP.195": [
"Wenn der PIC oder ein Bodenannäherungs-Warnsystem eine gefährliche Nähe zum Boden erkennt, korrigiert der PIC sofort, um sichere Flugbedingungen herzustellen.",
[]
],
"NCO.OP.205": [
"Vor dem Anflug muss der PIC überzeugt sein, dass Wetter und Pistenzustand einen sicheren Anflug, eine Landung oder ein Fehlanflugverfahren nicht verhindern, und dass die gewählten Minima zu Bodeneinrichtungen, Flugzeugsystemen, Flugleistung und Besatzungsqualifikation passen.",
[]
],
"NCO.OP.210": [
"Ist die maßgebliche Pistensichtweite (RVR) für die Landepiste unter 550 m (oder einem niedrigeren genehmigten Wert nach SPA.LVO), darf ein Instrumentenanflug nicht unter 1 000 ft über Platzhöhe fortgesetzt werden – bzw. nicht in das Endanflugsegment, wenn DH/MDH höher als 1 000 ft ist. Ohne die nötigen Sichtmerkmale wird spätestens an DA/H bzw. MDA/H ein Fehlanflug geflogen. Gehen die Sichtmerkmale danach verloren, sofort durchstarten.",
[
[
"RVR unter 550 m",
"Anflugverbot ab 1 000 ft über Platzhöhe"
],
[
"1 000 ft",
"Punkt, ab dem nicht weiter angeflogen werden darf"
],
[
"DA/H, MDA/H",
"spätester Punkt für den Fehlanflug ohne Sicht"
]
]
],
"NCO.POL.100": [
"Beladung, Masse und Schwerpunkt müssen in jeder Betriebsphase die Grenzen aus dem Flughandbuch (AFM) einhalten. Schilder, Listen oder Instrumentenmarkierungen mit den Betriebsgrenzen, die das AFM zur Anzeige vorschreibt, müssen im Luftfahrzeug angebracht sein.",
[]
],
"NCO.POL.105": [
"Masse und Schwerpunkt werden vor der ersten Inbetriebnahme durch tatsächliches Wiegen bestimmt. Änderungen und Reparaturen werden berücksichtigt und dokumentiert, und die Angaben stehen dem PIC zur Verfügung. Ist die Wirkung von Änderungen nicht genau bekannt, wird neu gewogen. Wiegen darf nur der Hersteller oder ein genehmigter Instandhaltungsbetrieb.",
[]
],
"NCO.POL.110": [
"Der PIC fliegt nur, wenn die Flugleistung reicht, um die Luftverkehrsregeln und alle Beschränkungen für Flug, Luftraum und Flugplätze einzuhalten. Dabei berücksichtigt er die Genauigkeit der verwendeten Karten.",
[]
],
"NCO.IDE.A.100": [
"Instrumente und Ausrüstung müssen zugelassen sein, wenn sie zur Steuerung der Flugbahn dienen, für Funk (A.190) oder Navigation (A.195) benutzt werden oder fest eingebaut sind. Keine Zulassung brauchen: Ersatzsicherungen, unabhängige tragbare Lampen, genaue Uhr, Erste-Hilfe-Kasten, Überlebens- und Signalausrüstung, Seeanker/Festmacher, Kindersitz, einfache Rückhaltesysteme für Spezialisten.\n\nNicht vorgeschriebene Geräte dürfen nicht zur Erfüllung der Vorschriften genutzt werden und dürfen die Lufttüchtigkeit auch bei einem Fehler nicht beeinträchtigen. Alles muss vom Sitz aus bedienbar bzw. erreichbar sein; Notausrüstung muss sofort leicht zugänglich sein.",
[]
],
"NCO.IDE.A.105": [
"Ein Flug darf nicht beginnen, wenn für den Flug vorgeschriebene Instrumente, Ausrüstung oder Funktionen ausgefallen sind oder fehlen. Ausnahmen: Betrieb nach der MEL (falls vorhanden) oder das Flugzeug hat eine Fluggenehmigung (Permit to Fly).",
[]
],
"NCO.IDE.A.110": [
"Flugzeuge müssen Ersatzsicherungen in den nötigen Stärken mitführen, für alle Sicherungen, die im Flug gewechselt werden dürfen. (Eine Mindestanzahl schreibt Part-NCO hier nicht vor.)",
[]
],
"NCO.IDE.A.115": [
"Nachts braucht ein Flugzeug: Zusammenstoß-Warnlichter (Anti-Collision), Positionslichter, einen Landescheinwerfer, Instrumentenbeleuchtung aus dem Bordnetz, Kabinenbeleuchtung aus dem Bordnetz, eine unabhängige tragbare Lampe für jeden Besatzungsplatz und, bei Wasserflugzeugen, Lichter nach den Seeschifffahrtsregeln.",
[
[
"1 Landescheinwerfer",
"Part-NCO, Nacht (CAT verlangt zwei)"
],
[
"tragbare Lampe",
"eine für jeden Besatzungsplatz"
]
]
],
"NCO.IDE.A.120": [
"VFR am Tag: Anzeige von Magnetkurs, Zeit (Stunden, Minuten, Sekunden), barometrischer Höhe, angezeigter Fahrt (IAS) und Machzahl (wenn Grenzen in Mach). VMC in der Nacht oder wenn das Flugzeug nicht ohne zusätzliche Instrumente auf Kurs gehalten werden kann, zusätzlich: Wende- und Schiebeanzeige, Fluglage, Steig-/Sinkrate, stabilisierter Kurs und eine Warnung bei zu wenig Strom für die Kreiselinstrumente. Kann das Flugzeug nur mit Instrumenten gehalten werden, zusätzlich eine Vorrichtung gegen Kondensation/Vereisung des Fahrtmessers (Staurohrheizung).",
[]
],
"NCO.IDE.A.125": [
"IFR-Flugzeuge brauchen Anzeigen für: Magnetkurs, Zeit (h, min, s), barometrische Höhe, angezeigte Fahrt, Steig-/Sinkrate, Wende und Schiebe, Fluglage, stabilisierten Kurs, Außentemperatur und Machzahl (wenn Grenzen in Mach). Dazu eine Anzeige, wenn die Stromversorgung der Kreiselinstrumente nicht ausreicht, und eine Vorrichtung gegen Fehlfunktion des Fahrtmessers durch Kondensation oder Vereisung.",
[]
],
"NCO.IDE.A.130": [
"Turbinenflugzeuge mit mehr als 9 zugelassenen Passagiersitzen brauchen ein Bodenannäherungs-Warnsystem (TAWS). Lufttüchtigkeitszeugnis erstmals nach dem 1. Januar 2011: TAWS Klasse A; am oder vor dem 1. Januar 2011: Klasse B.",
[
[
"mehr als 9 Sitze",
"Grenze für TAWS-Pflicht bei Turbinenflugzeugen"
],
[
"nach 1.1.2011",
"TAWS Klasse A"
],
[
"bis 1.1.2011",
"TAWS Klasse B"
]
]
],
"NCO.IDE.A.135": [
"Wird ein Flugzeug von mehr als einem Flugbesatzungsmitglied betrieben, braucht es eine Bordsprechanlage mit Headsets und Mikrofonen für alle Flugbesatzungsmitglieder.",
[]
],
"NCO.IDE.A.140": [
"Jede Person ab 24 Monaten braucht einen Sitz oder Liegeplatz, jeder Sitz einen Sicherheitsgurt (Liegeplätze Haltegurte). Kinder unter 24 Monaten brauchen ein Kinderrückhaltesystem (CRD). Flugzeuge mit Lufttüchtigkeitszeugnis ab dem 25. August 2016 brauchen an jedem Besatzungssitz einen Gurt mit Schultergurt und zentralem Verschluss.",
[
[
"24 Monate",
"ab diesem Alter eigener Sitz; darunter Kinderrückhaltesystem"
],
[
"25.08.2016",
"ab diesem CofA-Datum Schultergurt mit Einpunktverschluss für die Besatzung"
]
]
],
"NCO.IDE.A.145": [
"Flugzeuge brauchen einen Erste-Hilfe-Kasten. Er muss leicht zugänglich und aktuell (nicht abgelaufen) sein.",
[]
],
"NCO.IDE.A.150": [
"Druckkabinenflugzeuge, deren Kabinendruckhöhe über 10 000 ft liegt, müssen genug Sauerstoff mitführen für: alle Besatzungsmitglieder; 100 % der Passagiere, solange die Kabinendruckhöhe über 15 000 ft liegt, mindestens aber 10 Minuten; mindestens 30 % der Passagiere zwischen 14 000 und 15 000 ft nach Druckverlust; mindestens 10 % der Passagiere für mehr als 30 Minuten zwischen 10 000 und 14 000 ft. Über 25 000 ft (oder wenn man nicht in 4 Minuten sicher auf 13 000 ft sinken kann) zusätzlich mindestens 10 Minuten Sauerstoff für alle Kabineninsassen. Über 25 000 ft außerdem eine Warnung bei Druckverlust.",
[
[
"über 15 000 ft",
"100 % der Passagiere, mindestens 10 min"
],
[
"14 000–15 000 ft",
"mindestens 30 % der Passagiere"
],
[
"10 000–14 000 ft, über 30 min",
"mindestens 10 % der Passagiere"
],
[
"über 25 000 ft",
"10 min für alle Kabineninsassen und Druckverlust-Warnung"
],
[
"4 min auf 13 000 ft",
"wenn nicht möglich: 10 min Sauerstoff für alle"
]
]
],
"NCO.IDE.A.155": [
"Flugzeuge ohne Druckkabine brauchen eine Sauerstoffanlage mit genug Vorrat, wenn nach NCO.OP.190 Sauerstoff nötig ist (z. B. Besatzung über 30 min zwischen 10 000 und 13 000 ft, alle über 13 000 ft).",
[]
],
"NCO.IDE.A.160": [
"Flugzeuge (außer ELA1) brauchen mindestens einen Handfeuerlöscher im Cockpit und in jeder vom Cockpit getrennten Kabine, außer die Kabine ist für die Besatzung leicht erreichbar. Art und Menge des Löschmittels müssen zum möglichen Brand passen und giftige Gase in besetzten Räumen möglichst vermeiden.",
[
[
"ELA1",
"ausgenommen von der Feuerlöscherpflicht"
],
[
"mind. 1",
"im Cockpit"
]
]
],
"NCO.IDE.A.170": [
"Flugzeuge brauchen einen Notsender (ELT): beliebiger Typ bei CofA am oder vor dem 1. Juli 2008; automatischer ELT bei CofA nach dem 1. Juli 2008; bei höchstens 6 Passagiersitzen reicht ein Überlebens-ELT (ELT(S)) oder ein persönlicher Notsender (PLB), den ein Insasse trägt. ELTs und PLBs senden gleichzeitig auf 121,5 MHz und 406 MHz.",
[
[
"bis 1.7.2008",
"ELT beliebiger Art"
],
[
"nach 1.7.2008",
"automatischer ELT"
],
[
"max. 6 Sitze",
"ELT(S) oder PLB genügt"
],
[
"121,5 + 406 MHz",
"Frequenzen, gleichzeitig"
]
]
],
"NCO.IDE.A.175": [
"Schwimmwesten (für Kinder unter 24 Monaten gleichwertige Schwimmhilfen) für jede Person, getragen oder vom Sitz aus erreichbar: einmotorige Landflugzeuge über Wasser außerhalb der Gleitreichweite zum Land, oder bei Start/Landung, wenn nach Ansicht des PIC eine Notwasserung wahrscheinlich ist; Wasserflugzeuge über Wasser; alle Flugzeuge weiter vom Land als 30 Minuten Reiseflug oder 50 NM (der kleinere Wert).\n\nWasserflugzeuge brauchen einen Anker, einen Treibanker (wenn nötig) und Schallsignalgeräte. Bei mehr als 30 min/50 NM vom Land bewertet der PIC das Überlebensrisiko und entscheidet über Notsignalgeräte, Rettungsinseln für alle und Überlebensausrüstung.",
[
[
"Gleitreichweite",
"einmotorige Landflugzeuge: Schwimmwesten außerhalb"
],
[
"30 min oder 50 NM",
"der kleinere Wert: Schwimmwesten für alle Flugzeuge; PIC entscheidet über Rettungsinseln"
],
[
"24 Monate",
"darunter gleichwertige Schwimmhilfe"
]
]
],
"NCO.IDE.A.180": [
"Über Gebieten, in denen Suche und Rettung besonders schwierig wären (z. B. Wüste, Gebirge, Polargebiete), braucht das Flugzeug passende Signalgeräte und Überlebensausrüstung.",
[]
],
"NCO.IDE.A.190": [
"Wo der Luftraum es verlangt, braucht das Flugzeug Funkgeräte für Sprechverbindung in beide Richtungen auf den nötigen Frequenzen. Diese Funkausrüstung muss die Notfrequenz 121,5 MHz können. Sind mehrere Geräte vorgeschrieben, müssen sie unabhängig voneinander sein.",
[
[
"121,5 MHz",
"Notfrequenz, muss einstellbar sein"
]
]
],
"NCO.IDE.A.195": [
"Auf Strecken ohne Sichtnavigation nach Landmarken braucht das Flugzeug die Navigationsausrüstung für Flugplan und Luftraumanforderungen. Fällt ein Gerät aus, muss die restliche Ausrüstung sichere Navigation oder ein sicheres Ausweichverfahren erlauben. Für Landungen in IMC braucht es Geräte, die bis zu einem Punkt für eine Sichtlandung führen, für jedes Ziel und jeden Ausweichplatz. Für PBN müssen die Zulassungsanforderungen erfüllt sein. Überwachungsausrüstung (z. B. Transponder) nach Luftraumanforderung.",
[]
],
"NCO.IDE.A.200": [
"Wo der Luftraum es verlangt, braucht das Flugzeug einen Transponder (SSR) mit allen geforderten Fähigkeiten (z. B. Mode S).",
[]
],
"NCO.IDE.A.205": [
"Luftfahrtdatenbanken in zugelassenen Systemen müssen ausreichende Datenqualität haben. Der PIC sorgt dafür, dass aktuelle, unveränderte Datenbanken rechtzeitig geladen werden. Fehlerhafte, widersprüchliche oder fehlende Daten, die gefährlich sein könnten, meldet er dem Datenbankanbieter und benutzt diese Daten nicht.",
[]
],
"Art. 2 (1d)": [
"Gewerblicher Betrieb (commercial operation) ist jeder Flugbetrieb gegen Entgelt oder eine andere geldwerte Gegenleistung, der entweder der Öffentlichkeit angeboten wird oder – wenn nicht öffentlich – per Vertrag zwischen Betreiber und einem Kunden stattfindet, der keine Kontrolle über den Betreiber hat.",
[
[
"Entgelt",
"Bezahlung oder andere geldwerte Gegenleistung"
],
[
"öffentlich",
"Angebot an jedermann"
],
[
"Vertrag",
"Kunde ohne Kontrolle über den Betreiber"
]
]
],
"Annex I (30)": [
"Kritische Flugphasen bei Flugzeugen und Tragschraubern sind: Startlauf, Startflugweg, Endanflug, Fehlanflug, Landung einschließlich Ausrollen und alle weiteren Phasen, die der PIC oder Kommandant festlegt. (Für Hubschrauber gilt eine eigene Definition: Rollen, Schweben, Start, Endanflug, Fehlanflug, Landung.)",
[]
],
"CAT.GEN.100": [
"Zuständig ist die Behörde des Mitgliedstaats, in dem der CAT-Betreiber seinen Hauptgeschäftssitz hat (nicht der Eintragungsstaat wie bei NCO).",
[]
],
"CAT.GEN.MPA.100": [
"Jedes Besatzungsmitglied ist verantwortlich für die richtige Ausführung seiner Aufgaben für die Sicherheit und nach dem Betriebshandbuch. Es meldet dem Kommandanten Fehler, Ausfälle und Mängel sowie Vorfälle, beachtet das Meldesystem des Betreibers und hält Flug- und Dienstzeiten sowie Ruhezeiten ein. Arbeitet es für mehrere Betreiber, führt es eigene Aufzeichnungen und gibt jedem Betreiber die nötigen Daten.\n\nEs darf keinen Dienst tun: unter Einfluss psychoaktiver Substanzen oder bei Verletzung, Müdigkeit, Medikamenten, Krankheit; bis eine angemessene Zeit nach Tieftauchen oder Blutspende vergangen ist; wenn medizinische Anforderungen nicht erfüllt sind; bei Zweifeln, ob es seine Aufgaben erfüllen kann; bei Ermüdung oder wenn es sich sonst untauglich fühlt.",
[
[
"Tieftauchen / Blutspende",
"danach angemessene Zeit kein Dienst"
],
[
"FTL",
"Flug- und Dienstzeitbegrenzungen und Ruhezeiten einhalten"
]
]
],
"CAT.GEN.MPA.105": [
"Der Kommandant ist für die Sicherheit aller Besatzungsmitglieder, Passagiere und Fracht verantwortlich, sobald er an Bord kommt, bis er das Flugzeug am Ende des Flugs verlässt. Für Betrieb und Sicherheit des Flugzeugs ist er verantwortlich: bei Flugzeugen vom ersten Rollbereitsein bis zum endgültigen Stillstand mit abgestellten Triebwerken; bei Hubschraubern solange die Rotoren drehen.\n\nEr darf alle Befehle für die Sicherheit geben, gefährliche Personen oder Fracht von Bord bringen, betrunkene oder unter Drogen stehende Personen ablehnen und unzulässige Passagiere, Abgeschobene oder Häftlinge ablehnen, wenn sie die Sicherheit gefährden. Er sorgt für Passagierbriefing (Notausgänge, Notausrüstung), Einhaltung von Verfahren und Checklisten, keine Nebentätigkeiten in kritischen Phasen, dass Flugschreiber nicht abgeschaltet und Aufzeichnungen nicht gelöscht werden (nach Unfall: Flugschreiber sofort nach dem Flug deaktivieren und sichern), Entscheidung über Mängel nach CDL/MEL, Vorflugkontrolle, zugängliche Notausrüstung und Eintragungen im technischen Bordbuch.\n\nIm Notfall darf er von Regeln abweichen. Nach einem ACAS-Ausweichmanöver (RA) reicht er einen ACAS-Bericht ein. Vogelgefahr meldet er ATS; nach Vogelschlag mit erheblichem Schaden einen schriftlichen Bericht. Gefährliches Wetter meldet er so schnell wie möglich an ATS.",
[
[
"an Bord bis Verlassen",
"Verantwortung für Personen und Fracht"
],
[
"rollbereit bis Triebwerke aus",
"Verantwortung für Betrieb des Flugzeugs"
],
[
"Rotoren drehen",
"Verantwortung beim Hubschrauber"
],
[
"ACAS RA",
"danach ACAS-Bericht an die Behörde"
],
[
"Vogelschlag mit erheblichem Schaden",
"schriftlicher Bericht nach der Landung"
]
]
],
"CAT.GEN.MPA.110": [
"Der Betreiber sorgt mit allen angemessenen Mitteln dafür, dass alle Personen an Bord den rechtmäßigen Anweisungen des Kommandanten für die Sicherheit folgen.",
[]
],
"CAT.GEN.MPA.120": [
"Der Betreiber stellt sicher, dass alle Besatzungsmitglieder sich in einer gemeinsamen Sprache verständigen können.",
[]
],
"CAT.GEN.MPA.135": [
"Ins Cockpit dürfen außer der eingeteilten Flugbesatzung nur: diensttuende Besatzungsmitglieder, Vertreter der Behörde bei dienstlichem Bedarf und Personen, die nach Betriebshandbuch erlaubt sind. Der Kommandant achtet darauf, dass sie nicht ablenken und die Sicherheitsverfahren kennen. Er entscheidet endgültig über den Zutritt.",
[]
],
"CAT.GEN.MPA.141": [
"Ein Electronic Flight Bag (EFB) darf die Flugzeugsysteme und die Besatzung nicht beeinträchtigen. EFB-Anwendungen vom Typ B brauchen eine Genehmigung nach Part-SPA Subpart M.",
[]
],
"CAT.GEN.MPA.150": [
"Flugzeuge mit mehr als 30 Passagiersitzen dürfen über Wasser weiter als 120 Minuten Reiseflug oder 400 NM (der kleinere Wert) vom Land nur fliegen, wenn sie die Notwasserungsanforderungen der Zulassung erfüllen.",
[
[
"mehr als 30 Sitze",
"Grenze für die Notwasserungsanforderung"
],
[
"120 min oder 400 NM",
"der kleinere Wert, Entfernung vom Land"
]
]
],
"CAT.GEN.MPA.155": [
"Kriegswaffen und Kriegsmunition dürfen nur mit Genehmigung aller Staaten befördert werden, deren Luftraum benutzt wird. Sie werden für Passagiere unzugänglich verstaut, Schusswaffen ungeladen. Der Kommandant wird vor dem Flug über Art und Ort informiert.",
[]
],
"CAT.GEN.MPA.160": [
"Sportwaffen müssen dem Betreiber gemeldet werden. Sie werden für Passagiere im Flug unzugänglich verstaut, Schusswaffen und andere Waffen mit Munition ungeladen. Munition darf mit Einschränkungen im aufgegebenen Gepäck mitfliegen.",
[]
],
"CAT.GEN.MPA.170": [
"Niemand darf an Bord sein, der unter psychoaktiven Substanzen so beeinträchtigt ist, dass die Sicherheit gefährdet ist. Der Betreiber hat eine Richtlinie und ein objektives, transparentes und nicht diskriminierendes Verfahren zur Vorbeugung und Erkennung von Substanzmissbrauch bei Flug- und Kabinenbesatzung und anderem sicherheitsrelevanten Personal. Ein bestätigtes positives Ergebnis meldet er der Behörde und der zuständigen Stelle (z. B. Fliegerarzt der Lizenzbehörde).",
[]
],
"CAT.GEN.MPA.175": [
"Der Betreiber verhindert, dass jemand leichtsinnig, absichtlich oder fahrlässig das Flugzeug oder Personen gefährdet. Piloten durchlaufen vor dem Linienflug eine psychologische Bewertung (Eignung für das Arbeitsumfeld, weniger Risiko für den sicheren Betrieb). Kleine Betreiber können sie durch eine interne Bewertung ersetzen.",
[]
],
"CAT.GEN.MPA.180": [
"An Bord müssen u. a. sein: Flughandbuch, Original-Eintragungsschein, Original-Lufttüchtigkeitszeugnis, Lärmzeugnis (mit englischer Übersetzung, falls vorhanden), beglaubigte Kopie des AOC und die Betriebsspezifikationen (mit englischer Übersetzung), Original-Funklizenz, Versicherungsnachweis, Bordbuch, technisches Bordbuch, Flugplanangaben, aktuelle Karten inklusive Ausweichstrecken, Abfangverfahren, SAR-Informationen, relevante Teile des Betriebshandbuchs, MEL, NOTAM und AIS-Unterlagen, Wetterinformationen, Fracht-/Passagierlisten, Masse-und-Schwerpunkt-Unterlagen, Flugdurchführungsplan, Mitteilung über besondere Passagiere und Ladungen.\n\nBei VFR am Tag mit nicht komplexen Luftfahrzeugen, Start und Landung am selben Platz innerhalb 24 Stunden oder im lokalen Gebiet dürfen Lärmzeugnis, Funklizenz, Bordbuch, technisches Bordbuch, NOTAM/AIS, Wetter, Mitteilung über besondere Passagiere und Masse-Schwerpunkt am Platz bleiben. Bei Verlust oder Diebstahl der Dokumente (a)(2)–(8) darf bis zum Ziel bzw. bis Ersatz möglich ist weitergeflogen werden.",
[
[
"24 Stunden",
"Start und Landung am selben Platz: bestimmte Unterlagen dürfen am Boden bleiben"
],
[
"englische Übersetzung",
"Lärmzeugnis, AOC und Betriebsspezifikationen"
],
[
"Verlust/Diebstahl",
"Weiterflug bis zum Ziel oder Ort mit Ersatz"
]
]
],
"CAT.GEN.MPA.195": [
"Nach einem Unfall, einer schweren Störung oder einem von der Untersuchungsbehörde bestimmten Ereignis bewahrt der Betreiber die Originaldaten der Flugschreiber 60 Tage auf (oder wie die Untersuchungsbehörde bestimmt). Er prüft die Aufzeichnungen regelmäßig auf Funktion. Zum Testen und Warten dürfen höchstens 1 Stunde der ältesten Daten gelöscht werden.\n\nCockpit-Tonaufnahmen und -Bilder dürfen nur verwendet werden, wenn ein Verfahren existiert, alle Betroffenen vorher zugestimmt haben und sie nur der Sicherheit dienen. Flugdaten dürfen außer zur Untersuchung nur für Lufttüchtigkeit/Wartung, anonymisiert oder über sichere Verfahren genutzt werden.",
[
[
"60 Tage",
"Aufbewahrung der Flugschreiberdaten nach Unfall oder schwerer Störung"
],
[
"1 Stunde",
"älteste Daten, die beim Testen gelöscht werden dürfen"
]
]
],
"CAT.GEN.MPA.215": [
"Der Betreiber ermöglicht allen Piloten Zugang zu einem vorbeugenden, nicht strafenden Unterstützungsprogramm (Peer Support), das hilft, Probleme zu erkennen und zu bewältigen, die die sichere Ausübung der Lizenz beeinträchtigen könnten. Vertraulichkeit der Daten ist Voraussetzung.",
[]
],
"CAT.OP.MPA.100": [
"Der Betreiber nutzt für alle Flüge die passenden Flugverkehrsdienste (ATS), wenn verfügbar, und stimmt Flugplanänderungen möglichst vorher mit ATS ab. Nicht vorgeschrieben ist ATS (wenn der Luftraum es nicht verlangt) bei: VFR am Tag mit nicht komplexen Flugzeugen; Hubschraubern bis 3 175 kg MCTOM am Tag auf Strecken mit Sichtnavigation; lokalen Hubschrauberflügen – sofern Such- und Rettungsdienst sichergestellt ist.",
[
[
"3 175 kg",
"Hubschrauber-Grenze (MCTOM) für Flüge ohne ATS"
],
[
"SAR",
"Such- und Rettungsdienst muss gesichert bleiben"
]
]
],
"CAT.OP.MPA.107": [
"Ein Flugplatz ist 'angemessen' (adequate), wenn er zur erwarteten Zeit verfügbar ist und die nötigen Dienste hat: Flugverkehrsdienste, ausreichende Befeuerung, Funk, Wettermeldungen, Navigationshilfen und Rettungsdienste.",
[]
],
"CAT.OP.MPA.110": [
"Der Betreiber legt für jeden Start-, Ziel- und Ausweichflugplatz Betriebsminima fest, damit Hindernisfreiheit gesichert ist und Sichtverlust im Sichtteil eines Instrumentenanflugs vermieden wird. Berücksichtigt werden u. a.: Flugzeugtyp und -leistung, Ausrüstung, AFM-Grenzen, Erfahrung, Pisten/FATO, Sicht- und Funkhilfen, OCA/H, Hindernisse im Steigflugbereich, Besatzung, Anflugverfahren, Flugplatz und Flugsicherung, staatliche Minima, Betriebsspezifikationen (LVO) und Besonderheiten. Die Methode steht im Betriebshandbuch und braucht eine Genehmigung der Behörde.",
[]
],
"CAT.OP.MPA.115": [
"Alle Anflüge werden stabilisiert geflogen, außer die Behörde genehmigt etwas anderes für einen bestimmten Anflug. Nicht-Präzisionsanflüge (NPA) werden mit der CDFA-Technik (kontinuierlicher Sinkflug im Endanflug) geflogen, außer für Pisten mit genehmigter anderer Technik.",
[]
],
"CAT.OP.MPA.125": [
"Es werden die Instrumentenab- und -anflugverfahren des Flugplatzstaats benutzt. Der Kommandant darf eine ATC-Freigabe annehmen, die von einer veröffentlichten Abflug- oder Anflugstrecke abweicht, wenn Hindernisfreiheit und Betriebsbedingungen berücksichtigt sind; der Endanflug wird aber immer nach Sicht oder nach dem veröffentlichten Verfahren geflogen. Andere Verfahren sind erlaubt, wenn der Flugplatzstaat sie genehmigt hat und sie im Betriebshandbuch stehen.",
[]
],
"CAT.OP.MPA.130": [
"Außer bei VFR mit nicht komplexen Flugzeugen legt der Betreiber für jedes Muster lärmmindernde Ab- und Anflugverfahren fest. Sicherheit hat Vorrang, und die Verfahren dürfen die Besatzung in kritischen Phasen nicht wesentlich mehr belasten.",
[]
],
"CAT.OP.MPA.135": [
"Geflogen wird nur auf Strecken oder in Gebieten, wo passende Einrichtungen und Dienste (auch Wetterdienste) vorhanden sind, die Flugleistung für die Mindestflughöhen reicht, die Ausrüstung den Mindestanforderungen entspricht und passende Karten vorhanden sind. Streckenbeschränkungen der Behörde gelten. Für VFR am Tag mit nicht komplexen Luftfahrzeugen und Rückkehr zum Startplatz entfällt die Einrichtungs-Anforderung.",
[]
],
"CAT.OP.MPA.136": [
"Einmotorige Flugzeuge dürfen nur auf Strecken oder in Gebieten fliegen, wo Flächen für eine sichere Notlandung vorhanden sind – außer mit SET-IMC-Genehmigung (Part-SPA Subpart L).",
[]
],
"CAT.OP.MPA.140": [
"Zweimotorige Flugzeuge dürfen ohne ETOPS-Genehmigung nicht weiter von einem angemessenen Flugplatz entfernt fliegen als (bei Standardbedingungen, Windstille, Reisegeschwindigkeit mit einem ausgefallenen Triebwerk): Klasse A mit 20 oder mehr Sitzen: 60 Minuten; Klasse A mit 19 oder weniger Sitzen: 120 Minuten, mit Genehmigung bei Strahlflugzeugen bis 180 Minuten; Klasse B oder C: 120 Minuten oder 300 NM, der kleinere Wert. Die OEI-Reisegeschwindigkeit (höchstens VMO) und die Maximalentfernung stehen im Betriebshandbuch.",
[
[
"60 min",
"Klasse A, 20 oder mehr Sitze"
],
[
"120 min (bis 180 min)",
"Klasse A, 19 oder weniger Sitze (180 nur Strahlflugzeuge mit Genehmigung)"
],
[
"120 min oder 300 NM",
"Klasse B/C, der kleinere Wert"
],
[
"VMO",
"Obergrenze der OEI-Reisegeschwindigkeit"
]
]
],
"CAT.OP.MPA.145": [
"Der Betreiber legt für alle Streckenabschnitte Mindestflughöhen mit ausreichender Hindernisfreiheit und eine Methode zu ihrer Bestimmung fest (genehmigungspflichtig). Weichen die Werte von Betreiber und überflogenem Staat ab, gilt der höhere.",
[]
],
"CAT.OP.MPA.155": [
"Besondere Passagierkategorien (SCP) sind mindestens: Personen mit eingeschränkter Mobilität, Kleinkinder und allein reisende Kinder, Abgeschobene, unzulässige Passagiere und Häftlinge. Sie werden nach Verfahren des Betreibers sicher befördert und sitzen nicht an Notausgängen oder dort, wo sie die Besatzung, den Zugang zur Notausrüstung oder die Evakuierung behindern. Der Kommandant wird vorher informiert.",
[]
],
"CAT.OP.MPA.160": [
"Nur Handgepäck, das sicher verstaut werden kann, kommt in die Kabine. Gepäck und Fracht, das verrutschen und verletzen, beschädigen oder Gänge und Ausgänge blockieren könnte, wird gegen Verrutschen gesichert.",
[]
],
"CAT.OP.MPA.165": [
"Passagiere sitzen so, dass sie bei einer Notevakuierung helfen können und sie nicht behindern.",
[]
],
"CAT.OP.MPA.170": [
"Passagiere bekommen Sicherheitsbriefings und Vorführungen, die das Befolgen der Notverfahren erleichtern, und eine Sicherheitskarte mit Bildanleitungen für Not- und Sicherheitsausrüstung und Notausgänge.",
[]
],
"CAT.OP.MPA.175": [
"Für jeden Flug wird ein Flugdurchführungsplan (operational flight plan) erstellt, auf Grundlage von Flugleistung, Betriebsgrenzen und erwarteten Bedingungen auf Strecke und Flugplätzen.\n\nDer Kommandant beginnt den Flug nur, wenn er überzeugt ist, dass: Lufttüchtigkeit, Eintragung, Instrumente und Ausrüstung, Masse und Schwerpunkt, Gepäck und Fracht und die Betriebsgrenzen passen; die CDL eingehalten ist; die nötigen Teile des Betriebshandbuchs und die vorgeschriebenen Dokumente an Bord sind; aktuelle Karten auch für mögliche Ausweichstrecken vorhanden sind; Einrichtungen und Dienste verfügbar sind; die Vorgaben zu Kraftstoff, Öl, Sauerstoff, Mindesthöhen, Minima und Ausweichplätzen erfüllbar sind; eine PBN-Datenbank aktuell ist; und weitere Beschränkungen eingehalten werden.\n\nKein Flugdurchführungsplan nötig bei VFR mit nicht komplexen Flugzeugen und Start/Landung am selben Platz, oder Hubschraubern bis 3 175 kg am Tag im lokalen Gebiet nach Sicht.",
[
[
"3 175 kg",
"Hubschrauber ohne Flugdurchführungsplan (Tag, lokal, Sichtnavigation)"
],
[
"gleicher Platz",
"VFR mit nicht komplexem Flugzeug: kein Flugdurchführungsplan nötig"
]
]
],
"CAT.OP.MPA.180": [
"Jeder CAT-Betreiber mit Flugzeugen hat ein Kraftstoffschema (fuel scheme), das zur Betriebsart und zu seinen Fähigkeiten passt. Es gibt drei Arten: Basis-Schema (aus großen Branchendaten abgeleitet, Reihenfolge: sicher, wirksam, wirtschaftlich), Basis-Schema mit Abweichungen und individuelles Schema (aus eigenen Daten, mindestens gleiche Sicherheit). Jedes Schema enthält drei Teile: Planung und Umplanung im Flug, Auswahl der Flugplätze und Kraftstoffmanagement im Flug. Schema und jede Änderung brauchen vorher die Genehmigung der Behörde. Für ein individuelles Schema braucht der Betreiber eine Basis-Sicherheitsleistung, Nachweis seiner Fähigkeiten (Betriebskontrolle, Informationsaustausch) und eine Risikobewertung.",
[
[
"3 Arten",
"Basis, Basis mit Abweichungen, individuell"
],
[
"3 Teile",
"Planung/Umplanung, Flugplatzauswahl, Kraftstoffmanagement im Flug"
],
[
"vorherige Genehmigung",
"für Schema und jede Änderung"
]
]
],
"CAT.OP.MPA.181": [
"Die Kraftstoffplanung beruht auf aktuellen flugzeugbezogenen Verbrauchsdaten aus einem Überwachungssystem, sonst auf Herstellerdaten. Berücksichtigt werden mindestens: Verbrauchsdaten, erwartete Massen, erwartetes Wetter, zurückgestellte Mängel und Konfigurationsabweichungen, erwartete An- und Abflugrouten und Pisten, erwartete Verzögerungen.\n\nDer nutzbare Kraftstoff vor dem Flug setzt sich zusammen aus: Rollkraftstoff (mindestens die erwartete Menge vor dem Start); Streckenkraftstoff (vom Start bzw. Umplanungspunkt bis zur Landung am Ziel); Kraftstoff für Unvorhergesehenes (contingency); Ausweichkraftstoff (vom Ziel zum Ausweichplatz; ohne Ausweichplatz: Warteflug am Ziel, mindestens 15 Minuten in 1 500 ft); Endreserve (Warteflug in 1 500 ft über Platzhöhe, Standardbedingungen, mit erwarteter Masse: Kolbenmotor mindestens 45 Minuten, Turbine mindestens 30 Minuten); Zusatzkraftstoff (nur wenn nötig, um nach einem Ausfall mit höherem Verbrauch am kritischsten Punkt einen Ausweichplatz an der Strecke zu erreichen); Extrakraftstoff (für erwartete Verzögerungen oder Einschränkungen); und Kraftstoff nach Ermessen des Kommandanten. Bei Umplanung im Flug gelten die Teile Strecke bis Extra.",
[
[
"45 min",
"Endreserve Kolbenmotor-Flugzeug"
],
[
"30 min",
"Endreserve Turbinenflugzeug"
],
[
"15 min",
"Mindest-Warteflug am Ziel, wenn kein Ausweichplatz geplant ist"
],
[
"1 500 ft (450 m)",
"Höhe über Platz für Endreserve und Warteflug, Standardbedingungen"
]
]
],
"AMC1 CAT.OP.MPA.181": [
"Basis-Kraftstoffschema für Flugzeuge der Leistungsklasse A. Rollkraftstoff: örtliche Bedingungen und APU-Verbrauch. Streckenkraftstoff: Start und Steigflug auf Reiseflughöhe mit Abflugroute, Reiseflug (auch Stufensteigflüge), Sinkflug bis Anflugbeginn mit Anflugroute, Anflug und Landung. Kraftstoff für Unvorhergesehenes: der höhere Wert aus 5 % des geplanten Streckenkraftstoffs (bei Umplanung 5 % für den Rest) und 5 Minuten Warteflug in 1 500 ft über dem Ziel bei Standardbedingungen. Ausweichkraftstoff: Fehlanflug ab DA/H bzw. MDA/H, Steigflug, Reiseflug, Sinkflug, Anflug und Landung am Ausweichplatz; bei zwei Ausweichplätzen der mit dem höheren Bedarf. Endreserve nach CAT.OP.MPA.181(c). Zusatzkraftstoff: nach Triebwerksausfall oder Druckverlust vom kritischsten Punkt zu einem Ausweichplatz an der Strecke (fuel ERA), dort 15 Minuten Warteflug in 1 500 ft, Anflug und Landung. Extrakraftstoff für vorhersehbare Verzögerungen. Kraftstoff nach Ermessen des Kommandanten.",
[
[
"5 %",
"des geplanten Streckenkraftstoffs (contingency) …"
],
[
"5 min",
"… oder Warteflug in 1 500 ft über dem Ziel – der höhere Wert gilt"
],
[
"15 min",
"Warteflug am Strecken-Ausweichplatz (additional fuel)"
],
[
"2 Ausweichplätze",
"der mit dem höheren Kraftstoffbedarf zählt"
]
]
],
"AMC2 CAT.OP.MPA.181": [
"Basis-Kraftstoffschema für Flugzeuge der Leistungsklassen B und C. Die Berechnung enthält: Rollkraftstoff (wenn nennenswert); Streckenkraftstoff; Kraftstoff für Unvorhergesehenes, mindestens 5 % des geplanten Streckenkraftstoffs (bei Umplanung im Flug 5 % für den Rest des Flugs); Ausweichkraftstoff über das Ziel zum Ausweichplatz, wenn ein Ausweichplatz nötig ist; Endreserve nach CAT.OP.MPA.181(c); Extrakraftstoff bei erwarteten Verzögerungen; Kraftstoff nach Ermessen des Kommandanten. Aufgerundete Werte sind erlaubt.",
[
[
"5 %",
"Mindest-Contingency, Klasse B und C"
],
[
"45 / 30 min",
"Endreserve Kolben / Turbine (aus CAT.OP.MPA.181)"
]
]
],
"CAT.OP.MPA.182": [
"Bei der Planung muss mit vernünftiger Sicherheit ein Flugplatz für eine sichere Landung zur erwarteten Zeit verfügbar sein. Ein Startausweichflugplatz wird im Flugdurchführungsplan angegeben, wenn das Wetter am Startplatz unter den Landeminima des Betreibers liegt oder eine Rückkehr aus anderen Gründen unmöglich wäre. Er liegt so nahe, dass das Risiko minimiert wird; berücksichtigt werden Wetter, Infrastruktur, Navigations- und Landefähigkeit des Flugzeugs im Notfall und Genehmigungen (z. B. ETOPS, LVO).\n\nFür jeden IFR-Flug werden ein oder mehrere Flugplätze so gewählt, dass im Normalbetrieb beim Erreichen des Ziels zwei sichere Landemöglichkeiten bestehen (bei einem isolierten Flugplatz: am Point of No Return zu einem Strecken-Ausweichplatz). Über den Point of No Return hinaus nur, wenn eine aktuelle Bewertung eine sichere Landung am Ziel zeigt; ein isolierter Zielflugplatz braucht eine Genehmigung. Sicherheitszuschläge für mögliche Wetterverschlechterung sind einzuplanen, und es müssen genug Mittel vorhanden sein, um bei Ausfall des geplanten Anflugverfahrens trotzdem zu landen.",
[
[
"2 sichere Landemöglichkeiten",
"IFR, beim Erreichen des Ziels"
],
[
"Point of No Return",
"Entscheidungspunkt bei isoliertem Flugplatz"
],
[
"Startausweichplatz",
"bei Wetter unter Landeminima am Start oder keiner Rückkehrmöglichkeit"
]
]
],
"CAT.OP.MPA.185": [
"Im Flug werden die Planungsannahmen ständig überprüft und wenn nötig angepasst; der nutzbare Kraftstoff bleibt geschützt und ist nie weniger als für den Flug zu einem Platz mit sicherer Landung nötig; Kraftstoffdaten werden aufgezeichnet. Drohen unvorhergesehene Umstände zu einer Landung unter Endreserve plus nötigem Ausweichkraftstoff zu führen, holt der Kommandant Verzögerungsinformationen von einer zuverlässigen Quelle ein.\n\n'MINIMUM FUEL' meldet er ATC, wenn er sich auf einen Landeplatz festgelegt hat und jede Änderung der Freigabe zu einer Landung unter der geplanten Endreserve führen könnte. 'MAYDAY MAYDAY MAYDAY FUEL' erklärt er, wenn der berechnete nutzbare Kraftstoff bei Landung am nächsten geeigneten Platz unter der geplanten Endreserve liegt.",
[
[
"MINIMUM FUEL",
"festgelegt auf einen Platz, Änderung könnte unter Endreserve führen"
],
[
"MAYDAY MAYDAY MAYDAY FUEL",
"Landung voraussichtlich unter Endreserve"
]
]
],
"CAT.OP.MPA.245": [
"IFR: Der Kommandant beginnt den Flug (oder fliegt nach einer Umplanung über den Punkt mit neuem Flugplan hinaus) nur, wenn das erwartete Wetter bei Ankunft am Ziel und/oder an den nötigen Ausweichplätzen mindestens den Planungsminima entspricht. Er fliegt zum Ziel nur weiter, wenn das Wetter zur ETA am Ziel oder an mindestens einem Ausweichplatz mindestens den Flugplatz-Betriebsminima entspricht. VFR: Er beginnt den Flug nur, wenn Meldungen und Vorhersagen zeigen, dass das Wetter auf dem VFR-Teil der Strecke zur jeweiligen Zeit mindestens den VFR-Grenzen entspricht.",
[
[
"Planungsminima",
"Maßstab für den Start eines IFR-Flugs"
],
[
"Betriebsminima",
"Maßstab für das Weiterfliegen zum Ziel"
]
]
],
"CAT.OP.MPA.265": [
"Vor dem Start muss der Kommandant überzeugt sein, dass Wetter und Zustand der Piste/FATO einen sicheren Start und Abflug nicht verhindern, und dass die gewählten Minima zu den funktionierenden Bodeneinrichtungen, den Flugzeugsystemen, der Flugleistung und der Qualifikation der Besatzung passen.",
[]
],
"CAT.OP.MPA.305": [
"Flugzeug: Ist die gemeldete Sicht (VIS) oder maßgebliche RVR unter dem Minimum, darf ein Instrumentenanflug nicht unter 1 000 ft über Platzhöhe fortgesetzt werden – bzw. nicht ins Endanflugsegment, wenn DH/MDH über 1 000 ft liegt. Hubschrauber: gleiches Verbot, wenn die gemeldete RVR unter 550 m und die maßgebliche RVR unter dem Minimum ist. Ohne Sichtmerkmale Fehlanflug spätestens an DA/H bzw. MDA/H; gehen sie danach verloren, sofort durchstarten. Wird keine RVR gemeldet und ist die VIS unter dem Minimum, die umgerechnete Sicht (CMV) aber ausreichend, darf bis DA/H bzw. MDA/H weiter angeflogen werden.",
[
[
"1 000 ft über Platzhöhe",
"Anflugverbot-Punkt bei zu geringer Sicht"
],
[
"550 m RVR",
"Hubschrauber-Grenze für das Anflugverbot"
],
[
"CMV",
"umgerechnete Sicht, erlaubt Weiterflug, wenn keine RVR gemeldet ist"
]
]
],
"CAT.POL.A.105": [
"Die Masse beim Startbeginn (oder am Umplanungspunkt) darf nicht größer sein als die Masse, mit der die Anforderungen der jeweiligen Leistungsklasse erfüllt werden; der erwartete Masseverlust im Flug und Kraftstoffablassen dürfen berücksichtigt werden. Grundlage sind die genehmigten Leistungsdaten im Flughandbuch (AFM), wenn nötig ergänzt; andere Daten stehen im Betriebshandbuch. Faktoren, die schon in den AFM-Daten enthalten sind, werden nicht doppelt angewendet. Berücksichtigt werden Konfiguration, Umweltbedingungen, Systeme mit Leistungsnachteil und die Genauigkeit der Karten.",
[]
],
"CAT.POL.A.205": [
"Leistungsklasse A, Start: Die Startmasse darf die AFM-Höchstmasse für Druckhöhe und Temperatur nicht überschreiten. Für die höchstzulässige Startmasse gilt: Startabbruchstrecke höchstens ASDA; Startstrecke höchstens TODA, wobei die Freifläche (clearway) höchstens die Hälfte der TORA zählt; Startrollstrecke höchstens TORA; ein einziges V1 für Abbruch und Weiterstart; auf nasser oder kontaminierter Piste nicht mehr als auf trockener. Berücksichtigt werden: Druckhöhe, Temperatur, Pistenzustand und -belag, Pistenneigung, höchstens 50 % des gemeldeten Gegenwinds bzw. mindestens 150 % des gemeldeten Rückenwinds und Längenverlust beim Ausrichten.",
[
[
"≤ ASDA",
"Startabbruchstrecke"
],
[
"≤ TODA",
"Startstrecke (clearway max. ½ TORA)"
],
[
"≤ TORA",
"Startrollstrecke"
],
[
"50 % / 150 %",
"Gegenwind höchstens / Rückenwind mindestens"
]
]
],
"CAT.POL.A.230": [
"Leistungsklasse A, Landung auf trockener Piste: Die Landemasse muss eine Landung bis zum Stillstand ab 50 ft über der Schwelle erlauben – bei Strahlflugzeugen innerhalb 60 % der verfügbaren Landestrecke (LDA), bei Turboprops innerhalb 70 %, bei Genehmigung für verkürzte Landestrecke innerhalb 80 %. Steilanflug: Daten mit Schwellenüberflughöhe unter 60 ft, aber mindestens 35 ft. Höchstens 50 % Gegenwind, mindestens 150 % Rückenwind. Für die Abfertigung muss die Landung auf der günstigsten Piste bei Windstille und auf der wahrscheinlich zugewiesenen Piste möglich sein; sonst ist ein Ausweichplatz nötig, der alle Anforderungen erfüllt.",
[
[
"60 %",
"der LDA, Strahlflugzeug"
],
[
"70 %",
"der LDA, Turboprop"
],
[
"80 %",
"der LDA, mit Genehmigung für verkürzte Landestrecke"
],
[
"50 ft",
"Höhe über der Schwelle, ab der gerechnet wird"
],
[
"35–60 ft",
"Schwellenüberflughöhe bei Steilanflug"
]
]
],
"CAT.POL.A.300": [
"Ohne SET-IMC-Genehmigung darf ein einmotoriges Flugzeug im CAT nicht nachts und nicht in IMC (außer Sonder-VFR) fliegen. Zweimotorige Flugzeuge, die die Steigleistung nach CAT.POL.A.340 nicht erreichen, gelten als einmotorig.",
[]
],
"CAT.POL.A.305": [
"Leistungsklasse B, Start: Startmasse höchstens die AFM-Höchstmasse für Druckhöhe und Temperatur. Die ungefaktorierte Startstrecke aus dem AFM darf, mit 1,25 multipliziert, die TORA nicht überschreiten. Mit Stoppbahn und/oder Freifläche gilt: nicht mehr als TORA, mal 1,15 nicht mehr als TODA, mal 1,3 nicht mehr als ASDA. Berücksichtigt werden: Masse beim Startlauf, Druckhöhe, Temperatur, Pistenzustand und -belag, Pistenneigung und höchstens 50 % des gemeldeten Gegenwinds bzw. mindestens 150 % des Rückenwinds.",
[
[
"× 1,25 ≤ TORA",
"ohne Stoppbahn/Freifläche"
],
[
"× 1,15 ≤ TODA",
"mit Freifläche"
],
[
"× 1,3 ≤ ASDA",
"mit Stoppbahn"
],
[
"50 % / 150 %",
"Gegenwind höchstens / Rückenwind mindestens"
]
]
],
"CAT.POL.A.320": [
"Einmotorige Flugzeuge müssen bei Triebwerksausfall im erwarteten Wetter einen Ort für eine sichere Notlandung erreichen können (außer SET-IMC mit Risikozeitraum). Angenommen wird: das Flugzeug fliegt nicht höher als die Höhe, in der es mit Dauerleistung noch 300 ft/min steigt, und der Gleitpfad ist der Brutto-Sinkgradient plus 0,5 %.",
[
[
"300 ft/min",
"angenommene maximale Flughöhe (Steigrate noch 300 ft/min)"
],
[
"+0,5 %",
"Zuschlag auf den Sinkgradienten"
]
]
],
"CAT.POL.A.330": [
"Leistungsklasse B, Landung auf trockener Piste: Landung bis zum Stillstand ab 50 ft über der Schwelle innerhalb 70 % der LDA, mit Genehmigung für verkürzte Landestrecke (CAT.POL.A.355) innerhalb 80 %. Berücksichtigt werden Platzhöhe, höchstens 50 % Gegenwind bzw. mindestens 150 % Rückenwind, Pistenbelag und Pistenneigung. Steilanflug: Schwellenüberflughöhe 35 bis unter 60 ft. Für die Abfertigung: günstigste Piste bei Windstille und wahrscheinlich zugewiesene Piste; sonst Ausweichplatz.",
[
[
"70 %",
"der LDA, Leistungsklasse B"
],
[
"80 %",
"der LDA mit Genehmigung nach CAT.POL.A.355"
],
[
"50 ft",
"über der Schwelle"
]
]
],
"CAT.POL.A.335": [
"Leistungsklasse B, nasse Piste: Ist laut Wetter eine nasse Piste möglich, gilt als nötige Landestrecke die AFM-Strecke für nasse Piste (mindestens so viel wie trocken nach CAT.POL.A.330), oder – ohne AFM-Daten – mindestens 115 % der Landestrecke für trockene Piste. Kürzer nur bei Pisten mit besonderer Reibung und passenden AFM-Daten. Kontaminierte Piste: Die Landestrecke darf die LDA nicht überschreiten; die Daten legt der Betreiber im Betriebshandbuch fest.",
[
[
"115 %",
"der trockenen Landestrecke bei nasser Piste ohne AFM-Daten"
]
]
],
"CAT.IDE.A.105": [
"Fehlen vorgeschriebene Instrumente, Ausrüstung oder Funktionen oder sind sie ausgefallen, darf ein Flug nur beginnen, wenn nach der MEL des Betreibers geflogen wird, oder wenn die Behörde den Betrieb im Rahmen der Master-MEL (MMEL) genehmigt hat.",
[]
],
"CAT.IDE.A.110": [
"Flugzeuge führen Ersatzsicherungen in allen nötigen Nennwerten mit, für Sicherungen, die im Flug gewechselt werden dürfen. Anzahl je Nennwert: 10 % der Sicherungen oder drei Stück, der höhere Wert.",
[
[
"10 % oder 3",
"je Nennwert, der höhere Wert"
]
]
],
"CAT.IDE.A.115": [
"Am Tag: Zusammenstoß-Warnlichter, Instrumentenbeleuchtung aus dem Bordnetz, Kabinenbeleuchtung aus dem Bordnetz und eine unabhängige tragbare Lampe für jedes vorgeschriebene Besatzungsmitglied, vom Sitz aus erreichbar. Nachts zusätzlich: Positionslichter, zwei Landescheinwerfer (oder einer mit zwei getrennt versorgten Glühfäden) und bei Wasserflugzeugen Lichter nach den Seeschifffahrtsregeln.",
[
[
"2 Landescheinwerfer",
"nachts (oder 1 mit 2 getrennten Glühfäden)"
]
]
],
"CAT.IDE.A.125": [
"VFR am Tag, am Pilotensitz: Anzeigen für Magnetkurs, Zeit (h, min, s), barometrische Höhe, angezeigte Fahrt, Steig-/Sinkrate, Wende und Schiebe, Fluglage, Kurs, Außentemperatur, Machzahl (wenn Grenzen in Mach) und eine Warnung bei unzureichender Stromversorgung der Instrumente. Bei zwei vorgeschriebenen Piloten: eigene Anzeigen für Höhe, Fahrt, Steigrate, Wende/Schiebe, Fluglage und Kurs für den zweiten Piloten. Staurohrheizung bei mehr als 5 700 kg MCTOM oder mehr als 9 Sitzen sowie bei CofA ab 1. April 1999. Einmotorige Flugzeuge mit CofA vor dem 22. Mai 1995 sind von Wende/Schiebe, Fluglage, Kurs und Außentemperatur ausgenommen, wenn eine Nachrüstung nötig wäre.",
[
[
"5 700 kg / 9 Sitze",
"darüber Pflicht zur Staurohrheizung"
],
[
"1.4.1999",
"ab diesem CofA-Datum Staurohrheizung"
],
[
"22.5.1995",
"ältere Einmotorige teilweise ausgenommen"
]
]
],
"CAT.IDE.A.220": [
"Flugzeuge brauchen Erste-Hilfe-Kästen nach Anzahl der eingebauten Passagiersitze. Sie müssen leicht zugänglich und aktuell sein.",
[
[
"0–100 Sitze",
"1 Kasten"
],
[
"101–200",
"2"
],
[
"201–300",
"3"
],
[
"301–400",
"4"
],
[
"401–500",
"5"
],
[
"ab 501",
"6"
]
]
],
"CAT.IDE.A.240": [
"Flugzeuge ohne Druckkabine über 10 000 ft Druckhöhe brauchen Sauerstoff nach Tabelle: Flugbesatzung und helfende Besatzungsmitglieder für die gesamte Flugzeit über 10 000 ft; vorgeschriebene Kabinenbesatzung über 13 000 ft immer und zwischen 10 000 und 13 000 ft nach 30 Minuten; weitere Besatzung und 100 % der Passagiere über 13 000 ft; 10 % der Passagiere zwischen 10 000 und 13 000 ft nach 30 Minuten. Mitgezählt werden alle Passagiere an Bord, auch Kinder unter 24 Monaten.",
[
[
"über 10 000 ft",
"Flugbesatzung, gesamte Zeit"
],
[
"über 13 000 ft",
"100 % der Passagiere und Kabinenbesatzung"
],
[
"10 000–13 000 ft nach 30 min",
"10 % der Passagiere, Kabinenbesatzung"
]
]
],
"CAT.IDE.A.250": [
"Mindestens ein Handfeuerlöscher im Cockpit, mindestens einer in oder bei jeder Bordküche außerhalb der Hauptkabine, mindestens einer für jeden Fracht-/Gepäckraum Klasse A oder B und jeden für die Besatzung zugänglichen Frachtraum Klasse E. Löschmittel passend zum Brand und mit wenig giftigen Gasen. In der Kabine nach MOPSC (maximale Passagiersitzzahl).",
[
[
"7–30",
"1 Feuerlöscher"
],
[
"31–60",
"2"
],
[
"61–200",
"3"
],
[
"201–300",
"4"
],
[
"301–400",
"5"
],
[
"401–500",
"6"
],
[
"501–600",
"7"
],
[
"ab 601",
"8"
]
]
],
"CAT.IDE.A.280": [
"Mehr als 19 Sitze: CofA nach dem 1. Juli 2008 zwei ELTs (einer automatisch) oder ein ELT plus ein Ortungsmittel nach CAT.GEN.MPA.210; CofA bis 1. Juli 2008 ein automatischer ELT oder zwei beliebige ELTs oder ein Ortungsmittel. 19 oder weniger Sitze: CofA nach dem 1. Juli 2008 ein automatischer ELT oder ein Ortungsmittel; bis 1. Juli 2008 ein beliebiger ELT oder ein Ortungsmittel. Jeder ELT sendet gleichzeitig auf 121,5 MHz und 406 MHz.",
[
[
"19 Sitze",
"Grenze zwischen den beiden Regeln"
],
[
"1.7.2008",
"Stichtag CofA"
],
[
"121,5 + 406 MHz",
"gleichzeitig"
]
]
],
"CAT.IDE.A.285": [
"Schwimmwesten mit Licht für jede Person (Kinder unter 24 Monaten: gleichwertige Schwimmhilfe): Landflugzeuge über Wasser mehr als 50 NM vom Ufer oder bei Start/Anflug über Wasser mit wahrscheinlicher Notwasserung; Wasserflugzeuge über Wasser. Rettungsinseln für alle (auch wenn die größte ausfällt), Überlebenslicht in jeder Insel, Überlebensausrüstung und mindestens zwei Überlebens-ELTs braucht man weiter vom Land als 120 min Reiseflug oder 400 NM (Flugzeuge, die mit ausgefallenem kritischem Triebwerk weiterfliegen können) bzw. 30 min oder 100 NM (alle anderen), jeweils der kleinere Wert. Große Flugzeuge (über 27 000 kg und mehr als 19 Sitze, oder über 45 500 kg) brauchen einen Unterwasser-Ortungssender (8,8 kHz), außer sie sind nie weiter als 180 NM vom Ufer.",
[
[
"50 NM",
"Landflugzeuge: Schwimmwesten weiter vom Ufer"
],
[
"120 min / 400 NM",
"Rettungsinseln, wenn mit Triebwerksausfall weiterfliegbar (kleinerer Wert)"
],
[
"30 min / 100 NM",
"Rettungsinseln für alle anderen (kleinerer Wert)"
],
[
"2 ELT(S)",
"Überlebens-ELTs bei Rettungsinsel-Pflicht"
],
[
"8,8 kHz",
"Unterwasser-Ortungssender großer Flugzeuge"
],
[
"180 NM",
"Ausnahme vom Unterwasser-Ortungssender"
]
]
],
"SERA.2010": [
"Der verantwortliche Pilot (PIC) ist für den Betrieb des Luftfahrzeugs nach den Luftverkehrsregeln verantwortlich, egal ob er selbst steuert oder nicht. Abweichen darf er nur, wenn es aus Sicherheitsgründen unbedingt notwendig ist.\n\nVor jedem Flug macht er sich mit allen verfügbaren Informationen für den geplanten Flug vertraut. Für Flüge weg von der Umgebung eines Flugplatzes und für alle IFR-Flüge gehört dazu: aktuelle Wettermeldungen und Vorhersagen genau studieren, den Kraftstoffbedarf berücksichtigen und einen Ausweichplan haben, falls der Flug nicht wie geplant durchgeführt werden kann.",
[
[
"unbedingt notwendig",
"einziger Grund, von den Regeln abzuweichen (Sicherheit)"
],
[
"weg vom Flugplatz / IFR",
"Wetter, Kraftstoff und Ausweichplan sind Pflicht der Vorbereitung"
]
]
],
"SERA.2015": [
"Der verantwortliche Pilot hat während seiner Befehlsgewalt die letzte Entscheidung über das Luftfahrzeug.",
[]
],
"SERA.3105": [
"Außer für Start und Landung oder mit Erlaubnis der Behörde darf über dichtbebauten Gebieten von Städten und Siedlungen und über Menschenansammlungen im Freien nur so hoch geflogen werden, dass bei einem Notfall eine Landung ohne unnötige Gefahr für Menschen oder Sachen am Boden möglich ist. Die konkreten Mindesthöhen stehen für VFR in SERA.5005(f) (1 000 ft über dem höchsten Hindernis im Umkreis von 600 m über Städten, sonst 500 ft) und für IFR in SERA.5015(b).",
[
[
"1 000 ft / 600 m",
"VFR über Städten und Menschenansammlungen (aus SERA.5005)"
],
[
"500 ft / 150 m",
"VFR sonst (aus SERA.5005)"
]
]
],
"SERA.3110": [
"Reiseflughöhen werden angegeben als Flugflächen (FL), wenn man in oder über der niedrigsten nutzbaren Flugfläche bzw. über der Übergangshöhe fliegt, und als Höhen über dem Meer (altitude), wenn man darunter bzw. in oder unter der Übergangshöhe fliegt.",
[
[
"Flugfläche (FL)",
"ab niedrigster nutzbarer Flugfläche / über Übergangshöhe; bezogen auf den Standarddruck 1 013,2 hPa (Definition in SERA Artikel 2)"
],
[
"Altitude",
"unter der niedrigsten nutzbaren Flugfläche / bis zur Übergangshöhe, QNH"
]
]
],
"SERA.3145": [
"In Flugbeschränkungsgebiete (restricted) und Sperrgebiete (prohibited), deren Daten veröffentlicht sind, darf man nur nach den veröffentlichten Bedingungen einfliegen oder mit Erlaubnis des Staates, über dessen Gebiet sie liegen.",
[]
],
"SERA.3201": [
"Keine Regel entbindet den Piloten davon, alles zu tun, um einen Zusammenstoß zu vermeiden. Dazu gehört ausdrücklich, Ausweichmanövern nach einer ACAS-Ausweichempfehlung (Resolution Advisory, RA) zu folgen.",
[]
],
"SERA.3210": [
"Wer Vorflug hat, behält Kurs und Geschwindigkeit bei. Wer weiß, dass ein anderes Luftfahrzeug eingeschränkt manövrierfähig ist, weicht ihm aus. Wer ausweichen muss, fliegt nicht über, unter oder vor dem anderen vorbei, außer mit ausreichendem Abstand und unter Beachtung von Wirbelschleppen.\n\nGegenflug (frontal): beide drehen nach rechts. Kreuzende Kurse auf etwa gleicher Höhe: wer den anderen rechts hat, weicht aus. Ausnahmen der Reihe nach: Motorflugzeuge weichen Luftschiffen, Segelflugzeugen und Ballonen; Luftschiffe weichen Segelflugzeugen und Ballonen; Segelflugzeuge weichen Ballonen; Motorluftfahrzeuge weichen Luftfahrzeugen, die etwas schleppen.\n\nÜberholen: Annäherung von hinten in einem Winkel unter 70° zur Längsachse des anderen (nachts wären keine Positionslichter links oder rechts zu sehen). Der Überholte hat Vorflug, der Überholende weicht nach rechts aus, bis er vollständig vorbei und frei ist. Segelflugzeuge dürfen links oder rechts überholen.\n\nLandung: Luftfahrzeuge im Flug, am Boden oder auf dem Wasser weichen landenden oder im Endanflug befindlichen aus. Nähern sich mehrere zur Landung, hat das tiefere Vorrang, darf aber nicht vor einem im Endanflug einschneiden oder es überholen; Motorflugzeuge weichen Segelflugzeugen. Wer weiß, dass ein anderes notlanden muss, weicht aus. Start: Rollende weichen startenden oder startbereiten Luftfahrzeugen.\n\nAm Boden: Gegeneinander rollend anhalten oder nach rechts ausweichen; kreuzend weicht, wer den anderen rechts hat; der Überholte hat Vorrang. An kontrollierten Plätzen an allen Rollhaltepunkten halten, außer mit ausdrücklicher Freigabe zum Betreten oder Kreuzen der Piste; an eingeschalteten Stoppbalken immer halten. Rettungsfahrzeuge im Einsatz haben Vorrang vor allem anderen Bodenverkehr.",
[
[
"rechts",
"Ausweichrichtung bei Gegenflug und beim Überholen"
],
[
"70°",
"Überholbereich hinter dem anderen Luftfahrzeug"
],
[
"Motorflugzeug → Luftschiff → Segler → Ballon",
"Ausweichreihenfolge (der Erste weicht allen folgenden)"
],
[
"tiefer",
"hat bei der Landung Vorrang (nicht einschneiden)"
],
[
"Rollhalt / Stoppbalken",
"immer halten ohne ausdrückliche Freigabe bzw. solange beleuchtet"
]
]
],
"SERA.3215": [
"Nachts zeigen alle Luftfahrzeuge im Flug Zusammenstoß-Warnlichter und (außer Ballone) Positionslichter; andere Lichter, die damit verwechselt werden könnten, bleiben aus. Am Boden nachts: Positionslichter beim Bewegen auf der Bewegungsfläche, Lichter an den Enden der Struktur (außer stehend und anders beleuchtet), Aufmerksamkeitslichter beim Rollen oder Schleppen, und ein Licht, das laufende Triebwerke anzeigt.\n\nWer Zusammenstoß-Warnlichter hat, schaltet sie im Flug auch am Tag ein, ebenso die Lichter für Rollen und laufende Triebwerke am Boden. Blitzlichter darf der Pilot ausschalten oder dimmen, wenn sie die Arbeit stören oder andere blenden.",
[
[
"Nacht, im Flug",
"Anti-Collision + Positionslichter"
],
[
"Tag, im Flug",
"Anti-Collision, wenn eingebaut"
],
[
"Ausnahme",
"Blitzlichter aus bei Blendung oder Störung"
]
]
],
"SERA.3225": [
"Auf und in der Nähe eines Flugplatzes: anderen Platzverkehr beobachten, um Zusammenstöße zu vermeiden; sich in die Platzrunde der anderen einfügen oder ihr ausweichen; beim Landeanflug und nach dem Start alle Kurven nach links fliegen (außer anders angegeben oder von ATC angewiesen, und außer Ballone); gegen den Wind starten und landen, außer Sicherheit, Pistenanordnung oder Verkehr sprechen dagegen.",
[
[
"Linkskurven",
"Standard in der Platzrunde"
],
[
"gegen den Wind",
"Start und Landung, wenn nichts dagegen spricht"
]
]
],
"SERA.4001": [
"Ein Flugplan ist nötig für: jeden Flug oder Flugteil mit Flugverkehrskontrolle; jeden IFR-Flug im Beratungsluftraum; Flüge in oder durch von der Behörde festgelegte Gebiete oder Strecken (Fluginformation, Alarmdienst, SAR, Koordination mit Militär); jeden Flug über Staatsgrenzen (außer die Staaten bestimmen etwas anderes); jeden Nachtflug, der die Umgebung eines Flugplatzes verlässt.\n\nAbgabe vor dem Abflug: bei IFR-Anteil im europäischen Luftraum an den Network Manager (direkt oder über ein ARO), sonst an ein ARO; im Flug an die zuständige ATS-Stelle. Zeiten für Flugpläne über Grenzen oder mit Flugverkehrskontrolle/-beratung (wenn die Behörde für Inlands-VFR nichts Kürzeres festlegt): höchstens 120 Stunden vor der voraussichtlichen Off-Block-Zeit; mindestens 3 Stunden vorher bei möglicher Verkehrsflusssteuerung (ATFM); sonst mindestens 60 Minuten vor Abflug; im Flug so, dass er mindestens 10 Minuten vor Erreichen des Einflugpunkts in einen Kontroll- oder Beratungsbezirk bzw. des Kreuzungspunkts einer Luftstraße ankommt.",
[
[
"120 h",
"frühestens vor Off-Block"
],
[
"3 h",
"spätestens, wenn ATFM-Maßnahmen möglich"
],
[
"60 min",
"spätestens vor Abflug, sonst"
],
[
"10 min",
"im Flug: vor Einflug in Kontroll-/Beratungsbezirk"
],
[
"Nacht",
"Flugplan, wenn man die Flugplatzumgebung verlässt"
]
]
],
"SERA.4015": [
"Änderungen am Flugplan bei IFR-Flügen oder kontrollierten VFR-Flügen werden gemeldet: vor dem Flug an Network Manager bzw. ARO, im Flug an die zuständige ATS-Stelle. Bei anderen VFR-Flügen werden wesentliche Änderungen so bald wie möglich gemeldet.\n\nVerspätung: Bei 30 Minuten über der geplanten Off-Block-Zeit (kontrollierter Flug) bzw. 1 Stunde (unkontrollierter Flug mit Flugplan) wird der Flugplan geändert oder ein neuer aufgegeben und der alte storniert. Bei IFR werden Verspätungen über 15 Minuten dem Network Manager gemeldet. Falsche Angaben zu Kraftstoff-Flugdauer oder Personenzahl an Bord gelten als wesentliche Änderung und müssen gemeldet werden.",
[
[
"30 min",
"Verspätung kontrollierter Flug: Flugplan ändern/neu"
],
[
"1 h",
"Verspätung unkontrollierter Flug mit Flugplan"
],
[
"15 min",
"IFR-Verspätung an Network Manager melden"
],
[
"Kraftstoff/Personen",
"falsche Angabe = wesentliche Änderung"
]
]
],
"SERA.4020": [
"Wer einen Flugplan bis zum Ziel aufgegeben hat, macht so bald wie möglich nach der Landung eine Landemeldung an die ATS-Stelle am Landeflugplatz (persönlich, per Funk, Datenlink oder anders). Nicht nötig, wenn am Platz ATS vorhanden ist und die Landung per Funk oder Sicht beobachtet wurde. Gibt es keine ATS-Stelle am Platz, so bald wie möglich auf dem schnellsten Weg an die nächste ATS-Stelle. Sind die Verbindungen am Platz schlecht, kurz vor der Landung per Funk eine Art Landemeldung senden. Inhalt: Kennung, Startflugplatz, Ziel (nur bei Ausweichlandung), Landeflugplatz, Landezeit.",
[
[
"sofort nach Landung",
"Landemeldung, wenn Flugplan bis zum Ziel"
],
[
"5 Angaben",
"Kennung, Start, Ziel (nur bei Ausweichlandung), Landeplatz, Zeit"
]
]
],
"SERA.5001": [
"VMC-Mindestwerte (Tabelle S5-1). Ab 10 000 ft AMSL (bzw. FL 100, wenn die Übergangshöhe tiefer liegt), alle Luftraumklassen: Flugsicht 8 km, Wolkenabstand 1 500 m waagrecht und 1 000 ft (300 m) senkrecht. Unter 10 000 ft und über 3 000 ft AMSL bzw. über 1 000 ft über Grund (der höhere Wert): Flugsicht 5 km, Wolkenabstand 1 500 m und 1 000 ft. In und unter 3 000 ft AMSL bzw. 1 000 ft über Grund: Klassen A–E 5 km und 1 500 m/1 000 ft Wolkenabstand; Klassen F und G 5 km, frei von Wolken und mit Erdsicht.\n\nDie Behörde kann in F/G unten eine geringere Flugsicht erlauben: bis 1 500 m bei höchstens 140 kt IAS oder wenn wenig Verkehr zu erwarten ist (z. B. Arbeitsflüge in geringer Höhe); Hubschrauber bis 800 m, wenn langsam genug geflogen wird. Die Werte für Klasse A sind nur zur Orientierung, VFR ist dort nicht erlaubt.",
[
[
"8 km",
"Flugsicht ab 10 000 ft / FL 100"
],
[
"5 km",
"Flugsicht unter 10 000 ft"
],
[
"1 500 m / 1 000 ft",
"Wolkenabstand waagrecht / senkrecht (A–E, und F/G oberhalb 3 000 ft)"
],
[
"3 000 ft AMSL / 1 000 ft AGL",
"der höhere Wert: Grenze für 'frei von Wolken mit Erdsicht' in F/G"
],
[
"1 500 m",
"reduzierte Flugsicht in F/G bei max. 140 kt IAS oder wenig Verkehr"
],
[
"800 m",
"Hubschrauber, reduzierte Flugsicht"
],
[
"140 kt IAS",
"Höchstgeschwindigkeit bei reduzierter Sicht"
]
]
],
"SERA.5005": [
"VFR-Flüge halten mindestens die VMC-Werte aus Tabelle S5-1 ein (außer Sonder-VFR). Ohne ATC-Freigabe darf man in einer Kontrollzone nicht starten, landen oder in die Platzverkehrszone/Platzrunde einfliegen, wenn die Wolkenuntergrenze unter 1 500 ft (450 m) oder die Bodensicht unter 5 km liegt.\n\nVFR nachts (wenn erlaubt): Flugplan beim Verlassen der Flugplatzumgebung; Funkverbindung halten, wenn verfügbar; VMC-Werte gelten, aber Wolkenuntergrenze mindestens 1 500 ft, keine reduzierte Flugsicht, und in den Klassen B–G in und unter 3 000 ft AMSL bzw. 1 000 ft über Grund ständige Erdsicht; ohne festgelegte Mindesthöhe nachts mindestens 2 000 ft über dem höchsten Hindernis im Umkreis von 8 km über Gebirge, sonst 1 000 ft.\n\nKein VFR mit Schall- oder Überschallgeschwindigkeit (ohne Genehmigung) und nicht über FL 195 (Ausnahmen: Luftraumreservierung oder genehmigt bis FL 285; über FL 285 nicht, wenn über FL 290 1 000 ft Staffelung gilt).\n\nMindesthöhen (außer Start/Landung oder mit Erlaubnis): über dichtbebauten Gebieten und Menschenansammlungen 1 000 ft über dem höchsten Hindernis im Umkreis von 600 m; sonst 500 ft über Grund oder Wasser bzw. 500 ft über dem höchsten Hindernis im Umkreis von 150 m.\n\nIm Reiseflug über 3 000 ft über Grund oder Wasser werden die Halbkreis-Reiseflughöhen nach Anhang 3 benutzt. In den Klassen B, C, D, als Platzverkehr an kontrollierten Plätzen und als Sonder-VFR gelten die ATC-Regeln (Abschnitt 8). In festgelegten Gebieten: ständige Hörbereitschaft und Positionsmeldungen. Wechsel zu IFR: Flugplan ändern bzw. aufgeben und im kontrollierten Luftraum vorher Freigabe holen.",
[
[
"1 500 ft / 5 km",
"Wolkenuntergrenze / Bodensicht: darunter kein VFR-Start/Landung in der Kontrollzone ohne Freigabe"
],
[
"1 500 ft",
"Mindest-Wolkenuntergrenze nachts"
],
[
"2 000 ft / 8 km",
"Nacht-Mindesthöhe über Gebirge (über höchstem Hindernis im Umkreis)"
],
[
"1 000 ft / 8 km",
"Nacht-Mindesthöhe sonst"
],
[
"FL 195",
"VFR-Obergrenze (Ausnahmen bis FL 285)"
],
[
"1 000 ft / 600 m",
"Mindesthöhe über Städten und Menschenansammlungen"
],
[
"500 ft / 150 m",
"Mindesthöhe sonst"
],
[
"3 000 ft über Grund",
"ab hier Halbkreis-Reiseflughöhen"
]
]
],
"SERA.5010": [
"Sonder-VFR in einer Kontrollzone braucht eine ATC-Freigabe. Zusätzlich (Ausnahmen für Hubschrauber z. B. bei Polizei, Rettung, Feuerwehr): nur am Tag (außer die Behörde erlaubt mehr); frei von Wolken und mit Erdsicht; Flugsicht mindestens 1 500 m (Hubschrauber 800 m); höchstens 140 kt IAS. ATC gibt keine Sonder-VFR-Freigabe für Start, Landung oder Einflug in die Platzrunde, wenn die Bodensicht unter 1 500 m (Hubschrauber 800 m) oder die Wolkenuntergrenze unter 600 ft (180 m) liegt.",
[
[
"1 500 m",
"Mindest-Flugsicht Sonder-VFR (Hubschrauber 800 m)"
],
[
"140 kt IAS",
"Höchstgeschwindigkeit Sonder-VFR"
],
[
"600 ft",
"Mindest-Wolkenuntergrenze für Freigabe zu Start/Landung"
],
[
"1 500 m Bodensicht",
"Mindestwert für Freigabe (Hubschrauber 800 m)"
],
[
"Tag",
"Sonder-VFR nur am Tag, wenn nicht anders erlaubt"
]
]
],
"SERA.6001": [
"Luftraumklassen. A: nur IFR, alle gestaffelt, Dauerfunk, Freigabe. B: IFR und VFR, alle gestaffelt, Dauerfunk, Freigabe. C: IFR und VFR; IFR wird von IFR und VFR gestaffelt; VFR wird von IFR gestaffelt und bekommt Verkehrsinfo über andere VFR (Ausweichempfehlung auf Anfrage); Dauerfunk und Freigabe; VFR 250 kt unter 10 000 ft. D: IFR und VFR, alle mit Flugverkehrskontrolle; IFR wird nur von IFR gestaffelt; VFR bekommt Verkehrsinfo über alle anderen; Dauerfunk, Freigabe, 250 kt unter 10 000 ft für alle. E: IFR und VFR; nur IFR kontrolliert und untereinander gestaffelt; alle bekommen Verkehrsinfo soweit möglich; Dauerfunk und Freigabe nur für IFR; 250 kt unter 10 000 ft; keine Kontrollzonen in Klasse E. F: IFR und VFR; teilnehmende IFR bekommen Flugverkehrsberatung, alle Fluginformation auf Anfrage; keine Freigabe; 250 kt; nur als Übergangslösung. G: IFR und VFR, Fluginformation auf Anfrage, IFR muss Funk herstellen können, keine Freigabe, 250 kt unter 10 000 ft. Der gesamte Luftraum über FL 195 ist Klasse C.",
[
[
"A",
"nur IFR"
],
[
"250 kt IAS",
"unter 10 000 ft AMSL in C (VFR), D, E, F, G"
],
[
"C, D",
"Freigabe und Dauerfunk auch für VFR"
],
[
"E",
"VFR ohne Freigabe und ohne Funkpflicht"
],
[
"FL 195",
"darüber immer Klasse C"
],
[
"10 000 ft (3 050 m)",
"Grenze für die Geschwindigkeitsbeschränkung"
]
]
],
"SERA.13005": [
"Notfall-Codes: 7700 Notfall (auch wenn ATC einen anderen Code zugewiesen hat, darf man 7700 wählen, wenn das am besten ist), 7600 Funkausfall, 7500 widerrechtlicher Eingriff (Entführung; wenn nötig stattdessen 7700). Sonst: den von ATS zugewiesenen Code; ohne Anweisung 2000 oder den von der Behörde festgelegten Code; wenn man keine Flugverkehrsdienste nutzt, 7000 (für bessere Erkennung), außer die Behörde legt etwas anderes fest. Stimmt der angezeigte Code nicht mit dem zugewiesenen überein, wird der Pilot gebeten, ihn zu prüfen und neu einzustellen.",
[
[
"7700",
"Notfall"
],
[
"7600",
"Funkausfall"
],
[
"7500",
"widerrechtlicher Eingriff"
],
[
"2000",
"ohne Code-Anweisung von ATS"
],
[
"7000",
"ohne Flugverkehrsdienste (VFR-Code)"
]
]
],
"SERA.14083": [
"Bei Funkausfall versucht man zuerst die vorherige Frequenz, dann eine andere passende, dann andere ATS-Stellen oder andere Luftfahrzeuge mit allen Mitteln (auch Datenlink, Satellitentelefon, Handy). Klappt nichts: Transponder 7600 (bzw. ADS-B entsprechend) und im Platzverkehr eines kontrollierten Platzes auf Lichtsignale achten.\n\nVFR: in VMC weiterfliegen, am nächsten geeigneten Flugplatz landen und die Ankunft auf dem schnellsten Weg der zuständigen ATS-Stelle melden.\n\nIFR: letzte zugewiesene Geschwindigkeit und Höhe (oder Mindesthöhe, falls höher) 20 Minuten halten (ab verpasster Meldung bzw. ab Einstellen von 7600), dann nach Flugplan; bei Radarführung zur Strecke zurück; zum Anflugpunkt fliegen, dort wenn nötig warten; Sinkflug zur letzten bestätigten erwarteten Anflugzeit (EAT) oder sonst zur ETA; Instrumentenanflug fliegen und möglichst innerhalb 30 Minuten nach ETA bzw. EAT (der spätere Wert) landen. SID/STAR mit eigenen Verfahren haben Vorrang. Kommt ein IFR-Flug in VMC und fliegt der Pilot nach Sicht weiter: Code 7601, am nächsten geeigneten Platz landen, Ankunft melden.",
[
[
"7600",
"Transponder bei Funkausfall"
],
[
"VFR",
"in VMC bleiben, nächster geeigneter Platz, Ankunft melden"
],
[
"20 min",
"IFR: letzte Höhe und Geschwindigkeit halten"
],
[
"30 min",
"IFR: Landung möglichst innerhalb nach ETA/EAT"
],
[
"7601",
"IFR-Flug mit Funkausfall fliegt in VMC weiter"
]
]
],
"SERA.11012": [
"Meldet ein Pilot 'Minimum Fuel', informiert ihn der Lotse so bald wie möglich über erwartete Verzögerungen oder dass keine zu erwarten sind. Wird wegen des Kraftstoffs eine Notlage nötig, erklärt der Pilot sie mit MAYDAY, möglichst dreimal gesprochen, gefolgt von der Art der Notlage: FUEL.",
[
[
"MINIMUM FUEL",
"Lotse meldet erwartete Verzögerungen"
],
[
"MAYDAY MAYDAY MAYDAY FUEL",
"Kraftstoff-Notlage"
]
]
],
"SERA.11015": [
"Wird ein ziviles Luftfahrzeug abgefangen, muss der Pilot: sofort den Anweisungen des Abfangflugzeugs folgen und die Sichtzeichen nach den Tabellen S11-1 und S11-2 deuten und beantworten; wenn möglich die zuständige ATS-Stelle informieren; auf der Notfrequenz 121,5 MHz versuchen, Verbindung zum Abfangflugzeug oder zur Abfangleitstelle aufzunehmen (Kennung und Art des Flugs), wenn nötig auf 243 MHz wiederholen; Transponder auf 7700 stellen (außer ATS weist anderes an); ADS-B/ADS-C-Notfunktion einschalten.\n\nWidersprechen Funkanweisungen von anderer Seite den Sichtzeichen des Abfangflugzeugs, sofort Klärung verlangen und weiter den Sichtzeichen folgen. Widersprechen sie den Funkanweisungen des Abfangflugzeugs, dessen Funkanweisungen folgen. Ohne gemeinsame Sprache werden die Standardphrasen aus Tabelle S11-3 je zweimal gesendet.",
[
[
"121,5 MHz",
"Notfrequenz für den Ruf an das Abfangflugzeug"
],
[
"243 MHz",
"militärische Notfrequenz, wenn kein Kontakt"
],
[
"7700",
"Transponder beim Abfangen"
],
[
"Sichtzeichen",
"haben Vorrang vor Funkanweisungen von Dritten"
]
]
],
"SERA.14020": ["Wenn Namen, Abkürzungen oder Wörter mit unklarer Schreibweise buchstabiert werden, wird im Funk das internationale Buchstabieralphabet benutzt. Jeder Buchstabe hat ein festes Wort, damit auch bei schlechtem Empfang nichts verwechselt wird. Achte auf die besonderen Schreibweisen „Alfa“ (nicht Alpha) und „Juliett“ (mit zwei t).\n\nDas ganze Alphabet: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.", [["Tabelle S14-2", "das amtliche Buchstabieralphabet in SERA"], ["Alfa, Juliett", "besondere Schreibweisen, die oft falsch gelernt werden"]]],
"SERA.14040": ["Wird auf Englisch gefunkt, werden Ziffern besonders ausgesprochen, damit sie auch bei Rauschen eindeutig sind. Die wichtigsten: 0 ZE-RO, 1 WUN, 2 TOO, 3 TREE, 4 FOW-er, 5 FIFE, 6 SIX, 7 SEV-en, 8 AIT, 9 NIN-er. Dazu kommen „DAY-SEE-MAL“ für das Komma (decimal), „HUN-dred“ und „TOU-SAND“.", [["3 = TREE", "damit „three“ nicht wie „free“ klingt"], ["9 = NIN-er", "damit „nine“ nicht mit dem deutschen „nein“ verwechselt wird"], ["Decimal = DAY-SEE-MAL", "Komma in Frequenzen, z. B. 118.5"]]],
"SERA.14035": ["Für Rufzeichen, Kurse, Wind und Piste wird jede Ziffer einzeln gesprochen: „runway two seven“, „heading zero eight zero“. Flugflächen auch einzeln, außer volle Hunderter: FL 180 = „flight level one eight zero“, FL 200 = „flight level two hundred“.\n\nDas QNH wird Ziffer für Ziffer gesprochen, nur 1000 hPa heißt „one thousand“. Transpondercodes einzeln, außer volle Tausender: 2400 = „two four zero zero“, 2000 = „two thousand“.\n\nAlle anderen Zahlen (z. B. Höhe, Wolkenuntergrenze, Sicht) einzeln, aber volle Hunderter und Tausender mit „hundred“ und „thousand“: 3 400 ft = „three thousand four hundred“. Verkehr nach der Uhr wird zusammen gesprochen: „ten o'clock“.\n\nFrequenzen: alle sechs Ziffern, außer wenn die 5. und 6. Ziffer null sind, dann nur die ersten vier. 118.005 = „one one eight decimal zero zero five“, 118.100 = „one one eight decimal one“.", [["1000 hPa", "einziges QNH, das als „one thousand“ gesprochen wird"], ["FL 200", "volle Hunderter: „flight level two hundred“"], ["2000", "Transpondercode mit vollen Tausendern: „two thousand“"], ["6 Ziffern", "Frequenz vollständig, außer 5. und 6. Ziffer sind null (dann 4 Ziffern)"]]],
"SERA.14045": ["Funkmeldungen sollen knapp und im normalen Gesprächston sein. SERA legt feste Wörter mit fester Bedeutung fest. Die wichtigsten: ROGER = „ich habe Ihre letzte Meldung vollständig erhalten“ (keine Zusage!). WILCO = „verstanden, wird befolgt“. AFFIRM = ja. NEGATIVE = nein, nicht erlaubt, nicht richtig oder nicht möglich. UNABLE = „ich kann das nicht befolgen“, meist mit Grund. STANDBY = „warten Sie, ich rufe Sie“ (weder Erlaubnis noch Ablehnung). SAY AGAIN = „wiederholen Sie“. READ BACK = „wiederholen Sie die Meldung genau so“.\n\nROGER darf nie als Antwort auf eine Frage benutzt werden, die eine Rücklesung (READ BACK) oder ein klares Ja/Nein verlangt. „TAKE-OFF“ wird nur bei der Startfreigabe oder beim Aufheben der Startfreigabe gesagt, sonst „departure“. OVER und OUT werden auf UKW normalerweise nicht benutzt.", [["ROGER", "nur Empfang bestätigt, keine Zusage"], ["WILCO", "will comply: verstanden und wird befolgt"], ["STANDBY", "warten, keine Erlaubnis und keine Ablehnung"], ["TAKE-OFF", "nur in Startfreigabe oder deren Aufhebung"]]],
"SERA.14050": ["Ein Rufzeichen der Art (a) besteht aus dem Kennzeichen des Luftfahrzeugs, z. B. D-EFGH. Abgekürzt wird es aus dem ersten Zeichen und mindestens den letzten zwei Zeichen: D-GH oder D-FGH. Art (b) ist der Funkname der Firma plus die letzten vier Zeichen des Kennzeichens, Art (c) der Firmenname plus Flugnummer; Art (c) wird nie abgekürzt. Der Hersteller- oder Mustername darf vor das Rufzeichen gesetzt werden, z. B. „Cessna D-GH“.", [["erstes Zeichen + letzte 2", "kürzeste erlaubte Abkürzung eines Kennzeichen-Rufzeichens"], ["Art (c)", "Firmenname + Flugnummer: keine Abkürzung"]]],
"SERA.14055": ["Beim ersten Anruf benutzt man immer das volle Rufzeichen: zuerst die gerufene Stelle, dann das eigene Rufzeichen, z. B. „Langen Information, D-EFGH“. Die Antwort enthält das Rufzeichen des Rufenden und dann das der antwortenden Stelle; das ist die Aufforderung, weiterzusprechen.\n\nDas abgekürzte Rufzeichen darf man erst benutzen, wenn die Verbindung gut steht, keine Verwechslung droht und die Bodenstelle einen selbst so angesprochen hat. Bei Freigaben und deren Rücklesung wird das Rufzeichen immer hinzugefügt. Außer aus Sicherheitsgründen wird kein Luftfahrzeug während des Starts, im letzten Teil des Endanflugs oder beim Ausrollen angerufen.", [["volles Rufzeichen", "immer beim Herstellen der Verbindung"], ["abgekürztes Rufzeichen", "erst nachdem die Bodenstelle es benutzt hat"]]],
"SERA.8015": ["Sicherheitswichtige Teile von Freigaben und Anweisungen müssen zurückgelesen werden. Immer zurücklesen: Streckenfreigaben; Freigaben und Anweisungen zum Aufrollen, Landen, Starten, Halten vor, Kreuzen, Rollen und Zurückrollen auf einer Piste; Piste in Betrieb, Höhenmessereinstellung (QNH), Transpondercode, neue Frequenz, Höhen-, Kurs- und Geschwindigkeitsanweisungen sowie die Übergangsfläche (auch aus der ATIS).\n\nAndere Freigaben, z. B. bedingte Freigaben und Rollanweisungen, werden zurückgelesen oder so bestätigt, dass klar ist: verstanden und wird befolgt. Der Lotse hört die Rücklesung ab und korrigiert sofort Fehler.", [["Piste", "jede Freigabe auf, über oder vor einer Piste"], ["QNH, Code, Frequenz", "immer zurücklesen"], ["Übergangsfläche", "transition level, auch wenn sie aus der ATIS kommt"]]],
"SERA.14070": ["Eine Sprechprobe (radio check) besteht aus: gerufene Stelle, eigenes Rufzeichen, „RADIO CHECK“ und benutzte Frequenz. Die Antwort nennt das Rufzeichen des Anfragenden, das eigene Rufzeichen und die Verständlichkeit nach einer Skala von 1 bis 5.", [["1", "unreadable – unverständlich"], ["2", "readable now and then – zeitweise verständlich"], ["3", "readable but with difficulty – mit Schwierigkeiten verständlich"], ["4", "readable – verständlich"], ["5", "perfectly readable – einwandfrei verständlich"]]],
"SERA.14075": ["Der Empfang einer Meldung wird vom Luftfahrzeug mit dem eigenen Rufzeichen bestätigt. Macht man beim Senden einen Fehler, sagt man „CORRECTION“, wiederholt die letzte richtige Gruppe und sendet dann die richtige Fassung. Ist es einfacher, alles neu zu senden: „CORRECTION, I SAY AGAIN“.\n\nIst man unsicher, ob man richtig verstanden hat, fragt man nach: ganz („SAY AGAIN“) oder teilweise („SAY AGAIN ALL AFTER …“, „SAY AGAIN ALL BEFORE …“). Bemerkt der Lotse in der Rücklesung einen Fehler, sagt er am Ende „NEGATIVE I SAY AGAIN“ und dann die richtigen Angaben.", [["CORRECTION", "eigener Fehler beim Senden"], ["NEGATIVE I SAY AGAIN", "Lotse korrigiert eine falsche Rücklesung"]]],
"SERA.14065": ["Nach einem Frequenzwechsel enthält der erste Anruf bei einer Flugverkehrsstelle: die gerufene Stelle, das Rufzeichen, die Höhe (mit Durchflug- und freigegebener Höhe, wenn man nicht in der freigegebenen Höhe ist), eine zugewiesene Geschwindigkeit und weitere Angaben, die der Flugsicherungsdienst verlangt. Höhen werden auf die nächsten vollen 100 ft (30 m) angegeben.\n\nDer erste Anruf beim Tower (Flugplatzkontrolle) enthält: gerufene Stelle, Rufzeichen, Position und weitere vorgeschriebene Angaben.", [["100 ft (30 m)", "Höhenangabe auf den nächsten vollen Wert gerundet"], ["Position", "Pflichtangabe im ersten Anruf beim Tower"]]],
"SERA.14015": ["Der Sprechfunk zwischen Luftfahrzeug und Boden wird auf Englisch oder in der Sprache geführt, die die Bodenstelle normalerweise benutzt (z. B. Deutsch oder Französisch). An Bodenstellen für internationale Plätze und Strecken muss Englisch auf Anfrage verfügbar sein. An Flugplätzen mit mehr als 50 000 internationalen IFR-Bewegungen im Jahr muss zwischen Lotse und Luftfahrzeug Englisch gesprochen werden, wenn die Behörde nichts anderes festlegt. Welche Sprachen eine Stelle anbietet, steht im Luftfahrthandbuch (AIP).", [["50 000", "internationale IFR-Bewegungen pro Jahr, ab denen Englisch Pflicht ist"], ["AIP", "dort stehen die angebotenen Sprachen jeder Stelle"]]],
"SERA.14005": ["Funkmeldungen haben eine feste Rangfolge. Ganz oben stehen Notmeldungen (distress) mit dem Signal MAYDAY, dann Dringlichkeitsmeldungen (urgency) mit PAN PAN; Meldungen über Sanitätstransporte beginnen mit PAN PAN MEDICAL. Danach folgen Peilungen, Flugsicherheitsmeldungen, Wettermeldungen und Meldungen zur Flugplanmäßigkeit.", [["MAYDAY", "Notlage – höchster Rang"], ["PAN PAN", "Dringlichkeit – zweiter Rang"], ["PAN PAN MEDICAL", "geschützter Sanitätstransport"]]],
"SERA.14095": ["Notlage (distress): ernste und/oder unmittelbare Gefahr, sofortige Hilfe nötig. Dringlichkeit (urgency): die Sicherheit des Luftfahrzeugs oder einer Person ist betroffen, sofortige Hilfe ist aber nicht nötig.\n\nDie Notmeldung beginnt mit MAYDAY, möglichst dreimal gesprochen. Sie geht auf der gerade benutzten Frequenz raus und enthält, möglichst in dieser Reihenfolge: Name der gerufenen Stelle, Kennung des Luftfahrzeugs, Art der Notlage, Absicht des Piloten, aktuelle Position, Höhe und Kurs. Wenn nötig, kann sie auch auf 121,5 MHz gesendet werden; dazu kann man den Notfallcode am Transponder setzen.\n\nDie Dringlichkeitsmeldung beginnt mit PAN PAN (möglichst dreimal, ausgesprochen wie das französische „panne“) und hat dieselben Teile plus weitere nützliche Angaben, z. B. Restkraftstoff oder Personen an Bord.\n\nNur das Luftfahrzeug in Not oder die Stelle, die den Notverkehr leitet, darf Funkstille verlangen: „STOP TRANSMITTING“ und „MAYDAY“. Wer den Notverkehr hört und nicht helfen kann, sendet nicht und hört weiter mit, bis klar ist, dass geholfen wird. Ist die Notlage vorbei, sendet das Luftfahrzeug eine Meldung, die sie aufhebt. Notverkehr wird langsam und deutlich gesprochen.", [["MAYDAY 3×", "Notmeldung, möglichst dreimal gesprochen"], ["PAN PAN 3×", "Dringlichkeitsmeldung, wie „panne“ gesprochen"], ["121,5 MHz", "Notfrequenz, wenn nötig zusätzlich zur benutzten Frequenz"], ["STOP TRANSMITTING", "Funkstille, nur durch Luftfahrzeug in Not oder leitende Stelle"]]],
"SERA.14080": ["121,5 MHz ist die UKW-Notfrequenz. Bodenfunkstellen hören sie während ihrer Betriebszeit dauernd ab. Luftfahrzeuge müssen sie in bestimmten Fällen dauernd abhören (lange Flüge über Wasser, Gebiete mit Notsender-Pflicht oder mit Gefahr des Abfangens); alle anderen sollen sie mithören, soweit es möglich ist. Während des Fluges hört man die vorgeschriebene Frequenz ab und hört nur aus Sicherheitsgründen auf, ohne die Flugverkehrsstelle zu informieren.", [["121,5 MHz", "UKW-Notfrequenz"], ["soweit möglich", "mithören für alle Flüge (AMC1 SERA.14080)"]]],
"SERA App.1 (1.1.4)": ["Beim Frequenzwechsel sagt der Lotse „CONTACT (Stelle) (Frequenz)“: dann ruft man dort an. „MONITOR (Stelle) (Frequenz)“ heißt: nur zuhören, weil dort gesendet wird (z. B. ATIS); der Pilot antwortet „MONITORING (Frequenz)“. „STAND BY FOR (Stelle) (Frequenz)“: auf der Frequenz warten, die Stelle meldet sich gleich. Der Pilot kann mit „REQUEST CHANGE TO (Frequenz)“ um einen Wechsel bitten; die Antwort ist „FREQUENCY CHANGE APPROVED“. „REMAIN THIS FREQUENCY“: auf der Frequenz bleiben.", [["CONTACT", "auf der neuen Frequenz anrufen"], ["MONITOR", "nur abhören, Antwort MONITORING"], ["REMAIN THIS FREQUENCY", "auf der jetzigen Frequenz bleiben"]]],
"SERA App.1 (1.1.7)": ["Verkehrsinformationen beginnen mit „TRAFFIC …“ oder „NO REPORTED TRAFFIC“. Der Pilot bestätigt mit: „LOOKING OUT“ (ich halte Ausschau), „TRAFFIC IN SIGHT“ (Verkehr in Sicht) oder „NEGATIVE CONTACT“ (nicht in Sicht, ggf. mit Grund).", [["LOOKING OUT", "Ausschau wird gehalten"], ["TRAFFIC IN SIGHT", "Verkehr gesehen"], ["NEGATIVE CONTACT", "Verkehr nicht gesehen"]]],
"SERA App.1 (2.3.7)": ["Transponder-Anweisungen: „SQUAWK (Code)“ = Code einstellen. „SQUAWK IDENT“ = Kennungstaste (IDENT) drücken, damit der Lotse dich auf dem Radar erkennt. „SQUAWK STANDBY“ = Transponder vorübergehend auf Standby. „SQUAWK CHARLIE“ = Höhenübermittlung (Mode C) einschalten. „STOP SQUAWK CHARLIE WRONG INDICATION“ = Höhenübermittlung aus, weil sie falsch ist. „SQUAWK MAYDAY“ = Notfallcode 7700. Bestätigung eines Codes: „SQUAWKING (Code)“.", [["IDENT", "Kennungstaste drücken"], ["STANDBY", "Transponder vorübergehend nicht senden"], ["CHARLIE", "Druckhöhe übermitteln"]]],
"SERA App.1 (1.4.7)": ["Rollfreigabe anfordern: [Luftfahrzeugtyp] [Standort] „REQUEST TAXI“ [Absicht]; bei Flugplan mit Flugregeln und Ziel, z. B. „VFR to (Ziel)“. Der Tower antwortet z. B. „TAXI TO HOLDING POINT (Nummer) RUNWAY (Nummer)“, oft mit „HOLD SHORT OF RUNWAY …“ oder „CROSS RUNWAY …“. Weitere Anweisungen: „TAXI VIA (Rollweg)“, „GIVE WAY TO …“ (Antwort „GIVING WAY TO …“), „VACATE RUNWAY“ (Antwort „RUNWAY VACATED“), „EXPEDITE TAXI“ (Antwort „EXPEDITING“), „TAXI SLOWER“ (Antwort „SLOWING DOWN“). Nach der Landung kann man „REQUEST BACKTRACK“ (Zurückrollen auf der Piste) anfragen.", [["REQUEST TAXI", "Rollfreigabe anfordern"], ["HOLDING POINT", "Rollhalt vor der Piste"], ["BACKTRACK", "auf der Piste zurückrollen"]]],
"SERA App.1 (1.4.8)": ["Halteanweisungen: „HOLD (Richtung) OF …“, „HOLD POSITION“ und „HOLD SHORT OF (Position)“. Diese Anweisungen müssen ausdrücklich bestätigt werden: mit „HOLDING“ bzw. „HOLDING SHORT“. ROGER oder WILCO reichen dafür nicht aus.", [["HOLDING SHORT", "Pflichtantwort auf HOLD SHORT OF"], ["HOLDING", "Pflichtantwort auf HOLD / HOLD POSITION"]]],
"SERA App.1 (1.4.9)": ["Pisten kreuzen: Der Pilot fragt „REQUEST CROSS RUNWAY (Nummer)“, der Tower antwortet „CROSS RUNWAY (Nummer) [REPORT VACATED]“. Wenn verlangt, meldet der Pilot „RUNWAY VACATED“ erst, wenn das ganze Flugzeug hinter dem Rollhalt der Piste ist. Sieht der Tower das Flugzeug nicht (Nacht, schlechte Sicht), soll er immer eine solche Meldung verlangen.", [["RUNWAY VACATED", "ganzes Flugzeug hinter dem Rollhalt"]]],
"SERA App.1 (1.4.10)": ["Vor dem Start fragt der Tower „REPORT WHEN READY“ oder „ARE YOU READY?“; der Pilot antwortet „READY“. „LINE UP AND WAIT“ = auf die Piste rollen und auf die Startfreigabe warten. Eine bedingte Freigabe hat eine Bedingung, z. B. „BEHIND LANDING AIRBUS, LINE UP, BEHIND“. Der Pilot liest sie so zurück: Bedingung, „LINING UP“, Bedingung kurz wiederholen. Der Tower bestätigt mit „CORRECT“ oder korrigiert mit „NEGATIVE I SAY AGAIN“.", [["LINE UP AND WAIT", "auf die Piste, noch keine Startfreigabe"], ["LINING UP", "Rücklesung einer bedingten Freigabe"]]],
"SERA App.1 (1.4.11)": ["Startfreigabe: „RUNWAY (Nummer) CLEARED FOR TAKE-OFF“, eventuell mit „REPORT AIRBORNE“. Wird die Freigabe vor dem Startlauf aufgehoben: „HOLD POSITION, CANCEL TAKE-OFF I SAY AGAIN CANCEL TAKE-OFF“ – der Pilot antwortet „HOLDING“. Hat der Startlauf schon begonnen: „STOP IMMEDIATELY“ – Antwort „STOPPING“. Wird die Freigabe nicht befolgt: „TAKE OFF IMMEDIATELY OR VACATE RUNWAY“.", [["HOLDING", "Antwort auf CANCEL TAKE-OFF"], ["STOPPING", "Antwort auf STOP IMMEDIATELY"]]],
"SERA App.1 (1.4.13)": ["Einflug in die Platzrunde: Der Pilot meldet (Luftfahrzeugtyp) (Position) (Höhe) „FOR LANDING“; gibt es eine ATIS, zusätzlich „INFORMATION (Kennbuchstabe)“. Der Tower antwortet mit „JOIN (Richtung der Platzrunde) (Teil der Platzrunde) RUNWAY (Nummer)“, Wind, eventuell Temperatur, QNH (oder QFE) und Verkehr – oder mit „MAKE STRAIGHT-IN APPROACH …“ für einen Direktanflug. Mit ATIS kann die Antwort kürzer sein (nur Platzrundenteil, Piste, QNH, Verkehr).", [["FOR LANDING", "Absicht in der Einflugmeldung"], ["INFORMATION (Buchstabe)", "zeigt, dass man die aktuelle ATIS gehört hat"], ["JOIN", "Einfluganweisung des Towers"]]],
"SERA App.1 (1.4.14)": ["In der Platzrunde meldet der Pilot seine Position, z. B. „DOWNWIND“ (Gegenanflug) oder „FINAL“ (Endanflug). Der Tower kann die Reihenfolge festlegen: „NUMBER (Zahl) FOLLOW (Typ und Position)“, Verkehr durchgeben („TRAFFIC …“) oder eine Meldung verlangen („REPORT (Position)“).", [["DOWNWIND", "Gegenanflug"], ["FINAL", "Endanflug"], ["NUMBER … FOLLOW", "Landereihenfolge, hinter dem genannten Flugzeug"]]],
"SERA App.1 (1.4.15)": ["Anweisungen zum Anflug: „MAKE SHORT APPROACH“ (kurz anfliegen), „MAKE LONG APPROACH“ oder „EXTEND DOWNWIND“ (Gegenanflug verlängern), „REPORT BASE / FINAL / LONG FINAL“ und „CONTINUE APPROACH“ (Anflug fortsetzen, eventuell mit „PREPARE FOR POSSIBLE GO-AROUND“).\n\n„LONG FINAL“ meldet man, wenn man mehr als 7 km (4 NM) vor dem Aufsetzpunkt in den Endanflug eindreht, oder bei einem Direktanflug 15 km (8 NM) vor dem Aufsetzpunkt. In beiden Fällen meldet man „FINAL“ bei 7 km (4 NM).", [["7 km (4 NM)", "Grenze LONG FINAL / Meldepunkt FINAL"], ["15 km (8 NM)", "Direktanflug: Meldung LONG FINAL"]]],
"SERA App.1 (1.4.16)": ["Landefreigabe: „RUNWAY (Nummer) CLEARED TO LAND“. Für Übungen: „CLEARED TOUCH AND GO“ (aufsetzen und durchstarten) oder „MAKE FULL STOP“ (bis zum Stillstand landen). Der Pilot kann „REQUEST LOW APPROACH“ (tiefer Anflug ohne Landung) oder „REQUEST LOW PASS“ (Vorbeiflug am Tower, z. B. zum Prüfen des Fahrwerks) anfragen.", [["CLEARED TOUCH AND GO", "aufsetzen und ohne Halt wieder starten"], ["MAKE FULL STOP", "Landung bis zum Stillstand"]]],
"SERA App.1 (1.4.17)": ["Muss der Tower ein Flugzeug verzögern, sagt er: „CIRCLE THE AERODROME“ (Platz umkreisen), „ORBIT RIGHT (oder LEFT) [FROM PRESENT POSITION]“ (Vollkreis an der jetzigen Position) oder „MAKE ANOTHER CIRCUIT“ (noch eine Platzrunde).", [["ORBIT", "Vollkreis (360°)"], ["MAKE ANOTHER CIRCUIT", "eine weitere Platzrunde fliegen"]]],
"SERA App.1 (1.4.18)": ["Fehlanflug: Der Tower sagt „GO AROUND“, der Pilot antwortet „GOING AROUND“. Auch wenn der Pilot selbst durchstartet, meldet er „GOING AROUND“.", [["GO AROUND", "Anweisung des Towers zum Durchstarten"], ["GOING AROUND", "Meldung des Piloten"]]],
"SERA App.1 (1.4.19)": ["Der Tower kann warnen: „CAUTION WAKE TURBULENCE [FROM ARRIVING/DEPARTING (Typ)]“ (Wirbelschleppen), „CAUTION JET BLAST“ (Abgasstrahl von Jets am Vorfeld oder Rollweg) und „CAUTION SLIPSTREAM“ (Propellerstrahl). Er kann auch über das Fahrwerk informieren („LANDING GEAR APPEARS DOWN“) oder über die Piste („RUNWAY (Nummer) OCCUPIED“).", [["WAKE TURBULENCE", "Wirbelschleppen hinter anderen Luftfahrzeugen"], ["JET BLAST", "Abgasstrahl von Strahltriebwerken"], ["SLIPSTREAM", "Propellerstrahl"]]],
"SERA App.1 (1.4.20)": ["Nach der Landung: „CONTACT GROUND (Frequenz)“ oder „WHEN VACATED CONTACT GROUND (Frequenz)“, „EXPEDITE VACATING“ (Piste schnell verlassen), „YOUR STAND (Nummer)“ oder „TAKE (oder TURN) FIRST (oder SECOND, CONVENIENT) LEFT (oder RIGHT) AND CONTACT GROUND“.", [["WHEN VACATED", "erst nach Verlassen der Piste auf die Rollfrequenz wechseln"], ["EXPEDITE VACATING", "Piste zügig verlassen"]]],
"SERA App.1 (1.1.8)": ["Wetterangaben im Funk: „[SURFACE] WIND (Richtung) DEGREES (Stärke) (Einheit)“, „VISIBILITY …“, „RVR …“, „PRESENT WEATHER …“, „CLOUD …“, „TEMPERATURE [MINUS] …“, „QNH …“. CAVOK wird „CAV-O-KAY“ gesprochen.", [["CAV-O-KAY", "Aussprache von CAVOK"]]],
"SERA App.1 (2.1.8)": ["Radar-Verkehrsinformation: „TRAFFIC (Zahl) O'CLOCK (Entfernung) (Flugrichtung)“, dazu z. B. UNKNOWN, SLOW MOVING, FAST MOVING, CLOSING (nähert sich), OPPOSITE (oder SAME) DIRECTION, OVERTAKING, CROSSING LEFT TO RIGHT, wenn bekannt Typ und Höhe. Der Pilot kann „REQUEST VECTORS“ (Ausweichkurs) anfragen.", [["O'CLOCK", "Richtung nach der Uhr, 12 Uhr = geradeaus"], ["CLOSING", "der Verkehr nähert sich"]]],
"SERA App.1 (2.1.9)": ["Vermutet der Lotse einen Funkausfall, kann er sagen: „IF YOU READ (Manöver)“ oder „IF YOU READ SQUAWK (Code) / IDENT“. Sieht er die Reaktion auf dem Radar, bestätigt er z. B. „IDENT OBSERVED. POSITION …“. So kann ein Flugzeug, dessen Empfänger noch geht, weiter geführt werden. Weitere Sätze: „REPLY NOT RECEIVED“, „IF NO TRANSMISSIONS RECEIVED FOR (Zahl) MINUTES …“.", [["IF YOU READ", "Test, ob der Empfänger des Flugzeugs noch geht"]]],
"SERA App.1 (2.3.9)": ["„SQUAWK MAYDAY [CODE SEVEN-SEVEN-ZERO-ZERO]“ heißt: Notfallcode 7700 am Transponder einstellen.", [["7700", "Transpondercode für Notfall"]]],
"FCL.020": ["Ein Flugschüler darf nur allein fliegen, wenn ein Fluglehrer es erlaubt und beaufsichtigt und wenn er vorher die Kompetenz erworben hat, das Flugzeug beim geplanten Alleinflug sicher zu führen. Vor dem ersten Alleinflug muss er mindestens 16 Jahre alt sein.", [["16 Jahre", "Mindestalter für den ersten Alleinflug"]]],
"FCL.200": ["Wer eine PPL (Privatpilotenlizenz) beantragt, muss mindestens 17 Jahre alt sein. Das gilt auch für die Tragschrauber-Lizenz GPL.", [["17 Jahre", "Mindestalter für die PPL"]]],
"FCL.210.A": ["Für die PPL(A) braucht man mindestens 45 Stunden Flugausbildung in Flugzeugen oder Reisemotorseglern (TMG); davon dürfen 5 Stunden im Simulator (FSTD) sein. Darin müssen enthalten sein: 25 Stunden mit Lehrer (dual) und 10 Stunden Alleinflug unter Aufsicht. Von den 10 Stunden müssen 5 Stunden Überland allein sein, mit mindestens einem Überlandflug von mindestens 270 km (150 NM), bei dem man an zwei anderen Flugplätzen als dem Startplatz bis zum Stillstand landet.\n\nInhaber einer LAPL(A) mit mindestens 45 Stunden Gesamtflugzeit brauchen nur 40 Stunden Ausbildung und 21 Stunden mit Lehrer. Piloten anderer Luftfahrzeugarten (außer Ballon) bekommen 10 % ihrer PIC-Zeit angerechnet, höchstens 10 Stunden – aber nicht für den Alleinflug-Teil.", [["45 h", "Mindestausbildung PPL(A)"], ["5 h", "davon höchstens im Simulator (FSTD)"], ["25 h", "mit Lehrer (dual)"], ["10 h", "Alleinflug unter Aufsicht"], ["5 h", "davon Überland allein"], ["270 km (150 NM)", "Mindestlänge des großen Alleinflugs mit 2 Zwischenlandungen"], ["10 % / max. 10 h", "Anrechnung aus anderer Luftfahrzeugart"]]],
"FCL.205.A": ["Mit der PPL(A) darf man ohne Bezahlung (remuneration) als verantwortlicher Pilot (PIC) oder Copilot Flugzeuge oder Reisemotorsegler im nichtgewerblichen Betrieb fliegen. Dazu hat man alle Rechte der LAPL(A). Ausnahme: Mit Lehrer- oder Prüferberechtigung darf man für Ausbildung und Prüfungen zur LAPL(A)/PPL(A) und zugehörige Berechtigungen bezahlt werden.", [["ohne Bezahlung", "Grundregel für PPL-Rechte"], ["Lehrer/Prüfer", "Ausnahme: Bezahlung für Ausbildung und Prüfungen erlaubt"]]],
"FCL.025": ["Theorieprüfung: Ein Prüfungsfach gilt als bestanden, wenn man mindestens 75 % der Punkte erreicht; es gibt keine Minuspunkte. Alle Fächer müssen innerhalb von 18 Monaten bestanden sein, gerechnet ab dem Ende des Monats, in dem man zum ersten Mal angetreten ist. Für LAPL und PPL gilt: Wer ein Fach in 4 Versuchen nicht schafft oder die 18 Monate überschreitet, muss alle Fächer neu schreiben (vorher zusätzliche Ausbildung).\n\nDie Empfehlung der Flugschule (DTO/ATO) zur Prüfung gilt 12 Monate. Eine bestandene Theorieprüfung bleibt für die Erteilung der LAPL oder PPL 24 Monate gültig. Ein Prüfungszeitraum (sitting) dauert höchstens 10 aufeinanderfolgende Tage, mit nur einem Versuch pro Fach.", [["75 %", "Bestehensgrenze je Prüfungsfach"], ["18 Monate", "Zeit, um alle Fächer zu bestehen"], ["4 Versuche", "pro Fach (LAPL/PPL)"], ["12 Monate", "Gültigkeit der Empfehlung der Flugschule"], ["24 Monate", "Gültigkeit der bestandenen Theorie für die PPL-Erteilung"], ["10 Tage", "höchste Länge eines Prüfungszeitraums (GM1 FCL.025)"]]],
"FCL.215": ["Die PPL-Theorieprüfung umfasst gemeinsame Fächer für alle Luftfahrzeugarten: Luftrecht (Air law), Menschliches Leistungsvermögen (Human performance), Meteorologie, Kommunikation (Communications) und Navigation. Dazu kommen Fächer je Luftfahrzeugart: Grundlagen des Fliegens (Principles of flight), Betriebliche Verfahren (Operational procedures), Flugleistung und Flugplanung (Flight performance and planning) und Allgemeine Luftfahrzeugkunde (Aircraft general knowledge). Zusammen sind das 9 Fächer.", [["Air law, Human performance, Meteorology, Communications, Navigation", "gemeinsame Fächer für alle Luftfahrzeugarten"], ["Principles of flight, Operational procedures, Flight performance and planning, Aircraft general knowledge", "Fächer je Luftfahrzeugart"]]],
"FCL.045": ["Wer die Rechte seiner Lizenz ausübt, muss immer eine gültige Lizenz, ein gültiges Medical und einen Lichtbildausweis dabeihaben. Das Flugbuch muss man einer Behörde auf Verlangen ohne Verzögerung zeigen. Flugschüler müssen bei jedem Alleinflug über Land den Nachweis der Alleinflug-Erlaubnis des Lehrers mitführen. Für Flüge außerhalb der EU in einem Flugzeug aus einem anderen EU-Staat braucht man zusätzlich den aktuellen ICAO-Anhang zur automatischen Anerkennung der Lizenz.", [["Lizenz + Medical + Ausweis", "immer mitführen"], ["Alleinflug-Erlaubnis", "Flugschüler auf Überlandflügen"]]],
"FCL.050": ["Jeder Pilot muss ein verlässliches Flugbuch über alle Flüge führen. Es enthält u. a. Name, Datum, Start- und Landeort mit Zeit, Muster und Kennzeichen, Gesamtflugzeit, PIC- und Lehrerzeit, Nacht- und IFR-Zeit, Landungen bei Tag und Nacht. Alle Zeiten werden in UTC eingetragen.\n\nBei Flugzeugen zählt die Flugzeit vom ersten Rollen zum Start bis zum endgültigen Stillstand am Ende des Fluges. Mehrere Flüge am selben Tag vom selben Ort dürfen in einer Zeile stehen, wenn zwischen den Flügen nicht mehr als 30 Minuten liegen. Einträge so bald wie möglich nach dem Flug, auf Papier mit Tinte. Alleinflugzeit als Schüler gilt als PIC-Zeit, wenn der Lehrer sie gegenzeichnet.", [["UTC", "Zeitangaben im Flugbuch"], ["30 min", "größte Pause, um mehrere Flüge in einer Zeile zu erfassen"], ["erstes Rollen bis Stillstand", "Flugzeit bei Flugzeugen"]]],
"FCL.060": ["Wer Passagiere mitnehmen will, braucht als PIC oder Copilot in den letzten 90 Tagen mindestens 3 Starts, Anflüge und Landungen als steuernder Pilot auf derselben Klasse oder demselben Muster (oder im passenden Vollsimulator). Für Passagierflüge bei Nacht als PIC zusätzlich mindestens 1 Start, Anflug und Landung bei Nacht in den letzten 90 Tagen – oder eine Instrumentenflugberechtigung (IR).\n\nFliegt man die nötigen Landungen mit einem Lehrer oder Prüfer, zählt dieser nicht als Passagier; es sollen aber keine Passagiere an Bord sein.", [["90 Tage", "Zeitraum für die Landungen"], ["3", "Starts, Anflüge und Landungen für Passagierflüge"], ["1 bei Nacht", "zusätzlich für Passagierflüge bei Nacht (ohne IR)"]]],
"FCL.740": ["Klassen- und Musterberechtigungen gelten 1 Jahr, einmotorige Kolbenflugzeuge für einen Piloten (SEP) aber 2 Jahre. Wer die Verlängerung früher erledigt, bekommt die neue Gültigkeit ab dem Datum der Prüfung.\n\nIst die Berechtigung abgelaufen (Erneuerung, renewal): Erst eine Einschätzung, ob Auffrischungsschulung nötig ist – bei SEP oder TMG an einer DTO oder ATO; ist sie höchstens 3 Jahre abgelaufen, auch bei einem Lehrer. Dann, falls nötig, die Auffrischung, und danach eine Befähigungsüberprüfung (proficiency check).", [["2 Jahre", "Gültigkeit SEP- und TMG-Klassenberechtigung"], ["1 Jahr", "andere Klassen- und Musterberechtigungen"], ["3 Jahre", "bis dahin darf auch ein Lehrer die Einschätzung bei SEP/TMG machen"]]],
"FCL.740.A": ["Verlängerung (revalidation) der SEP-Klassenberechtigung, zwei Wege: 1. Befähigungsüberprüfung mit einem Prüfer in den 3 Monaten vor Ablauf. 2. Flugerfahrung in den 12 Monaten vor Ablauf: 12 Stunden auf der Klasse, davon 6 Stunden als PIC, 12 Starts und 12 Landungen und mindestens 1 Stunde Übungsflug mit einem Fluglehrer (FI oder CRI). Der Übungsflug entfällt, wenn man in dieser Zeit eine Befähigungsüberprüfung, praktische Prüfung oder Kompetenzbeurteilung bestanden hat.\n\nWer SEP-Land und TMG hat, kann die Anforderungen auf beiden Klassen gemischt erfüllen und verlängert damit beide.", [["3 Monate", "Zeitfenster für die Befähigungsüberprüfung vor Ablauf"], ["12 Monate", "Zeitraum für die Flugerfahrung vor Ablauf"], ["12 h", "Flugzeit auf der Klasse"], ["6 h", "davon als PIC"], ["12 / 12", "Starts und Landungen"], ["1 h", "Übungsflug mit Lehrer"]]],
"FCL.810": ["Für Sichtflug bei Nacht mit LAPL oder PPL (Flugzeug, TMG) braucht man die Nachtflugberechtigung. Die Ausbildung an einer DTO oder ATO muss innerhalb von 6 Monaten abgeschlossen sein und umfasst Theorie und mindestens 5 Stunden Flug bei Nacht. Davon mindestens 3 Stunden mit Lehrer, darin mindestens 1 Stunde Überlandnavigation mit mindestens einem Überlandflug von mindestens 50 km (27 NM), sowie 5 Starts und 5 Landungen bis zum Stillstand allein.", [["6 Monate", "Zeitraum für den Lehrgang"], ["5 h", "Flugzeit bei Nacht"], ["3 h", "davon mit Lehrer"], ["1 h", "Überlandnavigation"], ["50 km (27 NM)", "Mindestlänge des Überlandflugs mit Lehrer"], ["5 / 5", "Starts und Landungen allein"]]],
"FCL.800": ["Kunstflug mit Flugzeug oder TMG darf man nur mit Kunstflugberechtigung. Dafür braucht man nach der Lizenzerteilung mindestens 30 Stunden als PIC und eine Ausbildung an einer DTO oder ATO mit Theorie und mindestens 5 Stunden Kunstflugausbildung.", [["30 h", "PIC-Zeit nach Lizenzerteilung"], ["5 h", "Kunstflugausbildung"]]],
"FCL.815": ["Die Gebirgsflugberechtigung erlaubt Starts und Landungen auf Flächen, für die das vorgeschrieben ist – auf Rädern oder Kufen. Die Ausbildung dauert höchstens 24 Monate; die Prüfung umfasst 6 Landungen auf mindestens 2 anderen solchen Flächen. Um die Rechte zu nutzen, braucht man in den letzten 2 Jahren mindestens 6 Landungen auf solchen Flächen oder eine Befähigungsüberprüfung.", [["24 Monate", "Zeitraum für die Ausbildung"], ["2 Jahre", "Zeitraum für die Erfahrung"], ["6", "Landungen auf Gebirgslandeplätzen"]]],
"FCL.055": ["Wer funken muss, braucht einen Sprachvermerk in der Lizenz für Englisch oder die benutzte Funksprache. Er nennt Sprache, Stufe und Gültigkeit. Mindestens nötig ist Stufe 4 (operational). Ohne Stufe 6 (expert) muss neu geprüft werden: bei Stufe 4 alle 4 Jahre, bei Stufe 5 (extended) alle 6 Jahre. Stufe 6 gilt unbegrenzt.", [["Level 4", "Mindeststufe, alle 4 Jahre neu prüfen"], ["Level 5", "alle 6 Jahre neu prüfen"], ["Level 6", "ohne erneute Prüfung"]]],
"FCL.700": ["Man darf ein Luftfahrzeug nur mit gültiger und passender Klassen- oder Musterberechtigung fliegen. Ausnahmen: mit LAPL oder GPL, bei einer praktischen Prüfung oder Befähigungsüberprüfung zur Erneuerung der Berechtigung, während einer Flugausbildung oder mit einer Testflugberechtigung.", [["Ausbildung", "Ausnahme: Flug mit Lehrer ohne gültige Klassenberechtigung"]]],
"MED.A.030": ["Ein Flugschüler darf nur allein fliegen, wenn er das Medical hat, das für die angestrebte Lizenz nötig ist. Für die Rechte der PPL braucht man mindestens ein gültiges Medical der Klasse 2, für LAPL mindestens ein LAPL-Medical, für Berufspiloten Klasse 1. Mit Nachtflugberechtigung muss man farbsicher sein (Farben der Luftfahrt sicher erkennen). Man darf nie mehr als ein Medical gleichzeitig haben.", [["Klasse 2", "Mindestanforderung für PPL"], ["farbsicher", "zusätzlich mit Nachtflugberechtigung"], ["1", "höchstens ein Medical gleichzeitig"]]],
"MED.A.045": ["Ein Medical der Klasse 2 gilt 60 Monate, bis man 40 wird; wurde es vor dem 40. Geburtstag ausgestellt, endet es spätestens mit 42. Zwischen 40 und 50 gilt es 24 Monate; vor dem 50. ausgestellt, endet es spätestens mit 51. Über 50 gilt es 12 Monate. Ein LAPL-Medical gilt bis 40 ebenfalls 60 Monate (spätestens bis 42), danach 24 Monate. Klasse 1 gilt 12 Monate (ab 60 Jahren 6 Monate).\n\nDie Untersuchung zur Verlängerung darf bis zu 45 Tage vor Ablauf stattfinden; dann zählt die neue Gültigkeit ab dem alten Ablaufdatum, man verliert also nichts. Ist das Medical schon abgelaufen, braucht man eine Erneuerung; nach mehr als 5 Jahren gelten die Anforderungen wie bei der Erstuntersuchung.", [["60 Monate", "Klasse 2 bis 40 Jahre"], ["42 Jahre", "spätestes Ende eines vor 40 ausgestellten Medicals"], ["24 Monate", "Klasse 2 von 40 bis 50 Jahren"], ["51 Jahre", "spätestes Ende eines vor 50 ausgestellten Medicals"], ["12 Monate", "Klasse 2 über 50 Jahre"], ["45 Tage", "frühestens vor Ablauf zur Verlängerung"], ["5 Jahre", "länger abgelaufen: Anforderungen wie Erstuntersuchung"]]],
"MED.A.040": ["Ein Medical wird nur ausgestellt, wenn alle Untersuchungen gemacht sind und man tauglich ist. Klasse 1 stellt erstmals nur ein flugmedizinisches Zentrum (AeMC) aus. Klasse 2 stellt ein AeMC oder ein Fliegerarzt (AME) aus und verlängert sie auch. Das LAPL-Medical stellt ein AeMC oder AME aus, wenn das nationale Recht es erlaubt auch der Hausarzt (GMP).", [["AeMC", "flugmedizinisches Zentrum"], ["AME", "Fliegerarzt"], ["GMP", "Hausarzt, nur für LAPL und wenn national erlaubt"]]],
"MED.A.020": ["Man darf seine Lizenz nicht nutzen (Schüler: nicht allein fliegen), wenn man weiß, dass die eigene Fitness so nachgelassen hat, dass man nicht sicher fliegen kann, oder wenn man Medikamente nimmt oder behandelt wird und das sicheres Fliegen stören kann.\n\nZusätzlich muss man ohne Verzögerung und vor dem nächsten Flug einen Fliegerarzt (AME) oder ein AeMC fragen, wenn man: operiert wurde oder einen invasiven Eingriff hatte, regelmäßig ein Medikament nimmt, eine erhebliche Verletzung oder Krankheit hatte, schwanger ist, ins Krankenhaus aufgenommen wurde oder zum ersten Mal eine Brille oder Kontaktlinsen braucht. Der Arzt entscheidet, ob man wieder fliegen darf.", [["7 Fälle", "OP, Medikamente, Verletzung, Krankheit, Schwangerschaft, Krankenhaus, erste Brille"], ["AME oder AeMC", "entscheidet bei Klasse 2 über die Wiederaufnahme"]]],
"MED.A.046": ["Die Behörde kann ein Medical aussetzen oder widerrufen. Bei Aussetzung gibt man es auf Verlangen der Behörde zurück, bei Widerruf sofort.", [["sofort", "Rückgabe nach Widerruf"], ["auf Verlangen", "Rückgabe nach Aussetzung"]]]
};
