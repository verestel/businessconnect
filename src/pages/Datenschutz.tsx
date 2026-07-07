const Datenschutz = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-12 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Datenschutzerklärung</h1>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">1. Verantwortlicher</h2>
        <p className="text-gray-600 leading-relaxed">
          [Vor- und Nachname]
          <br />
          [Straße und Hausnummer], [PLZ und Ort]
          <br />
          E-Mail: [E-Mail-Adresse]
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">2. Allgemeines</h2>
        <p className="text-gray-600 leading-relaxed">
          Diese Website verzichtet auf Tracking, Analyse-Tools und Werbe-Cookies. Es werden
          keine personenbezogenen Daten an Dritte weitergegeben. Beim Aufruf der Website
          verarbeitet der Hosting-Anbieter technisch notwendige Daten (z.&nbsp;B. IP-Adresse,
          Zeitpunkt des Zugriffs) in sogenannten Server-Logfiles, um die Website ausliefern zu
          können (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">3. Kartendienst OpenStreetMap</h2>
        <p className="text-gray-600 leading-relaxed">
          Für die Kartenansicht nutzen wir Kartenmaterial von OpenStreetMap (OpenStreetMap
          Foundation, St John's Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes
          Königreich). Die Karte wird <strong>erst geladen, wenn du ihr aktiv zustimmst</strong>{' '}
          („Karte laden"). Erst dann wird eine Verbindung zu den Servern von OpenStreetMap
          aufgebaut und deine IP-Adresse dorthin übertragen (Rechtsgrundlage: Art. 6 Abs. 1
          lit. a DSGVO – Einwilligung). Deine Entscheidung wird lokal in deinem Browser
          gespeichert (localStorage) und kann dort jederzeit gelöscht werden. Weitere
          Informationen:{' '}
          <a
            href="https://osmfoundation.org/wiki/Privacy_Policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Datenschutzerklärung der OSM Foundation
          </a>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">4. Cookies und lokale Speicherung</h2>
        <p className="text-gray-600 leading-relaxed">
          Diese Website setzt keine Cookies. Lediglich deine Einwilligung zum Laden der Karte
          wird im localStorage deines Browsers gespeichert. Diese Information verlässt dein
          Gerät nicht.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">5. Deine Rechte</h2>
        <p className="text-gray-600 leading-relaxed">
          Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der
          Verarbeitung deiner personenbezogenen Daten sowie ein Beschwerderecht bei einer
          Datenschutz-Aufsichtsbehörde. Wende dich dazu an die oben genannte Kontaktadresse.
        </p>
      </section>

      <p className="text-sm text-gray-400">
        Hinweis: Die Platzhalter in eckigen Klammern müssen vor der Veröffentlichung durch
        echte Angaben ersetzt werden. Diese Vorlage ersetzt keine Rechtsberatung.
      </p>
    </div>
  );
};

export default Datenschutz;
