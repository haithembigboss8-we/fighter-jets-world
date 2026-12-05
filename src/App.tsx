
import { useMemo, useState } from "react";
import "./App.css";

type Aircraft = {
  name: string;
  country: string;
  era: string;
  category: string;
  status: string;
  description: string;
};

const aircraft: Aircraft[] = [
  { name: "Spitfire", country: "Royaume-Uni", era: "Historique", category: "Chasseur", status: "Historique", description: "Icône de l'aviation de la Seconde Guerre mondiale." },
  { name: "P-51 Mustang", country: "États-Unis", era: "Historique", category: "Chasseur", status: "Historique", description: "Un célèbre chasseur américain à hélice." },
  { name: "Bf 109", country: "Allemagne", era: "Historique", category: "Chasseur", status: "Historique", description: "Un des chasseurs emblématiques de son époque." },
  { name: "Yak-3", country: "URSS", era: "Historique", category: "Chasseur", status: "Historique", description: "Chasseur soviétique de la Seconde Guerre mondiale." },
  { name: "F-86 Sabre", country: "États-Unis", era: "Guerre froide", category: "Chasseur", status: "Historique", description: "Un des premiers grands chasseurs à réaction." },
  { name: "MiG-15", country: "URSS", era: "Guerre froide", category: "Chasseur", status: "Historique", description: "Un chasseur à réaction de première génération." },
  { name: "MiG-21", country: "URSS", era: "Guerre froide", category: "Chasseur", status: "Historique", description: "Un avion supersonique produit en très grand nombre." },
  { name: "F-4 Phantom II", country: "États-Unis", era: "Guerre froide", category: "Multirôle", status: "Historique", description: "Un avion emblématique de la guerre froide." },
  { name: "Mirage III", country: "France", era: "Guerre froide", category: "Chasseur", status: "Historique", description: "Un célèbre chasseur français à aile delta." },
  { name: "MiG-25 Foxbat", country: "URSS", era: "Guerre froide", category: "Intercepteur", status: "Historique", description: "Un intercepteur conçu pour les hautes performances." },
  { name: "F-14 Tomcat", country: "États-Unis", era: "Guerre froide", category: "Embarqué", status: "Retiré", description: "Un chasseur embarqué à ailes à géométrie variable." },
  { name: "Mirage 2000", country: "France", era: "Moderne", category: "Multirôle", status: "En service", description: "Un chasseur français à aile delta." },
  { name: "F-16 Fighting Falcon", country: "États-Unis", era: "Moderne", category: "Multirôle", status: "En service", description: "Un chasseur multirôle très répandu." },
  { name: "F-15 Eagle", country: "États-Unis", era: "Moderne", category: "Chasseur", status: "En service", description: "Un chasseur de supériorité aérienne." },
  { name: "F/A-18 Super Hornet", country: "États-Unis", era: "Moderne", category: "Embarqué", status: "En service", description: "Un avion embarqué multirôle." },
  { name: "Eurofighter Typhoon", country: "Europe", era: "Moderne", category: "Multirôle", status: "En service", description: "Un programme de chasse européen." },
  { name: "Dassault Rafale", country: "France", era: "Moderne", category: "Multirôle", status: "En service", description: "Un avion français polyvalent." },
  { name: "JAS 39 Gripen", country: "Suède", era: "Moderne", category: "Multirôle", status: "En service", description: "Un chasseur conçu par Saab." },
  { name: "MiG-29 Fulcrum", country: "Russie / URSS", era: "Moderne", category: "Chasseur", status: "En service", description: "Un chasseur développé à l'époque soviétique." },
  { name: "Su-27 Flanker", country: "Russie / URSS", era: "Moderne", category: "Chasseur", status: "En service", description: "Une grande famille de chasseurs." },
  { name: "Su-30", country: "Russie", era: "Moderne", category: "Multirôle", status: "En service", description: "Un chasseur multirôle de la famille Flanker." },
  { name: "Su-35", country: "Russie", era: "Moderne", category: "Chasseur", status: "En service", description: "Une évolution avancée de la famille Su-27." },
  { name: "F-22 Raptor", country: "États-Unis", era: "Nouvelle génération", category: "Furtif", status: "En service", description: "Un chasseur furtif de cinquième génération." },
  { name: "F-35 Lightning II", country: "États-Unis", era: "Nouvelle génération", category: "Furtif", status: "En service", description: "Une famille d'avions furtifs multirôles." },
  { name: "Su-57 Felon", country: "Russie", era: "Nouvelle génération", category: "Furtif", status: "En service", description: "Un programme russe de chasseur de cinquième génération." },
  { name: "Chengdu J-20", country: "Chine", era: "Nouvelle génération", category: "Furtif", status: "En service", description: "Un chasseur furtif chinois." },
  { name: "Shenyang FC-31", country: "Chine", era: "Nouvelle génération", category: "Furtif", status: "En développement", description: "Un programme chinois de chasseur furtif." },
  { name: "HAL AMCA", country: "Inde", era: "Futuriste", category: "Furtif", status: "En développement", description: "Un programme indien de chasseur de nouvelle génération." },
  { name: "GCAP", country: "Royaume-Uni / Italie / Japon", era: "Futuriste", category: "Projet", status: "En développement", description: "Un programme international de chasseur futur." },
  { name: "FCAS / SCAF", country: "France / Allemagne / Espagne", era: "Futuriste", category: "Projet", status: "En développement", description: "Un programme européen de système aérien futur." },
  { name: "F-47", country: "États-Unis", era: "Futuriste", category: "Projet", status: "En développement", description: "Un programme américain de nouvelle génération." },
  { name: "Tempest", country: "Royaume-Uni", era: "Futuriste", category: "Projet", status: "Programme intégré au GCAP", description: "Le concept britannique à l'origine du programme GCAP." },
  { name: "B-2 Spirit", country: "États-Unis", era: "Moderne", category: "Bombardier", status: "En service", description: "Un bombardier furtif, pas un chasseur." },
  { name: "F-117 Nighthawk", country: "États-Unis", era: "Moderne", category: "Attaque", status: "Retiré", description: "Un avion d'attaque furtif historique." }
];

