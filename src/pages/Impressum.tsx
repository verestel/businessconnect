const Impressum = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-12 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Impressum</h1>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">Angaben gemäß § 5 DDG</h2>
        <p className="text-gray-600 leading-relaxed">
          [Vor- und Nachname]
          <br />
          [Straße und Hausnummer]
          <br />
          [PLZ und Ort]
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">Kontakt</h2>
        <p className="text-gray-600 leading-relaxed">
          E-Mail: [E-Mail-Adresse]
          <br />
          Telefon: [Telefonnummer]
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">Verantwortlich für den Inhalt</h2>
        <p className="text-gray-600 leading-relaxed">
          [Vor- und Nachname], Anschrift wie oben
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-gray-800">Haftungshinweis</h2>
        <p className="text-gray-600 leading-relaxed">
          Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die
          Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich
          deren Betreiber verantwortlich. Die auf dieser Website dargestellten
          Unternehmensprofile dienen derzeit der Demonstration.
        </p>
      </section>

      <p className="text-sm text-gray-400">
        Hinweis: Die Platzhalter in eckigen Klammern müssen vor der Veröffentlichung durch
        echte Angaben ersetzt werden.
      </p>
    </div>
  );
};

export default Impressum;
