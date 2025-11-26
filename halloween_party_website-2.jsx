import React from "react";

export default function HalloweenParty() {
  return (
    <div className="min-h-screen bg-black text-orange-200 font-serif p-8 bg-[url('https://images.unsplash.com/photo-1504274066651-8d31a536b11a?q=80&w=1600')] bg-cover bg-center bg-fixed backdrop-blur-sm">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-orange-500 tracking-wider drop-shadow-lg">
          🎃 Halloween Night 🎃
        </h1>
        <p className="mt-3 text-lg">Een nacht vol chaos, harde muziek en pure Halloween energy.</p>
      </header>

      <main className="max-w-2xl mx-auto space-y-10">
        <section className="bg-gray-900/70 border border-orange-600 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-bold text-orange-400 mb-3">📅 Datum</h2>
          <p>We gaan los op <strong>28 november</strong>. Geen excuus om dit te skippen.</p>
        </section>

        <section className="bg-gray-900/70 border border-orange-600 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-bold text-orange-400 mb-3">💵 Entree</h2>
          <p>Damage bij de deur: <strong>€7,50</strong>.</p>
          <a
            href="https://www.ing.nl/payreq/m/?trxid=6eYWcuHrK0CUKad7ro9D9VwvfgWV8iVD"
            className="block mt-3 underline text-orange-300 hover:text-orange-400"
          >
            Betaal je ticket via deze Tikkie-link
          </a>
        </section>

        <section className="bg-gray-900/70 border border-orange-600 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-bold text-orange-400 mb-3">🎧 Line-up</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>Pepijn & Ferris trappen af met een vuile mixset.</li>
            <li>DJ Derk blaast later de tent omver met harde EDM en festival vibes.</li>
          </ul>
        </section>

        <section className="bg-gray-900/70 border border-orange-600 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-bold text-orange-400 mb-3">📍 Locatie</h2>
          <p>Adres: <strong>Merellaan 26</strong></p>
        </section>

        <section className="bg-gray-900/70 border border-orange-600 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-bold text-orange-400 mb-3">👻 Dresscode</h2>
          <p>
            Kom opdagen als je duisterste zelf. Hoe enger, hoe beter — maak het filmwaardig.
            Verwacht een duistere, creepy sfeer. Maak het ziek.
          </p>
        </section>
              <section className="bg-gray-900/70 border border-red-700 p-6 rounded-xl shadow-xl mt-10">
          <h2 className="text-2xl font-bold text-red-500 mb-3">🔪 Horror‑films sfeer</h2>
          <p>
            Verwacht een nacht die voelt alsof je vastzit in een <strong>full-on horrorfilm</strong>. Denk aan vibe-level: <em>The Nun</em>, <em>The Conjuring</em>, <em>Hereditary</em>, <em>IT</em>, <em>Sinister</em>. Donkere hoeken, creepy geluiden en dat gevoel dat er iemand achter je staat.
          <p className="mt-3">
            Kleed je alsof je zo uit een filmset komt: killer clowns, demonen, slasher‑figuren, bezeten karakters, zombie‑infecties — hoe enger, hoe beter.
          </p>
        </section>

      </main>

      <footer className="text-center mt-16 text-sm text-orange-300">
        © {new Date().getFullYear()} Halloween Night
      </footer>
    </div>
  );
}