const eras = ["Tous", "Historique", "Guerre froide", "Moderne", "Nouvelle génération", "Futuriste"];

export default function App() {
  const [search, setSearch] = useState("");
  const [era, setEra] = useState("Tous");
  const [selected, setSelected] = useState("F-22 Raptor");
  const [mode, setMode] = useState("Vol libre");

  const filtered = useMemo(() => aircraft.filter((plane) => {
    const matchesEra = era === "Tous" || plane.era === era;
    const term = search.toLowerCase();
    const matchesSearch = `${plane.name} ${plane.country} ${plane.category}`.toLowerCase().includes(term);
    return matchesEra && matchesSearch;
  }), [search, era]);

  const current = aircraft.find((plane) => plane.name === selected) ?? aircraft[0];

  return (
    <main className="app">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon">✈</span>
          <span>FIGHTER JETS <b>WORLD</b></span>
        </a>
        <nav>
          <a href="#fleet">Aéronefs</a>
          <a href="#bases">Bases aériennes</a>
          <a href="#modes">Modes de jeu</a>
        </nav>
        <a className="online" href="#modes"><span /> MONDE EN LIGNE</a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">✦ LA PROCHAINE GÉNÉRATION DE VOL</p>
          <h1>PRENEZ LES<br /><span> CIEUX.</span></h1>
          <p className="hero-text">
            Explorez l'histoire de l'aviation de chasse, des premiers avions
            aux appareils de nouvelle génération.
          </p>
          <a className="primary-button" href="#fleet">EXPLORER LA FLOTTE ↗</a>
          <div className="hero-stats">
            <div><b>{aircraft.length}+</b><span>AÉRONEFS</span></div>
            <div><b>5</b><span>ÉPOQUES</span></div>
            <div><b>MONDE</b><span>COLLECTION</span></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="radar">✦</div>
          <div className="hero-plane">✈</div>
          <div className="art-label">GLOBAL AVIATION DATABASE</div>
        </div>
      </section>

      <section className="section" id="fleet">
        <div className="section-heading">
          <div><p className="eyebrow">COLLECTION MONDIALE</p><h2>Explorez la <span>flotte.</span></h2></div>
          <p>{filtered.length} appareils affichés</p>
        </div>
        <input
          className="search"
          placeholder="Rechercher un avion, un pays, une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filters">
          {eras.map((item) => (
            <button key={item} className={era === item ? "filter active" : "filter"} onClick={() => setEra(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="aircraft-grid">
          {filtered.map((plane) => (
            <button className={selected === plane.name ? "aircraft-card chosen" : "aircraft-card"} key={plane.name} onClick={() => setSelected(plane.name)}>
              <div className="plane-image"><span>✈</span><small>{plane.era.toUpperCase()}</small></div>
              <div className="card-info">
                <span className="country">{plane.country}</span>
                <h3>{plane.name}</h3>
                <p>{plane.category} · {plane.status}</p>
                <span className="card-link">VOIR L'APPAREIL ↗</span>
              </div>
            </button>
          ))}
          {filtered.length === 0 && <p>Aucun appareil trouvé. Essaie une autre recherche.</p>}
        </div>
      </section>

      <section className="selected-panel">
        <div>
          <p className="eyebrow">APPAREIL SÉLECTIONNÉ</p>
          <h2>{current.name}</h2>
          <p>{current.description}</p>
          <p>{current.country} · {current.era} · {current.status}</p>
        </div>
        <div className="selected-symbol">✈</div>
      </section>

      <section className="section" id="bases">
        <p className="eyebrow">RÉSEAU AÉRIEN MONDIAL</p>
        <h2>Explorez le <span>monde.</span></h2>
        <div className="base-grid">
          <article><span>✈</span><h3>Bases terrestres</h3><p>Aérodromes et installations aériennes.</p></article>
          <article><span>⚓</span><h3>Porte-avions</h3><p>Découverte de l'aviation embarquée.</p></article>
          <article><span>🏜</span><h3>Aéroports du désert</h3><p>Environnements désertiques.</p></article>
          <article><span>⛰</span><h3>Bases de montagne</h3><p>Terrains et paysages d'altitude.</p></article>
        </div>
      </section>

      <section className="section modes" id="modes">
        <p className="eyebrow">VOTRE EXPÉRIENCE</p>
        <h2>Choisissez votre <span>mode.</span></h2>
        <div className="mode-grid">
          {["Vol libre", "Solo Missions", "Jouer avec des amis"].map((item) => (
            <button key={item} className={mode === item ? "mode-card active" : "mode-card"} onClick={() => setMode(item)}>
              <span>{item === "Vol libre" ? "✈" : item === "Solo Missions" ? "◈" : "◎"}</span>
              <b>{item}</b>
              <small>{mode === item ? "MODE SÉLECTIONNÉ" : "SÉLECTIONNER ↗"}</small>
            </button>
          ))}
        </div>
        <button className="primary-button start" onClick={() => alert(`Mode sélectionné : ${mode}. Le simulateur 3D sera ajouté dans une prochaine version.`)}>
          DÉBUTER L'EXPÉRIENCE ↗
        </button>
      </section>

      <footer>
        <a className="brand" href="#"><span className="brand-icon">✈</span> FIGHTER JETS <b>WORLD</b></a>
        <p>UN MONDE D'AVIATION · EXPLORER LE PASSÉ, LE PRÉSENT ET LE FUTUR.</p>
      </footer>
    </main>
  );
}
